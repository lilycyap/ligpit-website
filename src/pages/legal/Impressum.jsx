// src/pages/legal/Impressum.jsx
//
// Impressum / Legal Notice
// German version is primary.
// Business identifier verified against the BZSt W-IdNr. notice dated 16.07.2026.

export default function Impressum() {
  return (
    <div className="bg-cream">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-3">
            Legal notice
          </p>

          <h1 className="font-serif text-4xl text-charcoal">
            Impressum
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-olive/15 p-6 sm:p-8 space-y-7 text-sm text-charcoal/80 leading-relaxed">
          <section>
            <h2 className="font-semibold text-charcoal mb-2">
              Angaben gemäß § 5 DDG
            </h2>

            <p>Ligpit</p>
            <p>Inh. Lily Yap</p>
            <p>Kottbusser Damm 29-30</p>
            <p>c/o Maier, Hinterhaus 1. OG</p>
            <p>10967 Berlin</p>
            <p>Deutschland</p>
          </section>

          <section>
            <h2 className="font-semibold text-charcoal mb-2">
              Kontakt
            </h2>

            <p>
              Telefon / WhatsApp:{" "}
              <a
                href="tel:+4915158845018"
                className="text-olive hover:text-charcoal"
              >
                +49 151 58845018
              </a>
            </p>

            <p>
              E-Mail:{" "}
              <a
                href="mailto:hello@ligpit.com"
                className="text-olive hover:text-charcoal"
              >
                hello@ligpit.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-charcoal mb-2">
              Wirtschafts-Identifikationsnummer
            </h2>

            <p>
              Wirtschafts-Identifikationsnummer (W-IdNr.) gemäß § 139c AO:
            </p>
            <p>DE463733967-00001</p>
          </section>

          <section>
            <h2 className="font-semibold text-charcoal mb-2">
              Verbraucherstreitbeilegung
            </h2>

            <p>
              Wir sind nicht verpflichtet und nicht bereit, an
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <div className="border-t border-olive/15 pt-5">
            <p className="text-xs text-charcoal/55 leading-relaxed">
              English note: This legal notice is provided primarily in
              German. The German information above is the authoritative
              version.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
