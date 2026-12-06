"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';

type Paragraph = {
  titel: string;
  /** Nummerierte Absätze */
  punkte?: string[];
  /** Fließtext ohne Nummerierung */
  absaetze?: string[];
};

const paragraphen: Paragraph[] = [
  {
    titel: '§ 1 Geltungsbereich',
    punkte: [
      'Diese Allgemeinen Geschäftsbedingungen gelten für den Erwerb von Eintrittskarten für Veranstaltungen des Vereins Zwiegespräch e. V., nachfolgend „Verein“ genannt.',
      'Sie gelten insbesondere für Eintrittskarten, die unmittelbar beim Verein, über dessen Internetseite, an einer Vorverkaufsstelle oder an der Abendkasse erworben werden.',
      'Soweit Eintrittskarten über den externen Ticketdienstleister „yesticket.org“ erworben werden, können ergänzend dessen Geschäftsbedingungen gelten. Bei Widersprüchen hinsichtlich der Durchführung der Veranstaltung gelten für die vom Verein zu verantwortenden Leistungen diese AGB.',
    ],
  },
  {
    titel: '§ 2 Vertragsschluss',
    punkte: [
      'Mit dem Erwerb einer Eintrittskarte kommt ein Vertrag über den Besuch der auf der Eintrittskarte bezeichneten Veranstaltung zwischen dem Käufer und dem Verein zustande.',
      'Beim Onlineverkauf stellt die Darstellung der Veranstaltungen und verfügbaren Eintrittskarten noch kein verbindliches Vertragsangebot dar. Der konkrete Vertragsschluss richtet sich nach dem jeweils eingesetzten Buchungs- beziehungsweise Bestellverfahren.',
      'Die Eintrittskarte berechtigt zum Besuch der jeweils angegebenen Veranstaltung am angegebenen Veranstaltungsort und Veranstaltungstag.',
      'Ermäßigte Eintrittskarten, sofern verfügbar, gelten nur für Personen, welche die Voraussetzungen der jeweiligen Ermäßigung erfüllen. Ein entsprechender Nachweis kann beim Einlass verlangt werden.',
    ],
  },
  {
    titel: '§ 3 Eintrittspreise und Zahlung',
    punkte: [
      'Es gelten die beim Kauf angegebenen Eintrittspreise.',
      'Die angegebenen Preise sind Endpreise. Der Verein ist umsatzsteuerbefreit.',
      'Etwaige zusätzliche Versand-, Bearbeitungs- oder Systemgebühren werden dem Käufer vor Abschluss der Bestellung mitgeteilt.',
      'Die verfügbaren Zahlungsarten ergeben sich aus dem jeweiligen Verkaufsweg. Eine elektronische Zahlung an der Abendkasse kann nicht sichergestellt werden.',
    ],
  },
  {
    titel: '§ 4 Eintrittskarten und Einlass',
    punkte: [
      'Eintrittskarten sind bis zum Ende der jeweiligen Veranstaltung aufzubewahren und auf Verlangen vorzuzeigen.',
      'Bei elektronischen Eintrittskarten ist der Käufer dafür verantwortlich, dass der auf der Eintrittskarte vorhandene Barcode beziehungsweise QR-Code beim Einlass lesbar vorgelegt werden kann.',
      'Eine Eintrittskarte beziehungsweise deren elektronischer Code berechtigt grundsätzlich nur einmal zum Einlass. Bei mehrfach vorgelegten Kopien gilt die zuerst beim Einlass erfasste Eintrittskarte.',
      'Bei nummerierten Plätzen besteht Anspruch auf den auf der Eintrittskarte angegebenen Sitzplatz. Der Verein ist in begründeten Fällen berechtigt, einen vergleichbaren anderen Sitzplatz zuzuweisen, soweit dies dem Besucher zumutbar ist.',
      'Nach Beginn der Vorstellung kann ein Einlass dem Ablauf der Aufführung entsprechend erst zu einem geeigneten Zeitpunkt ermöglicht werden. Ein Anspruch auf sofortigen Einlass besteht in diesem Fall nicht.',
    ],
  },
  {
    titel: '§ 5 Rückgabe und Umtausch von Eintrittskarten',
    punkte: [
      'Bereits erworbene Eintrittskarten können grundsätzlich nicht zurückgegeben oder umgetauscht werden, sofern nicht ausdrücklich etwas anderes vereinbart wurde oder ein gesetzlicher Anspruch besteht.',
      'Die Nichtteilnahme des Besuchers, beispielsweise aufgrund von Krankheit, Terminkollisionen oder persönlichen Umständen, begründet grundsätzlich keinen Anspruch auf Erstattung des Eintrittspreises.',
      'Dem Verein steht es frei, aus Kulanz einen Umtausch, eine Gutschrift oder eine anderweitige Lösung anzubieten. Ein Anspruch hierauf entsteht dadurch auch für zukünftige Fälle nicht.',
    ],
  },
  {
    titel: '§ 6 Kein Widerrufsrecht bei termingebundenen Eintrittskarten',
    absaetze: [
      'Beim Erwerb von Eintrittskarten für Veranstaltungen mit einem bestimmten Termin besteht bei Vorliegen der gesetzlichen Voraussetzungen kein gesetzliches Widerrufsrecht.',
      'Nach § 312g Abs. 2 Nr. 9 BGB besteht das für Fernabsatzverträge grundsätzlich vorgesehene Widerrufsrecht unter anderem nicht bei Dienstleistungen im Zusammenhang mit Freizeitbetätigungen, wenn der Vertrag einen spezifischen Termin oder Zeitraum für die Leistung vorsieht.',
      'Der bloße Onlinekauf einer Eintrittskarte berechtigt daher nicht automatisch zu einem Widerruf innerhalb von 14 Tagen.',
    ],
  },
  {
    titel: '§ 7 Absage einer Veranstaltung',
    punkte: [
      'Wird eine Veranstaltung durch den Verein abgesagt, hat der Käufer Anspruch auf Erstattung des von ihm an den Verein gezahlten Eintrittspreises.',
      'Vom Verein erhobene veranstaltungsbezogene Gebühren werden ebenfalls erstattet, soweit sie Bestandteil des an den Verein gezahlten Entgelts sind. Gebühren eines externen Ticketdienstleisters richten sich nach den dort geltenden Bedingungen, soweit der Verein diese Gebühren nicht selbst vereinnahmt hat.',
      'Weitergehende Aufwendungen des Besuchers, beispielsweise Fahrt-, Übernachtungs- oder Verpflegungskosten, werden vorbehaltlich zwingender gesetzlicher Ansprüche nicht erstattet.',
    ],
  },
  {
    titel: '§ 8 Verlegung und Änderungen',
    punkte: [
      'Der Verein behält sich aus sachlichem Grund geringfügige Änderungen der Besetzung, des Programms und des Veranstaltungsablaufs vor, soweit dadurch der Gesamtcharakter der angekündigten Veranstaltung nicht wesentlich verändert wird und die Änderung für den Besucher zumutbar ist.',
      'Muss eine Veranstaltung auf einen anderen Termin oder an einen anderen Veranstaltungsort verlegt werden, wird der Verein die Käufer, soweit entsprechende Kontaktdaten vorliegen und dies praktisch möglich ist, hierüber informieren.',
      'Bei einer erheblichen Änderung, insbesondere einer Verlegung auf einen anderen Veranstaltungstag, kann der Käufer die Eintrittskarte entsprechend der vom Verein mitgeteilten Regelung zurückgeben und die Erstattung des entrichteten Eintrittspreises verlangen.',
    ],
  },
  {
    titel: '§ 9 Verhalten während der Veranstaltung und Hausrecht',
    punkte: [
      'Den Anweisungen des Vereins, des Einlasspersonals sowie des Personals der jeweiligen Veranstaltungsstätte ist Folge zu leisten.',
      'Personen können vom Besuch der Veranstaltung ausgeschlossen werden, wenn hierfür ein sachlicher Grund besteht. Dies gilt insbesondere, wenn sie andere Besucher erheblich stören, die Veranstaltung beeinträchtigen, Sicherheitsanweisungen missachten oder eine Gefahr für sich oder andere darstellen.',
      'Das Hausrecht des jeweiligen Veranstaltungsortes bleibt unberührt.',
      'Das Mitbringen gefährlicher Gegenstände oder anderer Gegenstände, deren Mitnahme aufgrund der Hausordnung oder aus Sicherheitsgründen untersagt ist, ist nicht gestattet.',
    ],
  },
  {
    titel: '§ 10 Foto-, Film- und Tonaufnahmen durch Besucher',
    punkte: [
      'Foto-, Film- und Tonaufnahmen der Aufführung sind nur zulässig, soweit der Verein diese ausdrücklich gestattet.',
      'Insbesondere können Urheber-, Persönlichkeits- und Leistungsschutzrechte der Mitwirkenden einer Aufnahme oder Veröffentlichung entgegenstehen.',
      'Das Fotografieren oder Filmen anderer Besucher außerhalb zulässiger Aufnahmen unterliegt den gesetzlichen Bestimmungen.',
    ],
  },
  {
    titel: '§ 11 Haftung',
    punkte: [
      'Der Verein haftet unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, soweit diese auf einer schuldhaften Pflichtverletzung des Vereins, seiner gesetzlichen Vertreter oder Erfüllungsgehilfen beruhen.',
      'Für Schäden, die auf vorsätzlichem oder grob fahrlässigem Verhalten des Vereins, seiner gesetzlichen Vertreter oder Erfüllungsgehilfen beruhen, haftet der Verein nach den gesetzlichen Bestimmungen.',
      'Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung des Vereins für sonstige Schäden auf den vertragstypischen, vorhersehbaren Schaden begrenzt.',
      'Im Übrigen ist die Haftung für leicht fahrlässig verursachte Schäden ausgeschlossen, soweit dies gesetzlich zulässig ist.',
    ],
  },
  {
    titel: '§ 12 Verlust persönlicher Gegenstände',
    absaetze: [
      'Für verlorene, liegengelassene oder unbeaufsichtigt gelassene Gegenstände der Besucher haftet der Verein nur nach Maßgabe der Haftungsregelungen in § 11 dieser AGB.',
      'Fundgegenstände werden nach Möglichkeit entsprechend den gesetzlichen Bestimmungen beziehungsweise den Regelungen der Veranstaltungsstätte behandelt.',
    ],
  },
  {
    titel: '§ 13 Weiterverkauf von Eintrittskarten',
    punkte: [
      'Der gewerbliche oder kommerzielle Weiterverkauf von Eintrittskarten ohne vorherige Zustimmung des Vereins ist nicht gestattet.',
      'Eine private Weitergabe einer Eintrittskarte zum ursprünglichen Eintrittspreis oder zu einem niedrigeren Preis bleibt grundsätzlich zulässig, soweit die Eintrittskarte nicht ausdrücklich personengebunden ist.',
    ],
  },
  {
    titel: '§ 14 Datenschutz',
    absaetze: [
      'Personenbezogene Daten werden im Zusammenhang mit dem Ticketverkauf und der Durchführung der Veranstaltung nach Maßgabe der geltenden Datenschutzbestimmungen verarbeitet.',
    ],
  },
  {
    titel: '§ 15 Einbeziehung der AGB',
    absaetze: [
      'Diese AGB werden Bestandteil des jeweiligen Vertrags, wenn der Käufer bei Vertragsschluss auf ihre Geltung hingewiesen wird, die Möglichkeit erhält, in zumutbarer Weise von ihnen Kenntnis zu nehmen, und mit ihrer Geltung einverstanden ist.',
    ],
  },
  {
    titel: '§ 16 Schlussbestimmungen',
    punkte: [
      'Es gilt das Recht der Bundesrepublik Deutschland unter Beachtung der zwingenden Verbraucherschutzbestimmungen.',
      'Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, bleiben die übrigen Bestimmungen davon unberührt. An die Stelle der unwirksamen Bestimmung treten die gesetzlichen Vorschriften.',
    ],
  },
];

