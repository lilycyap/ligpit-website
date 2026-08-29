// src/pages/ServiceDetail.jsx

import { useParams, Link, Navigate } from "react-router-dom";
import Icon from "../components/Icon";
import { coreServices, addOnServices } from "../data/services";

const WHATSAPP_URL = "https://wa.me/4915158845018";

// ─────────────────────────────────────────────────────────────────────────────
// OFFICE ROUTINE SUPPORT
// ─────────────────────────────────────────────────────────────────────────────

const officeRoutineItems = [
  "Shared kitchen / pantry surfaces",
  "Dishwasher loading, unloading, and putting clean dishes back",
  "Light coffee machine care: used grounds, removable parts, and exterior",
  "Refilling toilet paper, hand towels, kitchen towels, and hand soap when supplies are provided",
];

const officeRoutineNote =
  "The exact routine depends on access, equipment, supplies, office rules, and what is realistic for the session. Technical maintenance, repairs, deep descaling, and purchasing supplies are not included unless separately agreed.";

// ─────────────────────────────────────────────────────────────────────────────
// RELEVANT ADD-ONS BY SERVICE
// IDs match src/data/services.js exactly.
// ─────────────────────────────────────────────────────────────────────────────

const addOnsByService = {
  "office-clean": [
    "windows",
    "cabinets",
    "extra-organizing",
    "fridge",
    "microwave",
  ],

  "light-organizing": [
    "cabinets",
    "laundry",
    "extra-organizing",
  ],
};

