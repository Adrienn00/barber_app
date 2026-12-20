"use client";

import type {
  BusinessHoursInput,
  DateSelectArg,
  DatesSetArg,
  EventChangeArg,
  EventClickArg,
  EventInput,
} from "@fullcalendar/core";
import huLocale from "@fullcalendar/core/locales/hu";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { toBucharestLocal } from "@/shared/datetime/datetime";

type CalendarViewProps = {
  isMobile: boolean;
  events: EventInput[];
  businessHours: BusinessHoursInput;
  onDatesSet: (arg: DatesSetArg) => void;
  onSelect: (arg: DateSelectArg) => void;
  onEventClick: (arg: EventClickArg) => void;
  onEventDrop: (arg: EventChangeArg) => void;
  onEventResize: (arg: EventChangeArg) => void;
};

/**
 * Maga a naptárrács (FullCalendar). Külön fájlban van, mert a naptárprogram nagy: a BarberCalendar
 * utólag tölti be, így a gombok és a kézi foglalás űrlapja addig is azonnal használhatók.
 */
export default function CalendarView({
  isMobile,
  events,
  businessHours,
  onDatesSet,
  onSelect,
  onEventClick,
  onEventDrop,
  onEventResize,
}: CalendarViewProps) {
  return (
    <FullCalendar
      plugins={[timeGridPlugin, dayGridPlugin, interactionPlugin]}
      locale={huLocale}
      // „Lebegő” idő: a bukaresti helyi időt mutatja, bárhol is van a néző
      timeZone="UTC"
      now={() => toBucharestLocal(new Date())}
      initialView={isMobile ? "timeGridDay" : "timeGridWeek"}
      headerToolbar={
        isMobile
          ? { left: "prev,next", center: "title", right: "today" }
          : { left: "prev,next today", center: "title", right: "timeGridDay,timeGridWeek,dayGridMonth" }
      }
      footerToolbar={isMobile ? { center: "timeGridDay,timeGridWeek,dayGridMonth" } : undefined}
      firstDay={1}
      slotDuration="00:15:00"
      snapDuration="00:05:00"
      slotLabelInterval="01:00"
      slotMinTime="06:00:00"
      slotMaxTime="23:00:00"
      scrollTime="08:00:00"
      contentHeight={isMobile ? 560 : 680}
      nowIndicator
      // Rövid (10–15 perces) bejegyzés is olvasható magasságú legyen; az ütközők egymás mellé kerüljenek
      eventMinHeight={30}
      eventShortHeight={40}
      slotEventOverlap={false}
      allDayText="Egész nap"
      slotLabelFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
      eventTimeFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
      // Csak a kezdés látszik („08:45 Orvos”) – a hosszt a blokk mutatja; így a rövid bejegyzés is kifér
      displayEventEnd={false}
      // Egér fölé víve a teljes szöveg buborékban
      eventDidMount={(arg) => {
        arg.el.title = arg.event.title;
      }}
      businessHours={businessHours}
      events={events}
      selectable
      selectMirror
      editable
      eventDurationEditable
      selectLongPressDelay={250}
      eventLongPressDelay={300}
      dayMaxEvents
      datesSet={onDatesSet}
      select={onSelect}
      eventClick={onEventClick}
      eventDrop={onEventDrop}
      eventResize={onEventResize}
    />
  );
}
