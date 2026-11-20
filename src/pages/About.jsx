
import { Link } from "react-router-dom";
import Icon from "../components/Icon";

const WHATSAPP_URL = "https://wa.me/4915158845018";

const principles = [
  {
    number: "01",
    title: "Practical, not perfect",
    text:
      "Your home doesn't need to look like a showroom. The goal is to make everyday spaces cleaner, calmer, and easier to enjoy.",
  },
  {
    number: "02",
    title: "Respect for your space",
    text:
      "Every home and every person is different. Your priorities, belongings, privacy, and boundaries are treated with care. Nothing is reorganized, discarded, or photographed without permission.",
  },
  {
    number: "03",
    title: "Thoughtful, reliable support",
    text:
      "I believe in honest communication, attention to detail, and clear expectations. We agree on the priorities and scope before each session is confirmed.",
  },
];

export default function About() {
  return (
    <main>
      {/* INTRO */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            About LIGPIT
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-tight">
            A little more order.
            <br />
            A little more room to breathe.
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-charcoal/70 leading-relaxed">
            LIGPIT is a founder-led cleaning and home-organizing
            service in Berlin, built on thoughtful care, practical
            solutions, and respect for the people behind every space.
          </p>
        </div>
      </section>

      {/* MEET THE FOUNDER */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-9 lg:gap-14 items-center">

            {/* Founder portrait */}
            <figure>
              <div className="rounded-2xl overflow-hidden border border-olive/15 bg-cream">
                <img
                  src="/lily.png"
                  alt="Lily Yap, founder of LIGPIT Berlin"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-center"
                />
              </div>

              <figcaption className="mt-3 text-xs text-charcoal/50 text-center">
                Lily Yap · Founder of LIGPIT
              </figcaption>
            </figure>

            {/* Founder story */}
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-3">
                The person behind LIGPIT
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Hi, I'm Lily.
              </h2>

              <p className="mt-5 text-sm sm:text-base text-charcoal/75 leading-relaxed">
                I'm a Filipina entrepreneur and business professional
                who made Berlin my home while pursuing a new chapter
                in life.
              </p>

              <p className="mt-4 text-sm sm:text-base text-charcoal/75 leading-relaxed">
                After more than two decades working in finance,
                business operations, and process improvement,
                I've learned that even small, thoughtful changes
                can make everyday life easier.
              </p>

              <p className="mt-4 text-sm sm:text-base text-charcoal/75 leading-relaxed">
                Starting over in Germany taught me that life doesn't
                always go according to plan. Between work, studies,
                family responsibilities, and changing routines,
                I came to appreciate how much a comfortable,
                manageable home can mean.
              </p>

              <p className="mt-4 text-sm sm:text-base text-charcoal/75 leading-relaxed">
                That experience became part of the inspiration
                behind LIGPIT — a service that offers practical
                support without judgment or pressure to make
                everything perfect.
              </p>

              <p className="mt-4 text-sm sm:text-base text-charcoal/75 leading-relaxed">
                I bring the values that have guided my professional
                and personal journey into my work:
                <strong className="font-medium text-charcoal">
                  {" "}integrity, attention to detail, respect,
                  and a genuine desire to serve.
                </strong>
              </p>

              <p className="mt-5 font-serif text-xl sm:text-2xl text-olive leading-relaxed">
                I believe a home should be a place of comfort,
                not another source of pressure.
              </p>

              <p className="mt-5 text-sm text-charcoal/60">
                — Lily Yap
                <span className="block mt-1 text-xs uppercase tracking-wider">
                  Founder, LIGPIT Berlin
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEHIND THE NAME */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="rounded-2xl bg-white border border-olive/15 p-7 sm:p-10 text-center">

            <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-3">
              Behind the name
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What does "LIGPIT" mean?
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-charcoal/75 leading-relaxed">
              <strong className="font-medium text-charcoal">
                Ligpit
              </strong>{" "}
              is a Filipino word meaning to tidy up,
              put things away, or bring things back into order.
            </p>

            <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-charcoal/75 leading-relaxed">
              Growing up in the Philippines, I knew it as an
              everyday word. Today, it represents something
              more meaningful to me: helping people create
              spaces where they can breathe, feel comfortable,
              and enjoy their homes again.
            </p>

            <div className="mt-7 pt-6 border-t border-olive/10">
              <p className="font-serif text-2xl sm:text-3xl text-olive">
                Restore Order. Reclaim Calm.
              </p>

              <p className="mt-3 text-sm text-charcoal/60">
                A simple philosophy for more manageable everyday living.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">

          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
              The LIGPIT approach
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What matters to me
            </h2>

            <p className="mt-4 text-sm sm:text-base text-charcoal/65 leading-relaxed">
              Inviting someone into your home requires trust.
              These principles guide the way I approach every
              client and every space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {principles.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl bg-cream/50 border border-olive/15 p-6 sm:p-7"
              >
                <div className="h-10 w-10 rounded-full bg-olive text-cream flex items-center justify-center text-xs font-medium">
                  {item.number}
                </div>

                <h3 className="mt-5 font-serif text-xl sm:text-2xl text-charcoal">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAL PROMISE */}
      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">

          <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-3">
            A personal promise
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Your home. Your priorities.
            <br />
            Thoughtful support.
          </h2>

          <p className="mt-5 text-sm sm:text-base text-charcoal/75 leading-relaxed">
            I know that every home has its own routines,
            challenges, and stories. My role isn't to judge
            how you live or decide what your home should look like.
            It's to listen, understand what matters to you,
            and help make your space easier to care for.
          </p>

          <p className="mt-4 text-sm sm:text-base text-charcoal/75 leading-relaxed">
            Whether you need regular cleaning, a deeper reset,
            or help bringing order to a particular area,
            LIGPIT is here to provide practical,
            respectful support.
          </p>

          <p className="mt-6 font-serif italic text-xl sm:text-2xl text-olive">
            Sometimes, making life a little lighter
            starts with the space around us.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-olive">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">

          <p className="text-sm uppercase tracking-[0.18em] text-cream/70 font-medium mb-3">
            Let's make your space feel better
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Ready for a little more calm?
          </h2>

          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-cream/80 leading-relaxed">
            Tell me a little about your home and what
            you need help with. We'll discuss your
            priorities and find a practical way forward.
          </p>

          <div className="mt-8">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-cream text-charcoal px-8 py-3.5 text-sm font-medium hover:bg-gold transition-colors"
            >
              Request Availability
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <p className="mt-5 text-sm text-cream/75">
            Prefer WhatsApp?{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cream font-medium hover:text-gold transition-colors"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              Message LIGPIT
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
