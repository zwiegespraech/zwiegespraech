"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { useState } from 'react';

type Produktion = {
  id: string;
  titel: string;
  untertitel: string;
  bild: string;
  datum: string;
  dauer: string;
  genres: string[];
  beschreibung: string;
  /** Detailseite zum Stück */
  link: string;
  trailerLink?: string;
  ticketLink?: string;
  /** Rückseite der Kachel: Gruppen von [Rolle/Aufgabe, Name] */
  mitwirkende?: { gruppe: string; eintraege: [string, string][] }[];
};

const produktionen: Produktion[] = [
  {
    id: 'kunst',
    titel: '„Kunst“',
    untertitel: 'von Yasmina Reza · Deutsch von Eugen Helmlé',
    bild: '/images/picture-1600.webp',
    datum: 'Nächste Aufführung: 16. Januar 2027, Korbach',
    dauer: 'ca. 100 Min.',
    genres: ['Komödie', 'Schauspiel'],
    beschreibung:
      'Serge hat sich ein weißes Bild mit weißen Streifen für 200.000 Francs gekauft – Marc ist fassungslos, Yvan will es allen recht machen. Aus der Frage, was Kunst eigentlich sein kann, wird bald eine skurrile, witzige und nachdenkliche Auseinandersetzung darüber, was eine Freundschaft aushalten kann.',
    link: '/was-wir-machen/theater/kunst',
    trailerLink: 'https://www.youtube.com/watch?v=qdK0_06D7Fo',
    ticketLink: '/kalender',
    mitwirkende: [
      {
        gruppe: 'Besetzung',
        eintraege: [
          ['Serge', 'Kevin Nolting'],
          ['Marc', 'Bastian Bühler'],
          ['Yvan', 'Luis Lessing'],
          ['Souffleuse', 'Pauline Sebastian & Wiktoria Lessing'],
        ],
      },
      {
        gruppe: 'Team',
        eintraege: [
          ['Inszenierung', 'Sebastian Narhofer'],
          ['Kostüme', 'Kevin Nolting'],
          ['Bühnenbild', 'Marion Bühler'],
          ['Requisiten', 'Claus Wiegand'],
        ],
      },
    ],
  },
];

