// src/pages/Pricing.jsx

import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { pricingInfo } from "../data/services";

const WHATSAPP_URL = "https://wa.me/4915158845018";

const estimateFactors = [
  {
    number: "01",
    title: "Location & travel",
    text:
      "Ligpit serves homes and workspaces in Berlin. Your postal code, travel time, route practicality, and location are reviewed before availability and the estimate are confirmed.",
  },
  {
    number: "02",
    title: "Access",
    text:
      "Floor level, elevator availability, stairs, building access, keys, entry arrangements, and other practical access conditions are considered.",
  },
  {
    number: "03",
    title: "Space & condition",
    text:
      "The approximate size, layout, number of rooms, bathrooms, kitchens, and current cleaning condition help determine the time realistically needed.",
  },
  {
    number: "04",
    title: "Scope & extras",
    text:
      "Agreed priorities, catch-up work, add-ons, and any organizing support affect what needs to be completed within the planned session.",
  },
  {
    number: "05",
    title: "Frequency & timing",
    text:
      "One-time, First Reset, or recurring requests may require different planning. Preferred days, cleaning times, and scheduling flexibility are also considered.",
  },
  {
    number: "06",
    title: "Supplies & special requirements",
    text:
      "Available cleaning products and equipment, office rules, insurance or security requirements, and other site-specific needs may affect the scope.",
  },
];

const estimatePromises = [
  "Estimate confirmed before booking",
  "Priorities agreed before the session",
  "Changes discussed before proceeding",
];

const invoicePoints = [
  {
    title: "Invoice available",
    text:
      "Ligpit can issue an invoice for completed cleaning and organizing services.",
  },
  {
    title: "Possible tax benefit",
    text:
      "Qualifying household-related services may be eligible for a tax reduction under §35a EStG.",
  },
  {
    title: "Cashless payment required",
    text:
      "If you plan to claim the tax benefit, payment must be made by bank transfer or another qualifying cashless method rather than cash.",
  },
];

function PricingCard({ badge, title, text }) {
  return (
    <article className="h-full rounded-2xl bg-white border border-olive/15 p-6 flex flex-col">
      <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium">
        {badge}
      </p>

      <h2 className="mt-3 font-serif text-xl sm:text-2xl text-charcoal">
        {title}
      </h2>

      <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">
        {text}
      </p>
    </article>
  );
}

function EstimateFactor({ factor }) {
  return (
    <article className="h-full bg-white rounded-2xl border border-olive/15 p-5 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-9 w-9 rounded-full bg-olive text-cream flex items-center justify-center flex-shrink-0 text-xs font-medium">
          {factor.number}
        </div>

        <h3 className="font-serif text-lg sm:text-xl text-charcoal">
          {factor.title}
        </h3>
      </div>

      <p className="text-sm text-charcoal/65 leading-relaxed">
        {factor.text}
      </p>
    </article>
  );
}

export default function Pricing() {
  return (
    <div>
      {/* ===================================================================
          INTRO
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            Pricing &amp; estimates
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Clear before you book
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base text-charcoal/70 leading-relaxed">
            Every space and request is different. Ligpit reviews what you need,
            the practical conditions of the space, and the time realistically
            required before confirming an estimate.
          </p>
        </div>
      </section>

      {/* ===================================================================
          PRICING TYPES
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              How pricing works
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              The estimate depends on the service
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/65">
              You will know the estimate before confirming the booking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <PricingCard
              badge={pricingInfo.homeClean.badge}
              title={pricingInfo.homeClean.label}
              text={pricingInfo.homeClean.text}
            />

            <PricingCard
              badge={pricingInfo.officeClean.badge}
              title={pricingInfo.officeClean.label}
              text={pricingInfo.officeClean.text}
            />

            <PricingCard
              badge={pricingInfo.addOns.badge}
              title={pricingInfo.addOns.label}
              text={pricingInfo.addOns.text}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================
          WHAT AFFECTS THE ESTIMATE
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              What Ligpit reviews
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              What affects your estimate?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-charcoal/65 leading-relaxed">
              The estimate is based on the actual request — not only the number
              of square metres. These practical factors help determine the
              scope and time realistically needed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {estimateFactors.map((factor) => (
              <EstimateFactor
                key={factor.number}
                factor={factor}
              />
            ))}
          </div>

          {/* Important clarification */}
          <div className="mt-7 max-w-4xl mx-auto rounded-2xl border border-olive/15 bg-white px-5 sm:px-7 py-5 text-center">
            <p className="text-sm text-charcoal/65 leading-relaxed">
              <strong className="font-medium text-charcoal">
                Not every factor automatically increases the price.
              </strong>{" "}
              These details help Ligpit understand whether the request is
              practical, what should be included, and how much time should be
              allowed before confirming the estimate.
            </p>
          </div>

          {/* Customer reassurance */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {estimatePromises.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 rounded-xl bg-white border border-olive/15 px-4 py-3 text-sm text-charcoal/65"
              >
                <Icon
                  name="check"
                  className="h-4 w-4 text-olive flex-shrink-0"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Small travel clarification */}
          <p className="mt-6 max-w-3xl mx-auto text-center text-xs sm:text-sm text-charcoal/50 leading-relaxed">
            Sharing your postal code or area during the inquiry helps Ligpit
            review travel practicality early and reduces unnecessary
            back-and-forth before an estimate is prepared.
          </p>
        </div>
      </section>

      {/* ===================================================================
          INVOICE & POSSIBLE TAX BENEFIT
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              For private households
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Invoices &amp; possible tax benefit
            </h2>

            <p className="mt-3 text-sm sm:text-base text-charcoal/65 leading-relaxed">
              Cleaning services in a private household may qualify as
              household-related services under §35a EStG. Ligpit can provide
              an invoice for your service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {invoicePoints.map((item) => (
              <article
                key={item.title}
                className="h-full rounded-2xl bg-cream/50 border border-olive/15 p-5 sm:p-6"
              >
                <div className="h-9 w-9 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                  <Icon
                    name="check"
                    className="h-4 w-4 text-olive"
                  />
                </div>

                <h3 className="font-serif text-lg sm:text-xl text-charcoal">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-charcoal/65 leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          {/* Tax detail */}
          <div className="mt-7 max-w-4xl mx-auto rounded-2xl bg-cream border border-olive/15 p-6 sm:p-7">
            <p className="font-serif text-xl sm:text-2xl text-charcoal text-center">
              Up to 20% of eligible costs may qualify.
            </p>

            <p className="mt-3 max-w-3xl mx-auto text-sm text-charcoal/65 leading-relaxed text-center">
              Under §35a EStG, qualifying household-related services may be
              eligible for a tax reduction of 20% of eligible costs, subject
              to the statutory annual limit of €4,000 and your individual tax
              situation.
            </p>

            <p className="mt-3 max-w-3xl mx-auto text-xs sm:text-sm text-charcoal/50 leading-relaxed text-center">
              An invoice and cashless payment are required for the tax benefit.
              Eligibility depends on your individual circumstances. Ligpit
              cannot provide tax advice; please check with your tax adviser or
              Finanzamt if you are unsure.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          FINAL CTA
          =================================================================== */}
      <section className="bg-olive">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-cream/70 font-medium mb-2">
            Ready for an estimate?
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Tell Ligpit about your space.
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            Share your area, space, priorities, and preferred timing. Your
            request will be reviewed before availability, scope, and the
            estimate are confirmed.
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