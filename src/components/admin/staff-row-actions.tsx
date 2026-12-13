"use client";

import { useState, useTransition } from "react";
import { UserMinus, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  removeStaff,
  revokeStaffInvite,
} from "@/app/(dashboard)/admin/actions";

/**
 * Owner controls next to each staff member / pending invite.
 * Removing staff deletes their account (they can be re-invited
 * later); revoking an invite kills the accept link immediately.
 * Both ask first — neither can be undone.
 */
export function RemoveStaffButton({
  userId,
  label,
}: {
  userId: string;
  label: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleRemove() {
    if (
      !window.confirm(
        `Remove ${label} from this shop? Their account will be deleted and they will lose access immediately.`
      )
    ) {
      return;
    }
    setError(null);
    startTransition(async () => {
      try {
        const result = await removeStaff(userId);
        if (result.error) setError(result.error);
      } catch {
        setError("Staff remove করা যায়নি। আবার চেষ্টা করুন।");
      }
    });
  }

  return (
    <span className="flex items-center gap-2">
      {error && <span className="text-xs text-destructive">{error}</span>}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={handleRemove}
        className="text-destructive hover:text-destructive"
      >
        <UserMinus className="mr-1 h-3.5 w-3.5" />
        {pending ? "Removing..." : "Remove"}
      </Button>
    </span>
  );
}

export function RevokeInviteButton({
  inviteId,
  email,
}: {
  inviteId: string;
  email: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleRevoke() {
    if (
      !window.confirm(
        `Revoke the invite for ${email}? The accept link will stop working immediately.`
      )
    ) {
      return;
    }
    setError(null);
    startTransition(async () => {
      try {
        const result = await revokeStaffInvite(inviteId);
        if (result.error) setError(result.error);
      } catch {
        setError("Invite revoke করা যায়নি। আবার চেষ্টা করুন।");
      }
    });
  }

  return (
    <span className="flex items-center gap-2">
      {error && <span className="text-xs text-destructive">{error}</span>}
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={handleRevoke}
        className="text-destructive hover:text-destructive"
      >
        <XCircle className="mr-1 h-3.5 w-3.5" />
        {pending ? "Revoking..." : "Revoke"}
      </Button>
    </span>
  );
}
