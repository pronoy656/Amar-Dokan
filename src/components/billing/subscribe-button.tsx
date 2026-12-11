"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubscribeButton({ label }: { label: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubscribe() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/subscription", { method: "POST" });
      const data = (await res.json().catch(() => null)) as {
        gatewayUrl?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.gatewayUrl) {
        setError(data?.error ?? "Payment could not be started.");
        setLoading(false);
        return;
      }
      window.location.href = data.gatewayUrl;
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button onClick={handleSubscribe} disabled={loading} className="w-full">
        <CreditCard className="mr-2 h-4 w-4" />
        {loading ? "Redirecting to payment..." : label}
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <p className="text-center text-xs text-muted-foreground">
        bKash, Nagad, Rocket ও card — SSLCommerz-এর মাধ্যমে নিরাপদ payment
      </p>
    </div>
  );
}
