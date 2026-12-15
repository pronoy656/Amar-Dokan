import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(6),
});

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
        // 10 login attempts per IP per 15 minutes — returns null (generic
        // "invalid credentials") so a flood gives no hint either way.
        const ip = request ? clientIp(request as unknown as Request) : "unknown";
        if (isRateLimited(`login:${ip}`)) return null;

        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await db.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user?.passwordHash) return null;

        const isValid = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash
        );
        if (!isValid) return null;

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
      if (url.startsWith("/")) return url;
      try {
        const target = new URL(url);
        if (target.origin === new URL(baseUrl).origin) {
          return `${target.pathname}${target.search}`;
        }
      } catch {
        // fall through to landing
      }
      return "/";
    },
  },
});
