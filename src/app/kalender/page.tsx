"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';

// TypeScript-Interfaces für bessere Typisierung
interface Event {
  id: number;
  title: string;
  date: Date;
  endTime?: string; // z. B. "21:00"
  location: string;
  description: string;
  ticketLink: string;
  price: string;
  image?: string;
  cast?: string[];
  direction?: string;
  subtitle?: string[]; // Zeilen direkt unter dem Titel, z. B. Autor und Übersetzung
  rightsNote?: string; // Rechtehinweis, ganz unten im Detailfenster
  repeat?: Repeat;
}

// Wiederholung eines Termins: "date" ist der erste Termin, "until" der letzte mögliche Tag
// (ohne "until" läuft die Serie offen und wird bis zwei Jahre ab heute angezeigt)
interface Repeat {
  every: "week" | "2weeks" | "month";
  until?: Date;
  except?: Date[]; // einzelne Termine, die ausfallen
}

const isSameDay = (a: Date, b: Date): boolean =>
  a.getDate() === b.getDate() &&
  a.getMonth() === b.getMonth() &&
  a.getFullYear() === b.getFullYear();

// Wiederkehrende Termine in einzelne Termine auflösen
const expandEvents = (events: Event[]): Event[] =>
  events.flatMap(event => {
    if (!event.repeat) return [event];
    const { every, until, except = [] } = event.repeat;
    const start = new Date(event.date);
    const today = new Date();
    const last = until ?? new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
    const end = new Date(last.getFullYear(), last.getMonth(), last.getDate(), 23, 59, 59);
    const occurrences: Event[] = [];

    for (let i = 0; ; i++) {
      const date = new Date(start);
      if (every === "month") {
        date.setDate(1);
        date.setMonth(start.getMonth() + i);
        // Monate ohne diesen Tag (z. B. 31.) überspringen
        if (start.getDate() > new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()) continue;
        date.setDate(start.getDate());
      } else {
        date.setDate(start.getDate() + i * (every === "week" ? 7 : 14));
      }
      if (date > end) break;
      if (except.some(skip => isSameDay(skip, date))) continue;
      occurrences.push({ ...event, date });
    }
    return occurrences;
  });

const KUNST_UNTERTITEL = ["von Yasmina Reza", "Deutsch von Eugen Helmlé"];
const KUNST_RECHTE = "Aufführungsrechte bei Theater-Verlag Desch GmbH, Berlin | www.felix-bloch-erben.de";

