"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';

const bilder = [
  { src: '/images/impro/impro-2.webp', alt: 'Vier Mitglieder der Improgruppe spielen gemeinsam eine Szene' },
  { src: '/images/impro/impro-1.webp', alt: 'Eine improvisierte Szene im Probenraum der Kulturwerkstatt' },
  { src: '/images/impro/impro-3.webp', alt: 'Zwei Spieler auf der Probebühne, die übrigen schauen zu' },
];

export default function ImproPage() {
  return (
    <div className="min-h-screen bg-light text-dark flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-dark text-light">
        <div className="container mx-auto px-4">
          <a href="/was-wir-machen" className="block text-sm uppercase tracking-widest text-mist hover:text-light transition-colors text-center mb-6">
            ← Was w[i:]r machen
          </a>
          <h1 className="text-4xl md:text-5xl font-display mb-6 text-center">[ˈɪ]mpro</h1>
          <p className="text-3xl font-display text-center text-mist">Improtheater</p>
        </div>
      </section>

      <main className="flex-grow">
        {/* Einleitung */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display mb-8">Impro bei Zw[i:]g[ə]spräch</h2>
              <p className="text-xl mb-6">
                Improvisationstheater kommt ganz ohne Drehbuch aus. Alles, was passiert, darf und
                muss aus dem Moment passieren. Figuren, Szenen, ganze Geschichten entstehen so ganz
                nebenbei und füllen unsere Bühne aus.
              </p>
              <p className="text-xl mb-12">
                Bei unserer Improgruppe ist es nicht wichtig, ob du Vorerfahrungen im Theater
                besitzt oder nicht, hier ist jeder Mensch willkommen.
              </p>

              <img
                src={bilder[0].src}
                alt={bilder[0].alt}
                className="w-full rounded-md shadow-md"
              />
            </div>
          </div>
        </section>

        {/* Methoden & Zitat */}
        <section className="py-16 bg-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <p className="text-xl mb-10">
                Durch verschiedene Methoden und Games nähern wir uns dem Bereich des freien
                Improvisierens an, wir üben und trainieren oder haben ganz einfach Spaß an der Sache
                selbst. Immer nach einer der Impro-Grundregeln:
              </p>
              <blockquote className="text-4xl md:text-5xl font-display text-center mb-12">
                „Scheiter heiter!“
              </blockquote>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {bilder.slice(1).map((b) => (
                  <img
                    key={b.src}
                    src={b.src}
                    alt={b.alt}
                    className="w-full aspect-[4/3] object-cover rounded-md shadow-md"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Termine & Call to Action */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-display mb-6">Na, neugierig?</h2>
            <p className="text-xl mb-4 max-w-3xl mx-auto">
              Unsere Improgruppe trifft sich alle zwei Wochen freitags in den Räumlichkeiten der
              Kulturwerkstatt Paderborn.
            </p>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Dann komm doch vorbei und werde Teil unserer Improgruppe!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/kontakt" className="inline-block bg-dark hover:bg-steel text-light font-semibold uppercase tracking-wider py-3 px-8 rounded-md transition-colors">
                Kontakt aufnehmen
              </a>
              <a href="/kalender" className="inline-block bg-light hover:bg-ice text-dark font-semibold uppercase tracking-wider py-3 px-8 rounded-md transition-colors border border-dark">
                Zum Kalender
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