function ProduktionsKachel({ p }: { p: Produktion }) {
  const [seite, setSeite] = useState<'info' | 'mitwirkende'>('info');
  const sichtbar = (s: typeof seite) => (seite === s ? 'opacity-100' : 'opacity-0 invisible');

  return (
    <article className="flex flex-col bg-white rounded-md shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <a href={p.link} className="block relative pt-[56.25%] bg-ice overflow-hidden group">
        <img
          src={p.bild}
          alt={p.titel}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Datumsleiste oben, damit Titel im Plakatmotiv (unten) sichtbar bleiben */}
        {(p.datum || p.dauer) && (
          <span className="absolute top-0 left-0 right-0 bg-black bg-opacity-60 text-white text-sm p-2 text-center">
            {[p.datum, p.dauer].filter(Boolean).join(' · ')}
          </span>
        )}
      </a>

      {/* Beide Seiten liegen im selben Grid-Feld übereinander: die Kachel ist so hoch wie die längere Seite */}
      <div className="grid flex-grow p-6">
        {/* Vorderseite: Beschreibung */}
        <div className={`[grid-area:1/1] flex flex-col transition-opacity duration-300 ${sichtbar('info')}`} aria-hidden={seite !== 'info'}>
          <h3 className="text-2xl font-display mb-1">{p.titel}</h3>
          <p className="text-slate mb-4">{p.untertitel}</p>

          {p.genres.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {p.genres.map((g) => (
                <span key={g} className="text-xs uppercase tracking-wider bg-ice text-slate px-2 py-1 rounded">
                  {g}
                </span>
              ))}
            </div>
          )}

          <p className="text-lg mb-6 flex-grow">{p.beschreibung}</p>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <a
              href={p.link}
              className="text-center bg-dark hover:bg-steel text-light font-semibold uppercase tracking-wider py-3 px-6 rounded-md transition-colors"
            >
              Mehr zum Stück
            </a>
            {p.trailerLink && (
              <a
                href={p.trailerLink}
                target="_blank"
                rel="noreferrer noopener"
                className="text-center bg-light hover:bg-ice text-dark font-semibold uppercase tracking-wider py-3 px-6 rounded-md transition-colors border border-dark"
              >
                Trailer
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            {p.ticketLink ? (
              <a href={p.ticketLink} className="text-sm text-slate hover:underline">
                Termine & Tickets →
              </a>
            ) : (
              <span />
            )}
            {p.mitwirkende && (
              <button
                type="button"
                onClick={() => setSeite('mitwirkende')}
                className="text-sm font-semibold uppercase tracking-wider text-dark hover:underline"
              >
                Mitwirkende →
              </button>
            )}
          </div>
        </div>

        {/* Rückseite: Mitwirkende */}
        {p.mitwirkende && (
          <div className={`[grid-area:1/1] flex flex-col transition-opacity duration-300 ${sichtbar('mitwirkende')}`} aria-hidden={seite !== 'mitwirkende'}>
            <h3 className="text-2xl font-display mb-4">Mitwirkende</h3>
            <div className="flex-grow">
              {p.mitwirkende.map((g) => (
                <div key={g.gruppe} className="mb-4">
                  <h4 className="text-xs uppercase tracking-wider text-slate mb-2">{g.gruppe}</h4>
                  {g.eintraege.map(([rolle, name]) => (
                    <p key={rolle} className="py-0.5">
                      <span className="font-bold">{rolle}:</span> {name}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSeite('info')}
              className="self-start mt-2 text-sm font-semibold uppercase tracking-wider text-dark hover:underline"
            >
              ← Zurück
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default function TheaterPage() {
  return (
    <div className="min-h-screen bg-light text-dark flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-dark text-light">
        <div className="container mx-auto px-4">
          <a href="/was-wir-machen" className="block text-sm uppercase tracking-widest text-mist hover:text-light transition-colors text-center mb-6">
            ← Was w[i:]r machen
          </a>
          <h1 className="text-4xl md:text-5xl font-display mb-6 text-center">The[ˈaː]ter</h1>
          <p className="text-3xl font-display text-center text-mist">Geschichten für die Bühne</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Produktionen */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-display mb-12 text-center">Unsere Produktionen</h2>

            <div className={`grid grid-cols-1 gap-8 mx-auto ${produktionen.length > 1 ? 'md:grid-cols-2 max-w-5xl' : 'max-w-2xl'}`}>
              {produktionen.map((p) => (
                <ProduktionsKachel key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Allgemeines zum Theater */}
        <section className="py-16 bg-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display mb-8">Theater bei Zw[i:]g[ə]spräch</h2>
              <p className="text-xl mb-6">
                Theater ist so vielseitig wie das Leben selbst. Und so wie wir leben, verstehen wir
                Theater: mal laut, mal leise, mal gefühlvoll, mal kalt, manchmal groß und bunt, dann
                wieder ruhig und reflektiert. All das und noch vieles mehr möchten wir in unseren
                Bühnenproduktionen abbilden.
              </p>
              <p className="text-xl mb-6">
                Dabei ist die Form unserer Stücke nicht definiert: Ob Drama, Komödie oder in
                Formaten, die wir selbst noch entdecken dürfen – hier ist der Spielfläche keine
                Grenze gesetzt.
              </p>
              <p className="text-xl mb-6">
                Auch wollen wir über das bloße Aufführen hinausgehen, wir wollen das Sehen, das
                Erleben, den Austausch und die Reflexion fördern und wieder ins Gespräch kommen –
                daher auch unser Name, Zwiegespräch e.V.
              </p>
              <p className="text-xl">
                Ob Gelächter oder Tränen – bei uns soll jede*r ins Fühlen kommen.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-display mb-6">Interesse geweckt?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Komm zu einer unserer Aufführungen oder schreib uns, wenn du Fragen hast oder bei
              einer der nächsten Produktionen mitwirken möchtest.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="https://www.yesticket.org/events/en/zwiegespraech-ev/?lastView=list" target="_blank" rel="noreferrer noopener" className="inline-block bg-light hover:bg-ice text-dark font-semibold uppercase tracking-wider py-3 px-8 rounded-md transition-colors border border-dark">
                Termine & Tickets
              </a>
              <a href="/kontakt" className="inline-block bg-dark hover:bg-steel text-light font-semibold uppercase tracking-wider py-3 px-8 rounded-md transition-colors">
                Kontakt aufnehmen
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
