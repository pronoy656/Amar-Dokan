"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, MailPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  inviteStaff,
  type InviteFormState,
} from "@/app/(dashboard)/admin/actions";

const initialState: InviteFormState = {};

export function StaffInviteForm() {
  const [state, formAction, pending] = useActionState(
    inviteStaff,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          Invite পাঠানো হয়েছে — link ৭ দিন valid থাকবে।
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div className="space-y-1.5">
          <Label htmlFor="staff-email">Staff email</Label>
          <Input
            id="staff-email"
            name="email"
            type="email"
            placeholder="staff@example.com"
            autoComplete="off"
            disabled={pending}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="staff-role">Role</Label>
          <select
            id="staff-role"
            name="role"
            defaultValue="STAFF"
            disabled={pending}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="STAFF">Staff</option>
          </select>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Staff POS, product, customer, invoice, expense আর report ব্যবহার
        করতে পারবেন — কিন্তু Admin Panel, Billing আর delete শুধু owner-এর
        জন্য।
      </p>
      <Button
        type="submit"
        className="bg-emerald-600 text-white hover:bg-emerald-700"
        disabled={pending}
      >
        <MailPlus className="mr-2 h-4 w-4" />
        {pending ? "Sending..." : "Send invite"}
      </Button>
    </form>
  );
}
