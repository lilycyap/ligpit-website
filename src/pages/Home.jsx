// src/pages/Home.jsx

import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { coreServices } from "../data/services";

const WHATSAPP_URL = "https://wa.me/4915158845018";

// ─────────────────────────────────────────────────────────────────────────────
// HERO ILLUSTRATION
// ─────────────────────────────────────────────────────────────────────────────

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full max-w-sm md:max-w-md xl:max-w-lg mx-auto"
    >
      <rect
        x="16"
        y="16"
        width="288"
        height="248"
        rx="20"
        fill="#F0EDE8"
      />

      <rect
        x="36"
        y="186"
        width="248"
        height="2"
        rx="1.25"
        fill="#6F7A63"
        fillOpacity="0.3"
      />

      <rect
        x="48"
        y="138"
        width="22"
        height="48"
        rx="3"
        fill="#6F7A63"
        fillOpacity="0.52"
      />

      <rect
        x="74"
        y="150"
        width="14"
        height="36"
        rx="3"
        fill="#B8965A"
        fillOpacity="0.44"
      />

      <rect
        x="92"
        y="132"
        width="26"
        height="54"
        rx="3"
        fill="#6F7A63"
        fillOpacity="0.33"
      />

      <rect
        x="122"
        y="157"
        width="17"
        height="29"
        rx="3"
        fill="#B8965A"
        fillOpacity="0.36"
      />

      <rect
        x="158"
        y="165"
        width="56"
        height="14"
        rx="5"
        fill="#FFFFFF"
        stroke="#6F7A63"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />

      <rect
        x="162"
        y="153"
        width="50"
        height="14"
        rx="4"
        fill="#FFFFFF"
        stroke="#6F7A63"
        strokeWidth="1.2"
        strokeOpacity="0.42"
      />

      <rect
        x="166"
        y="143"
        width="44"
        height="12"
        rx="4"
        fill="#FFFFFF"
        stroke="#6F7A63"
        strokeWidth="1"
        strokeOpacity="0.3"
      />

      <rect
        x="236"
        y="164"
        width="28"
        height="22"
        rx="3"
        fill="#6F7A63"
        fillOpacity="0.25"
      />

      <ellipse
        cx="250"
        cy="164"
        rx="14"
        ry="4.5"
        fill="#6F7A63"
        fillOpacity="0.3"
      />

      <path
        d="M250 160 C253 147 263 140 266 133"
        stroke="#6F7A63"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity="0.52"
      />

      <path
        d="M250 154 C246 142 236 137 233 130"
        stroke="#6F7A63"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />

      <path
        d="M250 162 C255 152 259 145 257 137"
        stroke="#6F7A63"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.32"
      />

      <rect
        x="50"
        y="72"
        width="44"
        height="36"
        rx="8"
        stroke="#B8965A"
        strokeWidth="1.5"
        strokeOpacity="0.45"
      />

      <path
        d="M60 72 C60 63 88 63 88 72"
        stroke="#B8965A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />

      <line
        x1="65"
        y1="82"
        x2="65"
        y2="105"
        stroke="#6F7A63"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.36"
      />

      <line
        x1="74"
        y1="79"
        x2="74"
        y2="105"
        stroke="#B8965A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.42"
      />

      <line
        x1="83"
        y1="82"
        x2="83"
        y2="105"
        stroke="#6F7A63"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.3"
      />

      <rect
        x="176"
        y="62"
        width="90"
        height="62"
        rx="6"
        fill="#FAF7F2"
        stroke="#6F7A63"
        strokeWidth="1.25"
        strokeOpacity="0.28"
      />

      <path
        d="M221 118 C221 104 228 93 226 80"
        stroke="#6F7A63"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.38"
      />

      <path
        d="M221 111 C215 100 206 97 204 89"
        stroke="#6F7A63"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.32"
      />

      <path
        d="M221 108 C228 98 235 96 237 88"
        stroke="#6F7A63"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.26"
      />

      <circle
        cx="145"
        cy="92"
        r="4.5"
        fill="#B8965A"
        fillOpacity="0.25"
      />

      <circle
        cx="158"
        cy="85"
        r="3"
        fill="#6F7A63"
        fillOpacity="0.25"
      />

      <circle
        cx="168"
        cy="93"
        r="3.5"
        fill="#B8965A"
        fillOpacity="0.2"
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HOMEPAGE DATA
// ─────────────────────────────────────────────────────────────────────────────

