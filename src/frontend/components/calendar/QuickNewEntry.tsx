"use client";

import Link from "next/link";
import { useState } from "react";
import { Alert } from "@/frontend/components/ui/Alert";
import { ROUTES } from "@/shared/config/routes";
import { nextQuarterHourSlot } from "@/shared/datetime/datetime";
import type { CustomerOption, ServiceOption } from "@/shared/types/calendar";
import type { FormState } from "@/shared/types/form";
import { NewEntryPanel } from "./NewEntryPanel";

type QuickNewEntryProps = {
  services: ServiceOption[];
  customers: CustomerOption[];
  /** A kezdő időpont (a szerver számolja, hogy az oldal betöltéskor ne ugorjon) */
  slot: { date: string; startTime: string; endTime: string };
};

/**
 * Gyors új bejegyzés naptár nélkül (indulóoldalnak): kézi foglalás vagy szünet/program.
 * Mentés után üzenet, és friss űrlap a következő negyedórától; a naptár egy gombnyira.
 */
export function QuickNewEntry({ services, customers, slot }: QuickNewEntryProps) {
  const [current, setCurrent] = useState(slot);
  const [round, setRound] = useState(0);
  const [notice, setNotice] = useState<Pick<FormState, "success" | "warning" | "error"> | null>(null);

  function handleSaved(state: FormState) {
    setNotice({ success: state.success, warning: state.warning, error: state.error });
    if (state.success) {
      setCurrent(nextQuarterHourSlot());
      setRound((r) => r + 1);
    }
  }

  return (
    <div className="space-y-4">
      {notice?.error && <Alert tone="error">{notice.error}</Alert>}
      {notice?.success && !notice.warning && <Alert tone="success">{notice.success}</Alert>}
      {notice?.warning && <Alert tone="info">{notice.warning}</Alert>}

      <div className="rounded-xl border border-line bg-surface p-4 sm:p-6">
        <NewEntryPanel
          key={round}
          slot={{ ...current, allDay: false }}
          services={services}
          customers={customers}
          onSaved={handleSaved}
          initialTab="booking"
        />
      </div>

      <Link href={ROUTES.barberCalendar} className="inline-block font-semibold text-brass hover:underline">
        Naptár megnyitása →
      </Link>
    </div>
  );
}
