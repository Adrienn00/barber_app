import type { Metadata } from "next";
import { requireApprovedBarber } from "@/backend/auth/auth.service";
import { listMyCustomers, listMyServices } from "@/backend/calendar/calendar.service";
import { QuickNewEntry } from "@/frontend/components/calendar/QuickNewEntry";
import { PageHeader } from "@/frontend/components/layout/PageHeader";
import { ROUTES } from "@/shared/config/routes";
import { nextQuarterHourSlot } from "@/shared/datetime/datetime";

export const metadata: Metadata = { title: "Új foglalás" };

// /uj-foglalas – kézi foglalás (vagy szünet) naptár nélkül: indulóoldalnak, gyorsan betölt.
export default async function NewEntryPage() {
  const user = await requireApprovedBarber(ROUTES.barberNewEntry);
  const barberId = user.barber!.id;
  const [services, customers] = await Promise.all([listMyServices(barberId), listMyCustomers(barberId)]);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-6 px-3 py-8 sm:px-5">
      <PageHeader eyebrow="Barber felület" title="Új foglalás" />
      <QuickNewEntry services={services} customers={customers} slot={nextQuarterHourSlot()} />
    </main>
  );
}
