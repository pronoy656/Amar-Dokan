import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  clearFailedAttempts,
  clientIp,
  isRateLimitExceeded,
  recordFailedAttempt,
} from "@/lib/rate-limit";

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(6),
});

// Demo quick-access accounts: their passwords are printed on the login
// page during the testing phase, so a tight limit protects nothing and
// only locks out testing. Real accounts keep the strict limit.
const DEMO_EMAILS = new Set([
  "demo@amardokan.app",
  "staff@amardokan.app",
  "admin@amardokan.app",
]);

class RateLimitedSignin extends CredentialsSignin {
  code = "rate_limited";
}

class ServerErrorSignin extends CredentialsSignin {
  code = "server_error";
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;

        // Failed attempts only: 10 per IP+email per 15 minutes for real
        // accounts. Keying by email too means a missing x-forwarded-for
        // header (ip "unknown") can no longer put every user in one
        // shared bucket, and successful logins never count — counting
        // them locked out the live site after ~10 quick-access tests,
        // with an error indistinguishable from wrong credentials.
        const ip = request ? clientIp(request as unknown as Request) : "unknown";
        const limitKey = `login:${ip}:${email}`;
        const limit = DEMO_EMAILS.has(email) ? 60 : 10;
        if (isRateLimitExceeded(limitKey, limit)) {
          console.error(
            `[auth] login rate-limited for ${email} from ${ip}`
          );
          throw new RateLimitedSignin();
        }

        let user;
        try {
          user = await db.user.findUnique({ where: { email } });
        } catch (error) {
          // DB unreachable / bad DATABASE_URL: log the real cause for
          // Vercel logs instead of masquerading as wrong credentials.
          console.error("[auth] login DB lookup failed:", error);
          throw new ServerErrorSignin();
        }
        if (!user?.passwordHash) {
          // Server-side only: distinguishes "account missing in the
          // DB this deployment points at" from a password mismatch
          // in Vercel logs; the user still sees a generic message.
          console.error(
            `[auth] login rejected: ${user ? "no passwordHash" : "user not found"}`
          );
          recordFailedAttempt(limitKey);
          return null;
        }

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) {
          console.error("[auth] login rejected: password mismatch");
          recordFailedAttempt(limitKey);
          return null;
        }

        clearFailedAttempts(limitKey);
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
    // Keep redirects on the current host. Returning a relative path
    // avoids depending on AUTH_URL/baseUrl: on Vercel a missing or
    // wrong AUTH_URL makes baseUrl the deployment-specific URL, which
    // sits behind Vercel Authentication and bounces sign-out to
    // vercel.com/login.
    async redirect({ url, baseUrl }) {
      // Must return an ABSOLUTE url: the next-auth client does
      // `new URL(data.url)` on the sign-in response, and a relative
      // path throws there — login then failed instantly in the
      // browser even though credentials were accepted server-side.
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      try {
        const target = new URL(url);
        if (target.origin === new URL(baseUrl).origin) {
          return target.href;
        }
      } catch {
        // fall through to landing
      }
      return baseUrl;
    },
  },
});