function getVisibleAddOns(serviceId) {
  const allowedAddOns = addOnsByService[serviceId];

  if (!allowedAddOns) {
    return addOnServices;
  }

  return addOnServices.filter((addon) =>
    allowedAddOns.includes(addon.id)
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE-SPECIFIC DETAIL SECTIONS
// Only useful decision-making information is shown.
// ─────────────────────────────────────────────────────────────────────────────

function getDetailSections(service) {
  const sections = [];

  // HOME / OFFICE
  if (service.includes?.length) {
    sections.push({
      title: "What's typically included",
      items: service.includes,
    });
  }

  // FIRST RESET
  if (service.goodFitFor?.length) {
    sections.push({
      title: "A good fit for",
      items: service.goodFitFor,
    });
  }

  // LIGHT ORGANIZING
  if (service.whatItIncludes?.length) {
    sections.push({
      title: "What this includes",
      items: service.whatItIncludes,
    });
  }

  // HOME CLEAN
  if (service.notIncluded?.length) {
    sections.push({
      title: "Not automatically included",
      items: service.notIncluded,
      negative: true,
    });
  }

  // LIGHT ORGANIZING
  if (service.whatItIsNot?.length) {
    sections.push({
      title: "What this is not",
      items: service.whatItIsNot,
      negative: true,
    });
  }

  // HOME CLEAN
  if (service.prioritiesNote) {
    sections.push({
      title: "How priorities are agreed",
      text: service.prioritiesNote,
    });
  }

  // FIRST RESET
  if (service.oneSessionNote) {
    sections.push({
      title: "What if one session isn't enough?",
      text: service.oneSessionNote,
    });
  }

  // OFFICE CLEAN
  if (service.id === "office-clean") {
    sections.push({
      title: "Office routine support",
      intro:
        "Routine support for shared areas can be included when agreed in the scope.",
      items: officeRoutineItems,
      note: officeRoutineNote,
    });
  }

  // OFFICE CLEAN
  if (service.considerations?.length) {
    sections.push({
      title: "What affects the quote",
      items: service.considerations,
    });
  }

  // LIGHT ORGANIZING
  if (service.combinationNote) {
    sections.push({
      title: "Combine with cleaning",
      text: service.combinationNote,
    });
  }

  return sections;
}

// ─────────────────────────────────────────────────────────────────────────────
// DETAIL ACCORDION
// First section opens automatically.
// All others remain closed until clicked.
// ─────────────────────────────────────────────────────────────────────────────

function DetailAccordion({
  section,
  defaultOpen = false,
}) {
  return (
    <details
      open={defaultOpen}
      className="group bg-white rounded-2xl border border-olive/15 overflow-hidden"
    >
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 sm:px-6 py-5">
        <span className="font-serif text-lg sm:text-xl text-charcoal">
          {section.title}
        </span>

        <span
          className="text-olive text-xl leading-none transition-transform duration-200 group-open:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </summary>

      <div className="px-5 sm:px-6 pb-6">
        <div className="border-t border-olive/10 pt-4">
          {section.intro && (
            <p className="text-sm text-charcoal/70 leading-relaxed mb-4">
              {section.intro}
            </p>
          )}

          {section.text && (
            <p className="text-sm text-charcoal/75 leading-relaxed">
              {section.text}
            </p>
          )}

          {section.items?.length > 0 && (
            <ul className="space-y-2.5">
              {section.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-charcoal/75"
                >
                  <span
                    className={`mt-0.5 flex-shrink-0 ${
                      section.negative
                        ? "text-charcoal/40"
                        : "text-olive"
                    }`}
                    aria-hidden="true"
                  >
                    {section.negative ? "–" : "✓"}
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {section.note && (
            <p className="text-xs text-charcoal/50 leading-relaxed mt-4">
              {section.note}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD-ON ACCORDION
// ─────────────────────────────────────────────────────────────────────────────

function AddOnItem({ addon }) {
  return (
    <details className="group bg-white rounded-2xl border border-olive/15 overflow-hidden">
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4">
        <span className="font-medium text-charcoal">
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
        <p className="border-t border-olive/10 pt-4 text-sm text-charcoal/65 leading-relaxed">
          {addon.description}
        </p>
      </div>
    </details>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function ServiceDetail() {
  const { serviceId } = useParams();

  const service = coreServices.find(
    (item) => item.id === serviceId
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const detailSections = getDetailSections(service);
  const visibleAddOns = getVisibleAddOns(service.id);

  return (
    <div>
      {/* ===================================================================
          SERVICE HEADER
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-10 sm:pb-12">
          {/* Back to services */}
          <div className="mb-6">
            <Link
              to="/services"
              className="text-sm font-medium text-olive hover:text-charcoal transition-colors"
            >
              ← All services
            </Link>
          </div>

          {/* Service switcher */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {coreServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className={`w-full text-center text-sm px-4 py-3 rounded-2xl border transition-colors ${
                  item.id === service.id
                    ? "bg-olive text-cream border-olive"
                    : "bg-white/70 border-olive/15 text-charcoal/70 hover:border-olive/40 hover:bg-white"
                }`}
              >
                {item.shortName}
              </Link>
            ))}
          </div>

          {/* Service introduction */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="h-12 w-12 rounded-full bg-olive/10 flex items-center justify-center text-olive mx-auto mb-5">
              <Icon
                name={service.icon}
                className="h-6 w-6"
              />
            </div>

            <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-2">
              {service.tagline}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              {service.name}
            </h1>

            <p className="mt-4 max-w-3xl mx-auto text-base text-charcoal/70 leading-relaxed">
              {service.fullDescription}
            </p>

            {/* Quick overview */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {service.bullets.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center gap-2 rounded-xl bg-white/70 border border-olive/15 px-4 py-3 text-sm text-charcoal/70"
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
        </div>
      </section>

      {/* ===================================================================
          SERVICE DETAILS
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              Service details
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What to know
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/60">
              Open the sections you want to read.
            </p>
          </div>

          <div className="space-y-3">
            {detailSections.map((section, index) => (
              <DetailAccordion
                key={section.title}
                section={section}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          OPTIONAL ADD-ONS
          =================================================================== */}
      {visibleAddOns.length > 0 && (
        <section className="bg-cream">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
                Extra help when needed
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Optional add-ons
              </h2>

              <p className="mt-2 text-sm sm:text-base text-charcoal/60">
                Tap an add-on to see what it includes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleAddOns.map((addon) => (
                <AddOnItem
                  key={addon.id}
                  addon={addon}
                />
              ))}
            </div>

            <p className="mt-6 max-w-3xl mx-auto text-center text-xs text-charcoal/50 leading-relaxed">
              Add-ons are reviewed with the main service request and are not
              included automatically. Availability depends on scope, access,
              safety, and the time needed.
            </p>
          </div>
        </section>
      )}

      {/* ===================================================================
          PRICING & ESTIMATE
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="rounded-2xl bg-cream border border-olive/15 p-5 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.16em] text-gold font-medium mb-2">
                  Pricing &amp; estimate
                </p>

                <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                  Know the estimate before booking.
                </h2>

                <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">
                  {service.pricingExplanation}
                </p>
              </div>

              <p className="text-xs text-charcoal/50 md:max-w-[190px] md:text-right leading-relaxed">
                {service.priceNote}
              </p>
            </div>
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
            Does this sound like the right fit?
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            Tell Ligpit about your space. Your request will be reviewed before
            availability, scope, and the estimate are confirmed.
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

          <div className="mt-5">
            <Link
              to="/services"
              className="text-sm text-cream/65 hover:text-gold transition-colors"
            >
              ← Back to all services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}