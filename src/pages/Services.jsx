// src/pages/Services.jsx

import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { coreServices, addOnServices } from "../data/services";

const WHATSAPP_URL = "https://wa.me/4915158845018";

function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 rounded-2xl"
      aria-label={`View ${service.name} details`}
    >
      <article className="h-full bg-white rounded-2xl border border-olive/15 p-5 flex flex-col transition-all duration-200 group-hover:border-olive/40 group-hover:-translate-y-1 group-hover:shadow-sm">
        <div className="h-10 w-10 rounded-full bg-olive/10 flex items-center justify-center text-olive mb-4">
          <Icon
            name={service.icon}
            className="h-5 w-5"
          />
        </div>

        <h2 className="font-serif text-xl text-charcoal leading-tight">
          {service.name}
        </h2>

        <p className="mt-1 text-xs text-gold font-medium leading-snug">
          {service.tagline}
        </p>

        <p className="mt-4 text-sm text-charcoal/70 leading-relaxed flex-1">
          {service.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-olive/10">
          <span className="inline-flex items-center text-sm font-medium text-olive group-hover:text-charcoal transition-colors">
            View service details
            <span
              className="ml-1.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}

function AddOnItem({ addon }) {
  return (
    <details className="group bg-white rounded-2xl border border-olive/15 overflow-hidden">
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 text-charcoal hover:bg-white/70">
        <span className="font-medium">
          {addon.name}
        </span>

        <span
          className="text-olive text-lg leading-none transition-transform duration-200 group-open:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </summary>

      <div className="px-5 pb-5">
        <p className="text-sm text-charcoal/65 leading-relaxed border-t border-olive/10 pt-4">
          {addon.description}
        </p>
      </div>
    </details>
  );
}

export default function Services() {
  return (
    <div>
      {/* INTRO */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            What Ligpit offers
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Services
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base text-charcoal/70 leading-relaxed">
            Cleaning and light organizing support shaped around your space,
            priorities, and what you need help with now.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              Choose a starting point
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              How can Ligpit help?
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/65">
              Select a service to see what is included and whether it fits
              your space.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {coreServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-charcoal/60 leading-relaxed">
              Not sure between{" "}
              <Link
                to="/services/home-clean"
                className="text-olive font-medium hover:text-charcoal transition-colors"
              >
                Home Clean
              </Link>{" "}
              and{" "}
              <Link
                to="/services/first-reset-clean"
                className="text-olive font-medium hover:text-charcoal transition-colors"
              >
                First Reset Clean
              </Link>
              ? First Reset is usually the better starting point for first
              visits, catch-up cleaning, or spaces needing extra attention.
            </p>
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              Extra help when needed
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Optional add-ons
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/65 leading-relaxed">
              Need something extra? Tap an add-on to see what it includes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addOnServices.map((addon) => (
              <AddOnItem
                key={addon.id}
                addon={addon}
              />
            ))}
          </div>

          <p className="mt-6 max-w-3xl mx-auto text-center text-xs text-charcoal/50 leading-relaxed">
            Add-ons are reviewed with your main service request and are not
            included automatically. Availability depends on scope, access,
            safety, and the time needed.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-olive">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-cream/70 font-medium mb-2">
            Not sure which service fits?
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Tell Ligpit about your space.
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            You do not need to choose perfectly. Share what you need help with
            and your request will be reviewed before anything is confirmed.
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