export default function KalenderPage() {
  // Sample upcoming events - Hier Ihre tatsächlichen Events einfügen
  const [events] = useState<Event[]>([
    {
      id: 5,
      title: "Improabend",
      date: new Date(2026, 9, 23, 18, 0), // ab 23. Oktober 2026, 18:00
      endTime: "21:00",
      repeat: { every: "2weeks" },
      location: "Kulturwerkstatt, Bahnhofstraße 64, 33102 Paderborn",
      description: "",
      ticketLink: "",
      price: ""
    },
    {
      id: 6,
      title: "Kunst",
      date: new Date(2027, 0, 16, 19, 30), // 16. Januar 2027, 19:30
      location: "Bürgerhaus Korbach, Kirchstraße 7, 34497 Korbach",
      description: "Komödie von Yasmina Reza – Gastspiel bei der Freilichtbühne Korbach e. V. Einlass ab 18:45 Uhr. Dauer ca. 100 Minuten, ohne Pause.",
      ticketLink: "https://www.eventim-light.com/de/a/5e39b31f30bc27000191227f/e/6b0f2ef1069cf54cbfc8bee6",
      price: "",
      cast: ["Kevin Nolting", "Bastian Bühler", "Luis Lessing"],
      direction: "Sebastian Narhofer",
      subtitle: KUNST_UNTERTITEL,
      rightsNote: KUNST_RECHTE
    },
    {
      id: 7,
      title: "Kunst",
      date: new Date(2027, 0, 17, 19, 30), // 17. Januar 2027, 19:30
      location: "Bürgerhaus Korbach, Kirchstraße 7, 34497 Korbach",
      description: "Komödie von Yasmina Reza – Gastspiel bei der Freilichtbühne Korbach e. V. Einlass ab 18:45 Uhr. Dauer ca. 100 Minuten, ohne Pause.",
      ticketLink: "https://www.eventim-light.com/de/a/5e39b31f30bc27000191227f/e/6b0f3231069cf54cbfc8bfd8",
      price: "",
      cast: ["Kevin Nolting", "Bastian Bühler", "Luis Lessing"],
      direction: "Sebastian Narhofer",
      subtitle: KUNST_UNTERTITEL,
      rightsNote: KUNST_RECHTE
    },
    {
      id: 8,
      title: "Kunst",
      date: new Date(2027, 0, 22, 19, 0), // 22. Januar 2027, 19:00
      location: "Kulturwerkstatt (Kleiner Saal), Bahnhofstraße 64, 33102 Paderborn",
      description: "Komödie von Yasmina Reza. Einlass ab 18:15 Uhr, freie Platzwahl. Dauer ca. 100 Minuten, ohne Pause. Ermäßigt: Minderjährige, Schüler:innen und Studierende.",
      ticketLink: "https://www.yesticket.org/events/en/zwiegespraech-ev/?lastView=list",
      price: "18 € / ermäßigt 13 €",
      cast: ["Kevin Nolting", "Bastian Bühler", "Luis Lessing"],
      direction: "Sebastian Narhofer",
      subtitle: KUNST_UNTERTITEL,
      rightsNote: KUNST_RECHTE
    },
    {
      id: 9,
      title: "Kunst",
      date: new Date(2027, 0, 24, 19, 0), // 24. Januar 2027, 19:00
      location: "Kulturwerkstatt (Kleiner Saal), Bahnhofstraße 64, 33102 Paderborn",
      description: "Komödie von Yasmina Reza. Einlass ab 18:15 Uhr, freie Platzwahl. Dauer ca. 100 Minuten, ohne Pause. Ermäßigt: Minderjährige, Schüler:innen und Studierende.",
      ticketLink: "https://www.yesticket.org/e/hvRJvyvPEp",
      price: "18 € / ermäßigt 13 €",
      cast: ["Kevin Nolting", "Bastian Bühler", "Luis Lessing"],
      direction: "Sebastian Narhofer",
      subtitle: KUNST_UNTERTITEL,
      rightsNote: KUNST_RECHTE
    },

//    {
//      id: 3,
//      title: "Workshop: Theaterimprovisation",
//      date: new Date(2025, 5, 10, 15, 0), // 10. Juni 2025, 15:00
//      location: "Proberaum, Rheine",
//      description: "Workshop für Anfänger und Fortgeschrittene. Lernen Sie die Grundlagen der Theaterimprovisation in einer entspannten Atmosphäre.",
//      ticketLink: "/tickets",
//      price: "20€",
//      image: "/images/workshop-poster.jpg"
//    }

// Beispiel für einen wiederkehrenden Termin:
//    {
//      id: 4,
//      title: "Impro-Training",
//      date: new Date(2026, 9, 6, 19, 0), // erster Termin: 6. Oktober 2026, 19:00
//      repeat: {
//        every: "week",                   // "week", "2weeks" oder "month"
//        until: new Date(2026, 11, 15),   // letzter möglicher Termin
//        except: [new Date(2026, 10, 3)], // optional: fällt aus am 3. November
//      },
//      location: "Proberaum, Rheine",
//      description: "Offenes Training für alle.",
//      ticketLink: "",
//      price: "kostenlos"
//    }
 ]);

  const occurrences = expandEvents(events);

  // State für das ausgewählte Event
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  // Generate month names in German
  const months = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember"
  ];

  // Get current date info for the calendar
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // State for calendar navigation
  const [displayMonth, setDisplayMonth] = useState(currentMonth);
  const [displayYear, setDisplayYear] = useState(currentYear);

  // Navigate to previous month
  const previousMonth = () => {
    if (displayMonth === 0) {
      setDisplayMonth(11);
      setDisplayYear(displayYear - 1);
    } else {
      setDisplayMonth(displayMonth - 1);
    }
  };

  // Navigate to next month
  const nextMonth = () => {
    if (displayMonth === 11) {
      setDisplayMonth(0);
      setDisplayYear(displayYear + 1);
    } else {
      setDisplayMonth(displayMonth + 1);
    }
  };

  // Get days in month
  const getDaysInMonth = (month: number, year: number): number => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get day of week for first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (month: number, year: number): number => {
    return new Date(year, month, 1).getDay();
  };

  // Build calendar days array
  const buildCalendarDays = (): (number | null)[] => {
    const daysInMonth = getDaysInMonth(displayMonth, displayYear);
    const firstDayOfMonth = getFirstDayOfMonth(displayMonth, displayYear);
    const days: (number | null)[] = [];

    // Fill in empty cells for days before the first of the month
    // Adjust for Monday as first day of week (European standard)
    const firstDayAdjusted = (firstDayOfMonth === 0) ? 6 : firstDayOfMonth - 1;

    for (let i = 0; i < firstDayAdjusted; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  // Check if a given day has events
  const hasEvents = (day: number | null): boolean => {
    if (!day) return false;
    return getEventsForDay(day).length > 0;
  };

  // Get events for a given day
  const getEventsForDay = (day: number | null): Event[] => {
    if (!day) return [];
    const dayDate = new Date(displayYear, displayMonth, day);
    return occurrences.filter(event => isSameDay(new Date(event.date), dayDate));
  };

  // Create calendar grid
  const calendarDays = buildCalendarDays();

  return (
    <div className="min-h-screen bg-light text-dark flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-dark text-light">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display mb-6 text-center">Kal[ɛ]nd[ɐ]</h1>
          <p className="text-3xl font-display text-center text-mist">Unsere Termine und Aufführungen</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Calendar Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Calendar Navigation */}
              <div className="flex justify-between items-center mb-8">
                <button
                  onClick={previousMonth}
                  className="p-2 bg-ice hover:bg-silver rounded-md transition-colors"
                >
                  &larr; Vorheriger Monat
                </button>
                <h2 className="text-2xl font-bold">
                  {months[displayMonth]} {displayYear}
                </h2>
                <button
                  onClick={nextMonth}
                  className="p-2 bg-ice hover:bg-silver rounded-md transition-colors"
                >
                  Nächster Monat &rarr;
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="bg-white rounded-md shadow-md overflow-hidden">
                {/* Day headers - European format (Monday first) */}
                <div className="grid grid-cols-7 text-center bg-dark text-light py-2">
                  <div>Mo</div>
                  <div>Di</div>
                  <div>Mi</div>
                  <div>Do</div>
                  <div>Fr</div>
                  <div>Sa</div>
                  <div>So</div>
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7">
                  {calendarDays.map((day, index) => (
                    <div
                      key={index}
                      className={`
                        border border-silver min-h-24
                        ${!day ? 'bg-ice' : 'hover:bg-light'}
                        ${day === currentDate.getDate() &&
                          displayMonth === currentDate.getMonth() &&
                          displayYear === currentDate.getFullYear()
                            ? 'bg-silver' : ''}
                        ${hasEvents(day) ? 'relative' : ''}
                      `}
                    >
                      {day && (
                        <>
                          <div className="p-2">
                            <span className="block text-right">{day}</span>
                            {hasEvents(day) && (
                              <div className="mt-1">
                                {getEventsForDay(day).map((event) => (
                                  <div
                                    key={event.id}
                                    className="bg-dark text-light text-sm p-1 mb-1 overflow-hidden cursor-pointer hover:bg-steel transition-colors"
                                    onClick={() => setSelectedEvent(event)}
                                  >
                                    <p className="font-bold">{event.title}</p>
                                    <p>{new Date(event.date).toLocaleTimeString('de-DE', {hour: '2-digit', minute:'2-digit'})}{event.endTime && `–${event.endTime}`}</p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* No events message */}
              {events.length === 0 && (
                <div className="mt-12 p-8 bg-ice text-center">
                  <h3 className="text-xl font-semibold mb-4">Keine Einträge vorhanden</h3>
                  <p className="text-lg">
                    Informationen zu weiteren Aufführungen sind hier demnächst zu finden.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* News Bar */}
        <section className="py-4 bg-dark text-light overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <p className="whitespace-nowrap">
                +++ Weitere Aufführungstermine folgen in Kürze +++
              </p>
            </div>
          </div>
        </section>

        {/* Photo Credits */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg">
                Vielen Dank an{' '}
                <a href="https://www.instagram.com/marionbuehler_art/" target="_blank" rel="noreferrer noopener" className="text-slate hover:underline">
                  Marion Bühler
                </a>{' '}
                und{' '}
                <a href="https://www.instagram.com/kreuzundquerfotografie/" target="_blank" rel="noreferrer noopener" className="text-slate hover:underline">
                  Richard Laustroer
                </a>{' '}
                für das Bereitstellen der Fotos.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-md max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 relative">
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 text-mist hover:text-dark"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <h3 className="text-2xl font-bold mb-2">{selectedEvent.title}</h3>
              {selectedEvent.subtitle && (
                <div className="text-slate mb-3">
                  {selectedEvent.subtitle.map((zeile) => (
                    <p key={zeile}>{zeile}</p>
                  ))}
                </div>
              )}
              <p className="text-mist mb-4">
                {new Date(selectedEvent.date).toLocaleDateString('de-DE', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}, {selectedEvent.endTime ? 'von ' : 'um '}{new Date(selectedEvent.date).toLocaleTimeString('de-DE', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}{selectedEvent.endTime && ` bis ${selectedEvent.endTime}`} Uhr
              </p>

              <p className="mb-2"><span className="font-medium">Ort:</span> {selectedEvent.location}</p>

              {selectedEvent.price && (
                <p className="mb-2"><span className="font-medium">Preis:</span> {selectedEvent.price}</p>
              )}

              {selectedEvent.description && (
                <div className="mt-4 mb-6">
                  <p className="font-medium mb-1">Beschreibung:</p>
                  <p>{selectedEvent.description}</p>
                </div>
              )}

              {selectedEvent.cast && selectedEvent.cast.length > 0 && (
                <div className="mt-4">
                  <p className="font-medium mb-1">Besetzung:</p>
                  <p>{selectedEvent.cast.join(", ")}</p>
                </div>
              )}

              {selectedEvent.direction && (
                <p className="mb-2"><span className="font-medium">Regie:</span> {selectedEvent.direction}</p>
              )}

              {selectedEvent.image && (
                <div className="mt-4">
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    className="w-full h-auto rounded-md"
                  />
                </div>
              )}

              {selectedEvent.ticketLink && (
                <div className="mt-6 text-center">
                  <a
                    href={selectedEvent.ticketLink}
                    className="bg-dark hover:bg-steel text-light font-semibold uppercase tracking-wider py-2 px-6 rounded-md transition-colors inline-block"
                  >
                    Tickets reservieren
                  </a>
                </div>
              )}

              {selectedEvent.rightsNote && (
                <p className="mt-6 pt-4 border-t border-silver text-xs text-slate text-center">
                  {selectedEvent.rightsNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
