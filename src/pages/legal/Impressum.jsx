// src/pages/legal/Impressum.jsx
//
// Impressum / Legal Notice
// German version is primary.
// Business identifier verified against the BZSt W-IdNr. notice dated 16.07.2026.

import { Hero } from "../../components/Design";

export default function Impressum() {
  return (
    <div className="l-legal">
      <Hero loc="Legal notice" title={<>Impressum.</>}  />
      <div className="l-wrap l-sec" style={{ paddingInline: "clamp(20px,4vw,40px)" }}>
        <div className="max-w-3xl space-y-7 text-[15px] text-charcoal/80 leading-relaxed">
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
                className="text-teal underline underline-offset-4 hover:text-charcoal"
              >
                +49 151 58845018
              </a>
            </p>

            <p>
              E-Mail:{" "}
              <a
                href="mailto:hello@ligpit.com"
                className="text-teal underline underline-offset-4 hover:text-charcoal"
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

          <div className="border-t border-[#d6d1c7] pt-5">
            <p className="text-[13px] text-charcoal/75 leading-relaxed">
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
