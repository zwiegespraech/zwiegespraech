"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { useState } from 'react';

type Plattform = { name: string; href: string };

type Produktion = {
  id: string;
  titel: string;
  untertitel: string;
  bild: string;
  /** Hintergrundfarbe für quadratische Cover, die vollständig gezeigt werden sollen */
  bildHintergrund?: string;
  datum: string;
  dauer: string;
  genres: string[];
  beschreibung: string;
  link: string;
  teaserLink?: string;
  teaserLabel?: string;
  plattformen: Plattform[];
  /** Rückseite der Kachel: Gruppen von [Rolle/Aufgabe, Name] */
  mitwirkende?: { gruppe: string; eintraege: [string, string][] }[];
};

const produktionen: Produktion[] = [
  {
    id: 'advent',
    titel: 'Adventszeit mit Zwiegespräch',
    untertitel: 'Ein Hörspiel-Adventskalender',
    bild: '/images/advent.webp',
    bildHintergrund: '#5D0402',
    datum: 'Ab 1. Dezember 2026',
    dauer: 'Jeden Tag ein Türchen',
    genres: ['Adventskalender', 'Weihnachten', 'Kurzgeschichten'],
    beschreibung:
      'Zum Jahresabschluss haben sich 21 Sprechende und 9 Schreibende ins Zeug gelegt: Vom 1. Dezember an öffnet sich jeden Tag ein neues Türchen mit einer eigens geschriebenen Geschichte – mal heiter, mal nachdenklich, immer weihnachtlich.',
    link: 'https://creators.spotify.com/pod/profile/zwiegesprch-ev',
    teaserLink: 'https://creators.spotify.com/pod/profile/zwiegesprch-ev/episodes/Trailer-e3t65mk',
    teaserLabel: 'Teaser',
    plattformen: [
      { name: 'Spotify', href: 'https://open.spotify.com/show/3RPbFqnk23r9wFmbh1lWQa' },
      { name: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/adventszeit-mit-zwiegespr%C3%A4ch/id6840408550' },
      { name: 'Amazon Music', href: 'https://music.amazon.de/podcasts/509595e3-83d2-467c-9f8e-4940cd8b631c/adventszeit-mit-zwiegespr%C3%A4ch' },
      { name: 'RSS', href: 'https://anchor.fm/s/11abcb680/podcast/rss' },
    ],
  },
  {
    id: 'usher',
    titel: 'Der Untergang des Hauses Usher',
    untertitel: 'frei nach Edgar Allan Poe',
    bild: '/images/usher.webp',
    datum: 'Oktober 2026',
    dauer: '51 Min.',
    genres: ['Horror', 'Drama', 'Gothic-Horror'],
    beschreibung:
      'Ein verzweifelter Brief seines alten Freundes Roderick Usher führt Edgar Allan Poe zu einem abgelegenen, verfallenden Anwesen. Dort erwarten ihn eine strenge Haushälterin, eine schwer kranke Schwester, die niemand zu Gesicht bekommt – und ein alter Familienfluch.',
    link: 'https://creators.spotify.com/pod/profile/zwiegesprch-ev7/episodes/Der-Untergang-des-Hauses-Usher-e3rbqgg',
    teaserLink: 'https://creators.spotify.com/pod/profile/zwiegesprch-ev7/episodes/Teaser---Der-Untergang-des-Hauses-Usher-e3rbps0',
    teaserLabel: 'Teaser',
    plattformen: [
      { name: 'Spotify', href: 'https://open.spotify.com/show/2BmDZQa6yjaKHkyOfJRujI' },
      { name: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/h%C3%B6rspiele-zwiegespr%C3%A4ch-e-v/id6828839869' },
      { name: 'Amazon Music', href: 'https://music.amazon.de/podcasts/882d7dab-2574-44a1-b330-12a5ad09dead/hrspiele--zwiegesprch-ev' },
      { name: 'RSS', href: 'https://anchor.fm/s/11943d220/podcast/rss' },
    ],
    mitwirkende: [
      {
        gruppe: 'Besetzung',
        eintraege: [
          ['Edgar Allan Poe', 'Paul Hilgardenaar'],
          ['Roderick Usher', 'János Sewing'],
          ['Madeline Usher', 'Kim Schöttker'],
          ['Mrs. Brennan', 'Anna Henneke'],
          ['Dr. Thompson', 'Yannick Dommermuth-Krüger'],
          ['Agnes', 'Tabea Engler'],
          ['Mary', 'Nele Schwark'],
          ['Kutscher', 'Richard Laustroer'],
          ['Erzähler', 'Kevin Nolting'],
        ],
      },
      {
        gruppe: 'Team',
        eintraege: [
          ['Schnitt & Ton', 'Luis Lessing'],
          ['Cover', 'Marion Bühler'],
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
      <a
        href={p.link}
        target="_blank"
        rel="noreferrer noopener"
        className="block relative pt-[56.25%] bg-ice overflow-hidden group"
        style={p.bildHintergrund ? { backgroundColor: p.bildHintergrund } : undefined}
      >
        <img
          src={p.bild}
          alt={p.titel}
          className={`absolute inset-0 w-full h-full transition-transform duration-300 group-hover:scale-105 ${p.bildHintergrund ? 'object-contain' : 'object-cover'}`}
        />
        {(p.datum || p.dauer) && (
          <span className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-sm p-2 text-center">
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
              target="_blank"
              rel="noreferrer noopener"
              className="text-center bg-dark hover:bg-steel text-light font-semibold uppercase tracking-wider py-3 px-6 rounded-md transition-colors"
            >
              Jetzt anhören
            </a>
            {p.teaserLink && (
              <a
                href={p.teaserLink}
                target="_blank"
                rel="noreferrer noopener"
                className="text-center bg-light hover:bg-ice text-dark font-semibold uppercase tracking-wider py-3 px-6 rounded-md transition-colors border border-dark"
              >
                {p.teaserLabel ?? 'Teaser'}
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-slate">
              Auch auf:{' '}
              {p.plattformen.map((pf, i) => (
                <span key={pf.name}>
                  {i > 0 && ' · '}
                  <a href={pf.href} target="_blank" rel="noreferrer noopener" className="hover:underline">
                    {pf.name}
                  </a>
                </span>
              ))}
            </p>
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

export default function HoerspielPage() {
  return (
    <div className="min-h-screen bg-light text-dark flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-dark text-light">
        <div className="container mx-auto px-4">
          <a href="/was-wir-machen" className="block text-sm uppercase tracking-widest text-mist hover:text-light transition-colors text-center mb-6">
            ← Was w[i:]r machen
          </a>
          <h1 className="text-4xl md:text-5xl font-display mb-6 text-center">H[øː]rspiel</h1>
          <p className="text-3xl font-display text-center text-mist">Geschichten für die Ohren</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Produktionen */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-display mb-12 text-center">Unsere Produktionen</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {produktionen.map((p) => (
                <ProduktionsKachel key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Allgemeines zum Hörspiel */}
        <section className="py-16 bg-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display mb-8">Hörspiel bei Zw[i:]g[ə]spräch</h2>
              <p className="text-xl mb-6">
                Geschichten lassen sich auf viele Arten erzählen – auf der Bühne genauso wie
                allein über die Stimme. Im Hörspiel entstehen Räume, Figuren und Stimmungen
                ganz im Kopf der Zuhörenden: durch Sprache, Geräusche und Musik.
              </p>
              <p className="text-xl mb-6">
                Unsere Hörspiele produzieren wir vollständig selbst – von der Bearbeitung der
                Vorlage über die Sprachaufnahmen mit unserem Ensemble bis zu Schnitt und
                Sounddesign. Dabei erzählen wir Klassiker der Literatur neu und schreiben eigene
                Geschichten – unterhaltsam, atmosphärisch und mit Lust am Experiment.
              </p>
              <p className="text-xl mb-6">
                Alle Hörspiele erscheinen kostenlos als Podcast – auf Spotify, Apple Podcasts,
                Amazon Music und überall, wo es Podcasts gibt.
              </p>
              <p className="text-xl">
                Ob Gänsehaut oder Gelächter – bei uns soll jede*r etwas für die Ohren finden.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-display mb-6">Dir gefällt, was du hörst?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Du hast Fragen zu unseren Hörspielen oder möchtest bei einer der nächsten
              Produktionen mitwirken? Wir freuen uns über deine Nachricht.
            </p>
            <div className="flex justify-center">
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
