// src/pages/legal/Privacy.jsx
//
// Datenschutzerklärung / Privacy Policy
//
// German version is primary.
// English explanations are provided for convenience.
//
// Current website setup:
// - Website hosted on Netlify
// - Inquiry form handled through Netlify Forms
// - Contact available via email and WhatsApp
// - No analytics tools
// - No Meta Pixel or other marketing pixels
// - No embedded social-media feeds
// - No embedded maps or third-party booking widgets
// - No non-essential cookies/tracking technologies
// - Photos/videos may be shared voluntarily after an inquiry,
//   but are not uploaded through the website inquiry form
//
// Last updated: 29 August 2026

function Section({ n, deTitle, children }) {
  return (
    <div className="border-b border-olive/15 pb-6 mb-6 last:border-b-0 last:mb-0 last:pb-0">
      <h2 className="font-serif text-xl text-charcoal mb-3">
        {n}. {deTitle}
      </h2>

      {children}
    </div>
  );
}

function EN({ children }) {
  return (
    <div className="mt-3 rounded-xl bg-cream/45 px-4 py-3 text-xs text-charcoal/55 leading-relaxed">
      <span className="font-medium text-charcoal/65">
        English:{" "}
      </span>
      {children}
    </div>
  );
}

export default function Privacy() {
  return (
    <div className="bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* HEADER */}
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-3">
            Legal &amp; Privacy
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Datenschutzerklärung
          </h1>

          <p className="mt-3 text-sm text-charcoal/60 leading-relaxed">
            Privacy Policy — Die deutsche Fassung ist maßgeblich.
            Englische Erläuterungen dienen der besseren Verständlichkeit.
          </p>

          <p className="mt-2 text-xs text-charcoal/45">
            Stand: 29. August 2026
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/15 p-6 sm:p-8 text-sm text-charcoal/80 leading-relaxed">
          {/* =========================================================
              1
              ========================================================= */}
          <Section
            n={1}
            deTitle="Datenschutz auf einen Blick"
          >
            <p>
              Der Schutz Ihrer persönlichen Daten ist Ligpit wichtig.
              Diese Website verarbeitet personenbezogene Daten nur,
              soweit dies für den Betrieb der Website, die Bearbeitung
              von Anfragen, die Kommunikation mit Interessenten und
              Kunden sowie die Durchführung der Geschäftstätigkeit
              erforderlich ist.
            </p>

            <p className="mt-3">
              Die Website verwendet derzeit keine Analyse-Tools,
              keine Marketing-Pixel, keine eingebetteten
              Social-Media-Feeds, keine eingebetteten Karten,
              keine externen Buchungs-Widgets und keine
              nicht notwendigen Cookies oder vergleichbaren
              Tracking-Technologien.
            </p>

            <EN>
              Ligpit processes personal data only where necessary
              to operate the website, handle inquiries, communicate
              with prospective or existing clients, and conduct its
              business. The website currently does not use analytics,
              marketing pixels, embedded social feeds, embedded maps,
              third-party booking widgets, or non-essential tracking
              technologies.
            </EN>
          </Section>

          {/* =========================================================
              2
              ========================================================= */}
          <Section
            n={2}
            deTitle="Verantwortliche Stelle"
          >
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser
              Website ist:
            </p>

            <div className="mt-3">
              <p className="font-medium text-charcoal">
                Ligpit
              </p>

              <p>Inh. Lily Yap</p>
              <p>Kottbusser Damm 29-30</p>
              <p>c/o Maier, Hinterhaus 1. OG</p>
              <p>10967 Berlin</p>
              <p>Germany</p>
            </div>

            <div className="mt-3">
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:hello@ligpit.com"
                  className="text-olive hover:text-charcoal"
                >
                  hello@ligpit.com
                </a>
              </p>

              <p>
                Telefon / WhatsApp:{" "}
                <a
                  href="tel:+4915158845018"
                  className="text-olive hover:text-charcoal"
                >
                  +49 151 58845018
                </a>
              </p>
            </div>

            <EN>
              The controller responsible for processing personal
              data on this website is Ligpit, operated by Lily Yap,
              at the address and contact details listed above.
            </EN>
          </Section>

          {/* =========================================================
              3
              ========================================================= */}
          <Section
            n={3}
            deTitle="Welche Daten können über das Anfrageformular verarbeitet werden?"
          >
            <p>
              Je nachdem, welche Angaben Sie freiwillig machen und
              welche Anfrageoptionen für Ihren Fall relevant sind,
              können über das Ligpit-Anfrageformular insbesondere
              folgende Daten verarbeitet werden:
            </p>

            <ul className="list-disc pl-5 mt-3 space-y-1.5">
              <li>Name</li>

              <li>
                E-Mail-Adresse und/oder Telefon- bzw.
                WhatsApp-Nummer
              </li>

              <li>
                bevorzugte Kontaktmethode
              </li>

              <li>
                gewünschte bzw. ausgewählte Leistung
              </li>

              <li>
                vom Formular vorgeschlagener Leistungsbereich
                bzw. vorgeschlagener Startpunkt
              </li>

              <li>
                Berliner Postleitzahl, Stadtteil oder Gegend
              </li>

              <li>
                Art des Raums, z. B. Wohnung, Haus,
                Büro oder Arbeitsplatz
              </li>

              <li>
                ungefähre Größe der Fläche
              </li>

              <li>
                Angaben zum aktuellen Zustand des Raums
              </li>

              <li>
                Schwerpunkte und Prioritäten der Anfrage
              </li>

              <li>
                gewünschte Häufigkeit der Unterstützung
              </li>

              <li>
                bevorzugter Termin, Uhrzeit oder sonstige
                zeitliche Hinweise
              </li>

              <li>
                Angaben zum Zugang, z. B. Etage und Aufzug,
                soweit relevant
              </li>

              <li>
                praktische Hinweise zum Haushalt, Gebäude
                oder Arbeitsplatz
              </li>

              <li>
                Angaben dazu, ob Reinigungsmittel und
                Arbeitsgeräte vorhanden sind
              </li>

              <li>
                bei gewerblichen Anfragen ggf. Firmen- oder
                Arbeitsplatzname und gewünschter Reinigungszeitraum
              </li>

              <li>
                Angabe, ob eine Rechnung gewünscht wird
              </li>

              <li>
                freiwillige Angabe darüber, wie Sie Ligpit
                gefunden haben
              </li>

              <li>
                bei Empfehlungen ggf. Name der verweisenden Person
              </li>

              <li>
                freiwillige Nachrichten und sonstige
                Freitextangaben
              </li>

              <li>
                Bestätigung, dass Ligpit Sie bezüglich der Anfrage
                kontaktieren darf
              </li>
            </ul>

            <p className="mt-3 text-charcoal/60">
              Bitte geben Sie im Anfrageformular keine Türcodes,
              Alarmdaten, Schlüsselorte, Passwörter oder andere
              besonders sensible Zugangsinformationen an.
            </p>

            <EN>
              Depending on the options relevant to your inquiry,
              the form may collect your name, email or WhatsApp
              number, preferred reply method, requested service,
              Berlin area, type and approximate size of the space,
              current condition, priorities, frequency, preferred
              timing, access information, supplies availability,
              relevant office details, invoice preference,
              referral/source information, optional notes, and your
              confirmation that Ligpit may contact you about the
              inquiry. The website may also derive a suggested
              service starting point from the answers you provide.
            </EN>
          </Section>

          {/* =========================================================
              4
              ========================================================= */}
          <Section
            n={4}
            deTitle="Zwecke der Verarbeitung"
          >
            <p>
              Die erhobenen Daten werden insbesondere für folgende
              Zwecke verarbeitet:
            </p>

            <ul className="list-disc pl-5 mt-3 space-y-1.5">
              <li>Bearbeitung Ihrer Anfrage</li>

              <li>
                Einschätzung des voraussichtlichen Leistungsumfangs
              </li>

              <li>
                Prüfung der zeitlichen und örtlichen Machbarkeit
              </li>

              <li>
                Vorbereitung einer individuellen Schätzung oder
                eines Angebots
              </li>

              <li>
                Terminabstimmung und Kommunikation
              </li>

              <li>
                Durchführung und Verwaltung einer möglichen
                Geschäftsbeziehung
              </li>

              <li>
                Rechnungsstellung und Erfüllung gesetzlicher
                Pflichten, soweit erforderlich
              </li>

              <li>
                technischer und sicherer Betrieb der Website
              </li>
            </ul>

            <EN>
              Data is used to process your inquiry, assess the
              requested scope, review location and scheduling
              practicality, prepare an estimate or offer,
              communicate with you, administer any resulting
              business relationship, issue invoices where required,
              and operate the website securely.
            </EN>
          </Section>

          {/* =========================================================
              5
              ========================================================= */}
          <Section
            n={5}
            deTitle="Rechtsgrundlagen der Verarbeitung"
          >
            <p>
              Die Verarbeitung personenbezogener Daten erfolgt
              insbesondere auf Grundlage der folgenden
              Rechtsgrundlagen der Datenschutz-Grundverordnung
              (DSGVO):
            </p>

            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li>
                <strong className="text-charcoal">
                  Art. 6 Abs. 1 lit. b DSGVO
                </strong>
                {" — "}
                für Anfragen, Kostenschätzungen, Angebote,
                Terminabstimmungen und sonstige vorvertragliche
                Kommunikation sowie zur Durchführung eines Vertrags
              </li>

              <li>
                <strong className="text-charcoal">
                  Art. 6 Abs. 1 lit. f DSGVO
                </strong>
                {" — "}
                für den sicheren und stabilen Betrieb der Website
                sowie berechtigte administrative und geschäftliche
                Interessen
              </li>

              <li>
                <strong className="text-charcoal">
                  Art. 6 Abs. 1 lit. c DSGVO
                </strong>
                {" — "}
                soweit gesetzliche Verpflichtungen bestehen,
                insbesondere handels- oder steuerrechtliche
                Aufbewahrungspflichten
              </li>

              <li>
                <strong className="text-charcoal">
                  Art. 6 Abs. 1 lit. a DSGVO
                </strong>
                {" — "}
                wenn Sie für eine bestimmte freiwillige Verarbeitung
                ausdrücklich Ihre Einwilligung geben, beispielsweise
                für die Veröffentlichung eines Testimonials oder
                die öffentliche Verwendung bestimmter Fotos oder
                Videos
              </li>
            </ul>

            <EN>
              Depending on the purpose, processing is based on
              Art. 6(1)(b) GDPR for inquiries, estimates and
              contractual/pre-contractual communication;
              Art. 6(1)(f) GDPR for website security and legitimate
              administrative interests; Art. 6(1)(c) GDPR for legal
              obligations; and Art. 6(1)(a) GDPR where you give
              explicit voluntary consent, for example for a public
              testimonial or particular photo/video use.
            </EN>
          </Section>

          {/* =========================================================
              6
              ========================================================= */}
          <Section
            n={6}
            deTitle="Kontaktformular und Netlify Forms"
          >
            <p>
              Das Anfrageformular dieser Website wird über
              Netlify Forms und die technische Infrastruktur von
              Netlify verarbeitet.
            </p>

            <p className="mt-3">
              Wenn Sie das Formular absenden, werden die von Ihnen
              eingegebenen Daten technisch an Netlify übermittelt
              und für Ligpit bereitgestellt, damit Ihre Anfrage
              bearbeitet werden kann.
            </p>

            <p className="mt-3 text-charcoal/60">
              Anbieter: Netlify, Inc. und/oder verbundene
              Unternehmen. Die Datenverarbeitung richtet sich
              zusätzlich nach den jeweils geltenden Vereinbarungen
              und Datenschutzbestimmungen von Netlify.
            </p>

            <EN>
              Ligpit's inquiry form uses Netlify Forms. Information
              submitted through the form is technically transmitted
              to Netlify and made available to Ligpit so the inquiry
              can be processed.
            </EN>
          </Section>

          {/* =========================================================
              7
              ========================================================= */}
          <Section
            n={7}
            deTitle="Kontakt über WhatsApp"
          >
            <p>
              Wenn Sie Ligpit über WhatsApp kontaktieren, werden
              insbesondere Ihre Telefonnummer, Profildaten soweit
              sichtbar sowie die von Ihnen gesendeten Nachrichten
              durch WhatsApp bzw. Meta verarbeitet.
            </p>

            <p className="mt-3">
              Die Nutzung von WhatsApp ist freiwillig. Alternativ
              können Sie Ligpit über das Website-Anfrageformular
              oder per E-Mail kontaktieren.
            </p>

            <p className="mt-3 text-charcoal/60">
              Für die Verarbeitung durch WhatsApp / Meta gelten
              zusätzlich deren eigene Datenschutzbestimmungen.
            </p>

            <EN>
              If you contact Ligpit through WhatsApp, your phone
              number and message content, and potentially visible
              profile information, are processed through WhatsApp /
              Meta. Using WhatsApp is optional; you may use the
              website form or email instead.
            </EN>
          </Section>

          {/* =========================================================
              8
              ========================================================= */}
          <Section
            n={8}
            deTitle="E-Mail-Kommunikation"
          >
            <p>
              Wenn Sie Ligpit per E-Mail kontaktieren, werden Ihre
              E-Mail-Adresse sowie die von Ihnen übermittelten
              Inhalte zur Bearbeitung Ihrer Nachricht gespeichert
              und verarbeitet.
            </p>

            <p className="mt-3 text-charcoal/60">
              Für die geschäftliche E-Mail-Kommunikation wird
              derzeit Namecheap Private Email verwendet.
            </p>

            <EN>
              If you contact Ligpit by email, your email address
              and the information contained in your message are
              processed in order to respond to you. Ligpit currently
              uses Namecheap Private Email for business email.
            </EN>
          </Section>

          {/* =========================================================
              9
              ========================================================= */}
          <Section
            n={9}
            deTitle="Fotos, Videos und freiwillig übermittelte Raumaufnahmen"
          >
            <p>
              Das Website-Anfrageformular enthält derzeit keine
              Funktion zum direkten Hochladen von Fotos oder Videos.
            </p>

            <p className="mt-3">
              Wenn Sie freiwillig Fotos oder Videos Ihres Raums
              nach einer Anfrage per WhatsApp, E-Mail oder auf einem
              anderen vereinbarten Weg übermitteln, können diese
              zur Beurteilung des Raums, zur Planung des Umfangs
              oder zur Dokumentation einer vereinbarten Leistung
              verwendet werden.
            </p>

            <p className="mt-3">
              Ligpit veröffentlicht keine Fotos oder Videos Ihres
              privaten Raums ohne Ihre ausdrückliche Zustimmung.
              Personen, Dokumente, Adressen, Bildschirme,
              Wertgegenstände und andere identifizierende oder
              sensible Informationen sollen nach Möglichkeit nicht
              Bestandteil solcher Aufnahmen sein.
            </p>

            <EN>
              The website form does not currently include direct
              photo or video uploads. If you voluntarily share
              images later by WhatsApp, email, or another agreed
              method, they may be used to understand the space,
              plan the work, or document an agreed service.
              Images of private spaces are not published without
              explicit permission.
            </EN>
          </Section>

          {/* =========================================================
              10
              ========================================================= */}
          <Section
            n={10}
            deTitle="Kundenfeedback und Testimonials"
          >
            <p>
              Kunden können Ligpit freiwillig Feedback zu einer
              abgeschlossenen Leistung geben.
            </p>

            <p className="mt-3">
              Feedback wird nur dann öffentlich als Testimonial
              verwendet, wenn hierfür eine entsprechende Zustimmung
              vorliegt. Je nach erteilter Zustimmung kann ein
              Testimonial beispielsweise mit dem Vornamen oder
              anonym veröffentlicht werden.
            </p>

            <p className="mt-3">
              Feedback, für das keine Erlaubnis zur öffentlichen
              Verwendung erteilt wurde, bleibt intern und wird
              nicht als öffentliches Testimonial auf der Website
              verwendet.
            </p>

            <EN>
              Client feedback may be submitted voluntarily.
              Ligpit only publishes feedback as a testimonial when
              permission for public use has been given. Depending
              on that permission, feedback may be shown using a
              first name or anonymously. Feedback without public-use
              permission remains private.
            </EN>
          </Section>

          {/* =========================================================
              11
              ========================================================= */}
          <Section
            n={11}
            deTitle="Hosting und Server-Logdaten"
          >
            <p>
              Diese Website wird über Netlify gehostet.
              Beim Aufruf der Website können durch den
              Hosting-Anbieter technisch erforderliche Serverdaten
              verarbeitet werden.
            </p>

            <p className="mt-3">
              Dazu können beispielsweise gehören:
            </p>

            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>IP-Adresse</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>aufgerufene Seite oder Datei</li>
              <li>Browsertyp und Betriebssystem</li>
              <li>technische Fehler- und Sicherheitsinformationen</li>
            </ul>

            <p className="mt-3">
              Diese Verarbeitung dient insbesondere der sicheren,
              stabilen und technisch zuverlässigen Bereitstellung
              der Website.
            </p>

            <EN>
              The website is hosted through Netlify. Technical
              server-log information such as IP address, date and
              time, requested page, browser information, and
              security/error data may be processed as necessary
              to provide and secure the website.
            </EN>
          </Section>

          {/* =========================================================
              12
              ========================================================= */}
          <Section
            n={12}
            deTitle="Cookies, Analyse und Tracking"
          >
            <p>
              Diese Website verwendet derzeit keine
              Analyse-Dienste, keine Marketing-Pixel und keine
              vergleichbaren nicht notwendigen
              Tracking-Technologien.
            </p>

            <p className="mt-3">
              Insbesondere ist derzeit kein Meta Pixel auf der
              Website aktiviert.
            </p>

            <p className="mt-3">
              Sollte Ligpit künftig Analyse-, Marketing- oder andere
              einwilligungspflichtige Technologien einsetzen,
              werden diese Datenschutzerklärung und gegebenenfalls
              erforderliche Einwilligungsmechanismen vor deren
              Einsatz entsprechend angepasst.
            </p>

            <EN>
              This website currently does not use analytics
              services, marketing pixels, or comparable
              non-essential tracking technologies. In particular,
              Meta Pixel is not currently active. If this changes,
              the privacy information and any required consent
              mechanism will be updated before such technologies
              are activated.
            </EN>
          </Section>

          {/* =========================================================
              13
              ========================================================= */}
          <Section
            n={13}
            deTitle="Externe Links und soziale Netzwerke"
          >
            <p>
              Die Website kann Links zu externen Diensten und
              Social-Media-Profilen von Ligpit enthalten,
              beispielsweise Facebook, Instagram oder WhatsApp.
            </p>

            <p className="mt-3">
              Inhalte dieser Plattformen werden derzeit nicht als
              Social-Media-Feed direkt in die Website eingebettet.
              Erst wenn Sie einen externen Link anklicken, verlassen
              Sie die Ligpit-Website und es gelten die
              Datenschutzbestimmungen des jeweiligen Anbieters.
            </p>

            <EN>
              Ligpit may link to external services such as Facebook,
              Instagram, or WhatsApp. Social-media feeds are not
              currently embedded directly in the website. When you
              follow an external link, the privacy terms of that
              provider apply.
            </EN>
          </Section>

          {/* =========================================================
              14
              ========================================================= */}
          <Section
            n={14}
            deTitle="Empfänger personenbezogener Daten und mögliche Verarbeitung außerhalb der EU"
          >
            <p>
              Personenbezogene Daten werden nur an externe
              Dienstleister oder Empfänger übermittelt, soweit dies
              für die Bereitstellung der Website, die Bearbeitung
              Ihrer Anfrage, die Kommunikation oder die Erfüllung
              gesetzlicher Pflichten erforderlich ist.
            </p>

            <p className="mt-3">
              Dazu können insbesondere gehören:
            </p>

            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                Netlify als Hosting- und Formularanbieter
              </li>

              <li>
                Namecheap Private Email als E-Mail-Dienst
              </li>

              <li>
                WhatsApp / Meta, wenn Sie diese Kontaktmethode
                selbst nutzen
              </li>
            </ul>

            <p className="mt-3">
              Einige dieser Anbieter oder deren technische
              Dienstleister können personenbezogene Daten auch
              außerhalb der Europäischen Union bzw. des
              Europäischen Wirtschaftsraums verarbeiten.
              In solchen Fällen richtet sich die Übermittlung nach
              den jeweils anwendbaren datenschutzrechtlichen
              Voraussetzungen und Schutzmechanismen.
            </p>

            <EN>
              Data is shared with service providers only where
              necessary to host the website, process inquiries,
              communicate with you, or meet legal obligations.
              Relevant providers may include Netlify, Namecheap
              Private Email, and WhatsApp / Meta where you choose
              to use WhatsApp. Some providers may process data
              outside the EU/EEA; such transfers are subject to
              the applicable data-protection safeguards.
            </EN>
          </Section>

          {/* =========================================================
              15
              ========================================================= */}
          <Section
            n={15}
            deTitle="Speicherdauer"
          >
            <p>
              Personenbezogene Daten werden grundsätzlich nur so
              lange gespeichert, wie dies für den jeweiligen Zweck
              erforderlich ist.
            </p>

            <p className="mt-3">
              Daten aus Anfragen werden insbesondere so lange
              aufbewahrt, wie dies zur Bearbeitung der Anfrage,
              zur Kommunikation und für eine möglicherweise daraus
              entstehende Geschäftsbeziehung erforderlich ist.
            </p>

            <p className="mt-3">
              Soweit gesetzliche Aufbewahrungspflichten bestehen,
              beispielsweise für Rechnungs- oder Geschäftsunterlagen,
              werden die betreffenden Daten entsprechend den
              gesetzlichen Fristen länger gespeichert.
            </p>

            <p className="mt-3">
              Einwilligungsbasierte Inhalte werden gelöscht oder
              nicht weiter öffentlich verwendet, wenn eine
              Einwilligung wirksam für die Zukunft widerrufen wird,
              soweit keine andere Rechtsgrundlage oder gesetzliche
              Pflicht entgegensteht.
            </p>

            <EN>
              Personal data is retained only for as long as
              necessary for its purpose. Inquiry data may be kept
              while the inquiry and any resulting business
              relationship are being handled. Longer retention may
              apply where legal accounting, tax, or business-record
              obligations require it. Consent-based processing may
              be stopped for the future when consent is withdrawn,
              subject to other applicable legal requirements.
            </EN>
          </Section>

          {/* =========================================================
              16
              ========================================================= */}
          <Section
            n={16}
            deTitle="Ihre Rechte nach der DSGVO"
          >
            <p>
              Soweit die gesetzlichen Voraussetzungen erfüllt sind,
              haben Sie insbesondere folgende Rechte:
            </p>

            <ul className="list-disc pl-5 mt-3 space-y-1.5">
              <li>
                Recht auf Auskunft über Ihre gespeicherten
                personenbezogenen Daten
              </li>

              <li>
                Recht auf Berichtigung unrichtiger Daten
              </li>

              <li>
                Recht auf Löschung
              </li>

              <li>
                Recht auf Einschränkung der Verarbeitung
              </li>

              <li>
                Recht auf Datenübertragbarkeit
              </li>

              <li>
                Recht auf Widerspruch gegen bestimmte
                Verarbeitungen
              </li>

              <li>
                Recht, eine erteilte Einwilligung jederzeit mit
                Wirkung für die Zukunft zu widerrufen
              </li>

              <li>
                Recht auf Beschwerde bei einer zuständigen
                Datenschutzaufsichtsbehörde
              </li>
            </ul>

            <p className="mt-3">
              Zur Ausübung Ihrer Datenschutzrechte können Sie
              Ligpit unter{" "}
              <a
                href="mailto:hello@ligpit.com"
                className="text-olive hover:text-charcoal"
              >
                hello@ligpit.com
              </a>{" "}
              kontaktieren.
            </p>

            <EN>
              Subject to the legal requirements, you may have rights
              of access, correction, deletion, restriction,
              portability, objection, withdrawal of consent for the
              future, and complaint to a supervisory authority.
              You can contact hello@ligpit.com to exercise your
              rights.
            </EN>
          </Section>

          {/* =========================================================
              17
              ========================================================= */}
          <Section
            n={17}
            deTitle="Zuständige Datenschutz-Aufsichtsbehörde"
          >
            <p>
              Sie haben das Recht, sich bei einer
              Datenschutz-Aufsichtsbehörde zu beschweren.
            </p>

            <p className="mt-3">
              Für Berlin ist insbesondere zuständig:
            </p>

            <div className="mt-3">
              <p className="font-medium text-charcoal">
                Berliner Beauftragte für Datenschutz und
                Informationsfreiheit
              </p>

              <p>Alt-Moabit 59–61</p>
              <p>10555 Berlin</p>
              <p>Germany</p>

              <p className="mt-2">
                E-Mail:{" "}
                <a
                  href="mailto:mailbox@datenschutz-berlin.de"
                  className="text-olive hover:text-charcoal"
                >
                  mailbox@datenschutz-berlin.de
                </a>
              </p>

              <p>
                Website:{" "}
                <a
                  href="https://www.datenschutz-berlin.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-olive hover:text-charcoal"
                >
                  www.datenschutz-berlin.de
                </a>
              </p>
            </div>

            <EN>
              You may lodge a complaint with a data-protection
              supervisory authority. The Berlin Commissioner for
              Data Protection and Freedom of Information is the
              competent authority listed above.
            </EN>
          </Section>

          {/* =========================================================
              18
              ========================================================= */}
          <Section
            n={18}
            deTitle="Aktualisierung dieser Datenschutzerklärung"
          >
            <p>
              Ligpit aktualisiert diese Datenschutzerklärung, wenn
              sich die Website, die eingesetzten Dienstleister oder
              der Umfang der Datenverarbeitung wesentlich ändern.
            </p>

            <p className="mt-3">
              Insbesondere wird die Datenschutzerklärung vor der
              Einführung zusätzlicher Analyse-, Tracking-,
              Marketing- oder Buchungstechnologien entsprechend
              angepasst.
            </p>

            <EN>
              This Privacy Policy will be updated when the website,
              service providers, or processing activities materially
              change, including before new analytics, tracking,
              marketing, or booking technologies are introduced.
            </EN>
          </Section>

          {/* FOOT NOTE */}
          <div className="pt-1">
            <p className="text-xs text-charcoal/45 leading-relaxed">
              Stand: 29. August 2026. Die englischen Erläuterungen
              dienen ausschließlich der besseren Verständlichkeit.
              Im Zweifel ist die deutsche Fassung maßgeblich.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}