export default function AGBPage() {
  return (
    <div className="min-h-screen bg-light text-dark flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-dark text-light">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display mb-6 text-center">AGB</h1>
          <p className="text-xl text-center text-mist">
            Allgemeine Geschäftsbedingungen für den Verkauf von Eintrittskarten
          </p>
        </div>
      </section>

      <main className="flex-grow">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">
                <div className="bg-ice p-4 rounded-md">
                  <p className="font-bold">Zwiegespräch e. V.</p>
                  <p>Winfriedstraße 29, 33098 Paderborn</p>
                  <p>Vertreten durch den Vorstand</p>
                  <p>
                    <strong>E-Mail:</strong>{' '}
                    <a href="mailto:vorstand@zwiegespraech-theater.de" className="text-slate hover:underline">
                      vorstand@zwiegespraech-theater.de
                    </a>
                  </p>
                  <p><strong>Telefon:</strong> 015737000047</p>
                  <p className="mt-2"><strong>Stand:</strong> 10/2026</p>
                </div>
                <a
                  href="/AGB_Zwiegespraech.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="self-start inline-block bg-dark hover:bg-steel text-light font-semibold uppercase tracking-wider py-3 px-6 rounded-md transition-colors"
                >
                  AGB als PDF
                </a>
              </div>

              {paragraphen.map((p) => (
                <div key={p.titel} className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">{p.titel}</h2>
                  {p.punkte && (
                    <ol className="list-decimal pl-6 space-y-3">
                      {p.punkte.map((punkt, i) => (
                        <li key={i} className="text-lg">{punkt}</li>
                      ))}
                    </ol>
                  )}
                  {p.absaetze?.map((absatz, i) => (
                    <p key={i} className="text-lg mb-3">{absatz}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
