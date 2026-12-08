'use client';

import React, { useState, useEffect } from 'react';

interface SlideProps {
  /** Ohne title/subtitle wird nur der Button gezeigt (z. B. wenn der Titel schon im Bild steht) */
  title?: string;
  subtitle?: string;
  /** Vollflächiges Hintergrundbild */
  image?: string;
  /** Alternativ: Hintergrundfarbe mit einem kleinen Cover neben dem Text (für Bilder mit geringer Auflösung) */
  background?: string;
  cover?: string;
  alt: string;
  href?: string;
  buttonLabel?: string;
}

const slides: SlideProps[] = [
  {
    title: "Zw[i:]g[ə]spräch",
    image: "images/picture-1600.webp",
    alt: "Theater Logo",
    subtitle: "Alles Weitere wird Kunst"
  },
  {
    title: "Adventszeit mit Zw[i:]g[ə]spräch",
    subtitle: "Unser Hörspiel-Adventskalender: Jeden Tag ein neues Türchen",
    background: "#5D0402",
    cover: "images/advent.webp",
    alt: "Cover: Adventszeit mit Zwiegespräch",
    href: "/was-wir-machen/hoerspiel",
    buttonLabel: "Jetzt anhören"
  },
  {
    // Titel steht bereits im Bild
    image: "images/usher.webp",
    alt: "Der Untergang des Hauses Usher – Hörspiel",
    href: "/was-wir-machen/hoerspiel",
    buttonLabel: "Jetzt anhören"
  },
];

export default function HeroSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section className="relative h-[60vh] md:h-screen overflow-hidden">
      {slides.map((slide, index) => {
        const button = (
          <a
            href={slide.href ?? '#content'}
            className="inline-block bg-light hover:bg-ice text-dark font-semibold uppercase tracking-wider py-3 px-8 rounded-md transition-colors"
          >
            {slide.buttonLabel ?? 'Erfahre mehr'}
          </a>
        );
        const sichtbar = index === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none';

        return (
          <div
            key={index}
            role="img"
            aria-label={slide.alt}
            className={`absolute inset-0 transition-opacity duration-1000 flex ${slide.title ? 'items-center' : 'items-end pb-20 md:pb-28'} justify-center ${sichtbar}`}
            style={
              slide.image
                ? {
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${slide.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'top center',
                  }
                : { backgroundColor: slide.background }
            }
          >
            {slide.cover ? (
              <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 text-white">
                <img
                  src={slide.cover}
                  alt=""
                  className="hidden md:block w-auto max-h-[400px] md:order-2 shadow-2xl"
                />
                <div className="text-center md:text-left md:order-1 max-w-xl">
                  <h1 className="text-3xl md:text-6xl font-display mb-4">{slide.title}</h1>
                  {slide.subtitle && <p className="text-lg md:text-2xl mb-8">{slide.subtitle}</p>}
                  {button}
                </div>
              </div>
            ) : (
              <div className="text-center text-white">
                {slide.title && <h1 className="text-5xl md:text-7xl font-display mb-4">{slide.title}</h1>}
                {slide.subtitle && (
                  <p className="text-xl md:text-2xl max-w-2xl mx-auto">
                    {slide.subtitle}
                  </p>
                )}
                <div className={slide.title ? 'mt-8' : ''}>{button}</div>
              </div>
            )}
          </div>
        );
      })}

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2">
        {slides.map((slide, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${index === activeSlide ? 'bg-white' : 'bg-white/50'}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Folie ${index + 1}: ${slide.alt}`}
          />
        ))}
      </div>
    </section>
  );
}
