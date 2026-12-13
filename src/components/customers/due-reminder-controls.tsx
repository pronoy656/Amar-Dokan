"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { BellRing, Crown, Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isValidBdMobile } from "@/lib/reminders";
import {
  sendAllDueReminders,
  sendDueReminder,
  type ReminderResult,
} from "@/app/(dashboard)/customers/reminder-actions";

/**
 * Pro due-recovery reminder controls for the Customers page.
 * The server actions re-check the Pro gate on every call — hiding
 * these buttons for FREE shops is presentation, not security.
 */

function resultText(result: ReminderResult): string {
  return result.error ?? result.message ?? "";
}

/** Per-customer "বাকি reminder পাঠান" button (due > 0 rows only). */
export function DueReminderButton({
  customerId,
  customerName,
  phone,
}: {
  customerId: string;
  customerName: string;
  phone: string | null;
}) {
  const [pending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const reachable = isValidBdMobile(phone);

  function handleSend() {
    if (
      !window.confirm(
        `${customerName}-কে বাকির reminder SMS পাঠাবেন? SMS-এ portal payment link থাকবে।`
      )
    ) {
      return;
    }
    setFeedback(null);
    startTransition(async () => {
      try {
        const result = await sendDueReminder(customerId);
        setFailed(Boolean(result.error));
        setFeedback(resultText(result));
      } catch {
        setFailed(true);
        setFeedback("Reminder পাঠানো যায়নি। আবার চেষ্টা করুন।");
      }
    });
  }

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <Button
        variant="outline"
        size="sm"
        disabled={pending || !reachable}
        title={
          reachable
            ? "বাকি reminder SMS পাঠান"
            : "সঠিক phone number নেই, reminder পাঠানো যাবে না"
        }
        onClick={handleSend}
      >
        <BellRing className="h-3.5 w-3.5" />
        {pending ? "পাঠানো হচ্ছে..." : "বাকি reminder পাঠান"}
      </Button>
      {feedback && (
        <span
          className={`max-w-56 text-right text-xs ${
            failed ? "text-destructive" : "text-emerald-600"
          }`}
        >
          {feedback}
        </span>
      )}
    </span>
  );
}

/** Bulk "সবাইকে পাঠান" button with sent/failed counts. */
export function SendAllRemindersButton() {
  const [pending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  function handleSendAll() {
    if (
      !window.confirm(
        "বাকি আছে এমন সব customer-কে (সর্বোচ্চ ৫০ জন) reminder SMS পাঠাবেন?"
      )
    ) {
      return;
    }
    setFeedback(null);
    startTransition(async () => {
      try {
        const result = await sendAllDueReminders();
        setFailed(Boolean(result.error));
        setFeedback(resultText(result));
      } catch {
        setFailed(true);
        setFeedback("Reminder পাঠানো যায়নি। আবার চেষ্টা করুন।");
      }
    });
  }

  return (
    <span className="inline-flex flex-col items-start gap-1 sm:items-end">
      <Button variant="outline" disabled={pending} onClick={handleSendAll}>
        <Send className="h-4 w-4" />
        {pending ? "পাঠানো হচ্ছে..." : "সবাইকে পাঠান"}
      </Button>
      {feedback && (
        <span
          className={`text-xs ${failed ? "text-destructive" : "text-emerald-600"}`}
        >
          {feedback}
        </span>
      )}
    </span>
  );
}

/** Shown to FREE / expired-Pro shops instead of the send buttons. */
export function ReminderUpgradeNote() {
  return (
    <p className="flex flex-wrap items-center gap-2 rounded-md border border-violet-200 bg-violet-50 px-3 py-2 text-sm text-violet-900 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-100">
      <Crown className="h-4 w-4 shrink-0 text-violet-600" />
      <span>
        বাকি reminder SMS (portal payment link সহ) পাঠানো Pro feature।
      </span>
      <Link href="/billing" className="font-medium underline underline-offset-4">
        Pro-তে upgrade করুন
      </Link>
    </p>
  );
}

/** Shown to staff in a Pro shop: reminders are the owner's call. */
export function ReminderOwnerOnlyNote() {
  return (
    <p className="flex flex-wrap items-center gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
      <Lock className="h-4 w-4 shrink-0 text-amber-600" />
      <span>
        বাকি reminder SMS শুধু shop owner পাঠাতে পারবেন, কারণ SMS-এর খরচ
        owner-এর।
      </span>
    </p>
  );
}
