// src/pages/About.jsx

import { Link } from "react-router-dom";
import Icon from "../components/Icon";

const WHATSAPP_URL = "https://wa.me/4915158845018";

const principles = [
  {
    number: "01",
    title: "Practical, not perfect",
    text:
      "The goal is not to create a show home. It is to make the space cleaner, calmer, and easier to manage.",
  },
  {
    number: "02",
    title: "Respect for your space",
    text:
      "Priorities and boundaries are discussed clearly. Nothing is reorganized, discarded, or photographed without permission.",
  },
  {
    number: "03",
    title: "Clear communication",
    text:
      "Scope, expectations, and the estimate are clarified before a session is confirmed.",
  },
];

export default function About() {
  return (
    <div>
      {/* ===================================================================
          INTRO
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            About Ligpit
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Personal support for calmer spaces
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base text-charcoal/70 leading-relaxed">
            Ligpit is a Berlin-based cleaning and light organizing service
            built around practical help, clear communication, and respect for
            the spaces people live and work in.
          </p>
        </div>
      </section>

      {/* ===================================================================
          FOUNDER
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-8 sm:gap-10 items-center">
            {/* Photo */}
            <div>
              <div className="rounded-2xl overflow-hidden border border-olive/15 bg-cream">
                <img
                  src="/lily.png"
                  alt="Lily Yap, founder of Ligpit"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
              </div>

              <p className="mt-2 text-xs text-charcoal/45 text-center">
                Lily Yap · Founder of Ligpit
              </p>
            </div>

            {/* Founder story */}
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-2">
                The person behind Ligpit
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Hi, I&apos;m Lily.
              </h2>

              <p className="mt-4 text-sm sm:text-base text-charcoal/70 leading-relaxed">
                I started Ligpit because everyday spaces can become difficult
                to keep up with when life gets busy — work, family, moving,
                changing routines, or simply not having enough time.
              </p>

              <p className="mt-4 text-sm sm:text-base text-charcoal/70 leading-relaxed">
                Sometimes the most useful support is not pressure to make
                everything perfect. It is having someone help restore a little
                order, take care of the practical work, and make the space feel
                more manageable again.
              </p>

              <p className="mt-4 text-sm sm:text-base text-charcoal/70 leading-relaxed">
                That is the kind of service I want Ligpit to provide:
                thoughtful, practical help with clear expectations and respect
                for the person behind every space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          THE NAME
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="rounded-2xl bg-white border border-olive/15 p-6 sm:p-8 text-center">
            <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-2">
              Behind the name
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What does “Ligpit” mean?
            </h2>

            <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-charcoal/70 leading-relaxed">
              <strong className="font-medium text-charcoal">Ligpit</strong> is
              a Filipino word used around the idea of tidying up, putting
              things away, clearing a space, or bringing things back into
              order.
            </p>

            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-charcoal/70 leading-relaxed">
              For this service, it reflects something simple: helping a home
              or workspace feel cleaner, calmer, and easier to manage — one
              space at a time.
            </p>

            <p className="mt-5 font-serif text-xl sm:text-2xl text-olive">
              Restore Order. Reclaim Calm.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          PRINCIPLES
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              The approach
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What matters to Ligpit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {principles.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl bg-cream/50 border border-olive/15 p-6"
              >
                <div className="h-9 w-9 rounded-full bg-olive text-cream flex items-center justify-center text-xs font-medium">
                  {item.number}
                </div>

                <h3 className="mt-5 font-serif text-xl text-charcoal">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-charcoal/65 leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          FINAL CTA
          =================================================================== */}
      <section className="bg-olive">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-cream/70 font-medium mb-2">
            Ready when you are
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Want to know if Ligpit is a fit?
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            Tell Ligpit a little about your space and what you need help with.
            Your request will be reviewed before anything is confirmed.
          </p>

          <div className="mt-7">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-cream text-charcoal px-8 py-3 text-sm font-medium hover:bg-gold transition-colors"
            >
              Request Availability
              <span
                className="ml-2"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>

          <p className="mt-4 text-sm text-cream/70">
            Prefer WhatsApp?{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cream font-medium hover:text-gold transition-colors"
            >
              <Icon
                name="whatsapp"
                className="h-4 w-4"
              />
              Message Ligpit
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}