const trustHighlights = [
  "Clear estimate before booking",
  "Priorities agreed in advance",
  "Business liability insured",
];

const homepageServiceIds = [
  "home-clean",
  "first-reset-clean",
  "office-clean",
];

const primaryServices = homepageServiceIds
  .map((id) => coreServices.find((service) => service.id === id))
  .filter(Boolean);

const processSteps = [
  {
    number: "01",
    title: "Tell Ligpit about your space",
    description:
      "Share what you need help with, your space, and preferred timing.",
  },
  {
    number: "02",
    title: "Receive your estimate",
    description:
      "Your request is reviewed personally and anything unclear is confirmed with you.",
  },
  {
    number: "03",
    title: "Confirm your session",
    description:
      "Scope, timing, and estimate are agreed before your session is booked.",
  },
];

const trustPrinciples = [
  {
    title: "Respect for your space",
    description:
      "Every space is treated with care, whatever its starting condition. No judgment.",
  },
  {
    title: "You stay in control",
    description:
      "Nothing is discarded, reorganized, or photographed without your permission.",
  },
  {
    title: "Clear expectations",
    description:
      "Priorities and scope are agreed before the session so you know what to expect.",
  },
];

const testimonials = [
  {
    quote:
      "I trusted her immediately and left her alone in my apartment. Can't wait for next visit.",
    name: "Georgia",
    context: "Home cleaning client",
  },
  {
    quote:
      "She respects people's time, and my wishes for my home and treats my place with care.",
    name: "Angelica",
    context: "Home cleaning client",
  },
  {
    quote:
      "We were able to discuss what was needed, and also when the session finished.",
    name: "Tina",
    context: "Home cleaning client",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPACT HOMEPAGE SERVICE CARD
// The detailed ServiceCard component remains available for the full Services page.
// ─────────────────────────────────────────────────────────────────────────────

function HomeServiceCard({ service }) {
  return (
    <article className="h-full bg-white rounded-2xl border border-olive/15 p-6 flex flex-col">
      <div className="h-10 w-10 rounded-full bg-olive/10 flex items-center justify-center text-olive mb-4">
        <Icon name={service.icon} className="h-5 w-5" />
      </div>

      <h3 className="font-serif text-xl text-charcoal">
        {service.name}
      </h3>

      <p className="mt-1 text-xs text-gold font-medium">
        {service.tagline}
      </p>

      <p className="mt-3 text-sm text-charcoal/70 leading-relaxed flex-1">
        {service.summary}
      </p>

      <Link
        to={`/services/${service.id}`}
        className="mt-5 text-sm font-medium text-olive hover:text-charcoal transition-colors"
      >
        Learn more →
      </Link>
    </article>
  );
}

export default function Home() {
  return (
    <div>
      {/* ===================================================================
          HERO
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-9 sm:pb-11">
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.85fr] items-center gap-7 lg:gap-6">
            <div className="text-center lg:text-left">
              <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-4">
                Home &amp; Office Cleaning in Berlin
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-charcoal leading-[0.95]">
                <span className="block">Restore Order.</span>
                <span className="block">Reclaim Calm.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-charcoal/80 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                Thoughtful home and office cleaning in Berlin, with light
                organizing when useful — clear priorities, respectful support,
                and a calmer, more manageable space.
              </p>

              <div className="mt-7">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-charcoal text-cream px-8 py-3 text-sm font-medium hover:bg-olive transition-colors"
                >
                  Request Availability
                  <span className="ml-2" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>

              <p className="mt-4 text-sm text-charcoal/55">
                Prefer WhatsApp?{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-olive font-medium hover:text-charcoal transition-colors"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  Message Ligpit
                </a>
              </p>
            </div>

            <div className="hidden lg:block">
              <HeroIllustration />
            </div>

            <div className="lg:hidden w-full max-w-[230px] mx-auto opacity-80">
              <HeroIllustration />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {trustHighlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-white/70 border border-olive/15 px-4 py-3 text-sm text-charcoal/70"
              >
                <Icon
                  name="check"
                  className="h-4 w-4 text-olive flex-shrink-0"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SERVICES
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              Cleaning support that fits the space
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              How Ligpit can help
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/70">
              Start with the service that best matches where your space is now.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {primaryServices.map((service) => (
              <HomeServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-olive/15 bg-cream/50 px-5 sm:px-6 py-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl text-charcoal">
                  Light Organizing
                </h3>

                <p className="mt-1 text-sm text-charcoal/70 max-w-3xl">
                  Sorting, grouping, folding, and simple everyday systems —
                  available on its own or alongside cleaning.
                </p>
              </div>

              <Link
                to="/services/light-organizing"
                className="text-sm font-medium text-olive hover:text-charcoal flex-shrink-0"
              >
                Explore Light Organizing →
              </Link>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/services"
              className="text-sm font-medium text-olive hover:text-charcoal"
            >
              View all services and add-ons →
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================
          HOW IT WORKS
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              From inquiry to clean
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Simple from the start
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/70">
              Scope, priorities, timing, and the estimate are clear before
              anything is confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {processSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl bg-white border border-olive/15 p-6"
              >
                <p className="text-xs tracking-[0.18em] text-gold font-semibold">
                  {step.number}
                </p>

                <h3 className="font-serif text-xl text-charcoal mt-4">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/how-it-works"
              className="text-sm font-medium text-olive hover:text-charcoal"
            >
              See how Ligpit works →
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================
          TRUST
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              How Ligpit works with you
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Built on trust
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/70">
              Respect, clear boundaries, and honest communication are part of
              the service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {trustPrinciples.map((principle) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-olive/15 bg-cream/40 p-6"
              >
                <div className="h-9 w-9 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                  <Icon
                    name="check"
                    className="h-4 w-4 text-olive"
                  />
                </div>

                <h3 className="font-serif text-xl text-charcoal">
                  {principle.title}
                </h3>

                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          CLIENT FEEDBACK
          =================================================================== */}
      <section
        id="feedback"
        className="bg-cream scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              Client experiences
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What clients appreciate
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/70 leading-relaxed">
              A selection of feedback from completed Ligpit sessions, shared
              only with client permission.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="bg-white rounded-2xl border border-olive/15 p-6 flex flex-col"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-3xl leading-none text-gold/60 mb-2"
                >
                  “
                </span>

                <blockquote className="text-sm text-charcoal/80 leading-relaxed italic flex-1">
                  {testimonial.quote}
                </blockquote>

                <div className="mt-5 pt-4 border-t border-olive/10">
                  <p className="text-sm font-medium text-charcoal">
                    {testimonial.name}
                  </p>

                  <p className="mt-1 text-xs text-charcoal/50">
                    {testimonial.context}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-charcoal/45 text-center mt-6 max-w-2xl mx-auto leading-relaxed">
            Only feedback approved for public sharing is shown here. Other
            client feedback remains private.
          </p>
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
            Ready for a calmer, more manageable space?
          </h2>

          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            Tell Ligpit what your space needs. Your request is reviewed before
            availability, scope, and the estimate are confirmed.
          </p>

          <div className="mt-7">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-cream text-charcoal px-8 py-3 text-sm font-medium hover:bg-gold transition-colors"
            >
              Request Availability
              <span className="ml-2" aria-hidden="true">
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
              <Icon name="whatsapp" className="h-4 w-4" />
              Message Ligpit
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}