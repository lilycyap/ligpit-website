// src/pages/HowItWorks.jsx

import { Link } from "react-router-dom";
import Icon from "../components/Icon";

const WHATSAPP_URL = "https://wa.me/4915158845018";

const steps = [
  {
    number: "01",
    title: "Tell Ligpit about your space",
    description:
      "Share a few details about your space, what you need help with, and your preferred timing.",
  },
  {
    number: "02",
    title: "Your request is reviewed",
    description:
      "Ligpit reviews the scope, priorities, timing, and anything that needs clarification before confirming an estimate.",
  },
  {
    number: "03",
    title: "Confirm your session",
    description:
      "Once the scope, estimate, and timing are clear, your cleaning or organizing session is confirmed.",
  },
  {
    number: "04",
    title: "Session day & payment",
    description:
      "Agreed priorities are handled first. Payment is made after the session by cash or bank transfer.",
  },
];

const clarityPoints = [
  "Estimate confirmed before booking",
  "Priorities agreed in advance",
  "Questions clarified personally",
];

export default function HowItWorks() {
  return (
    <div>
      {/* ===================================================================
          INTRO
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            From inquiry to clean
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            How It Works
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base text-charcoal/70 leading-relaxed">
            A simple process with clear expectations before your session is
            confirmed.
          </p>
        </div>
      </section>

      {/* ===================================================================
          PROCESS
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-2">
              Four simple steps
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Know what happens next
            </h2>

            <p className="mt-2 text-sm sm:text-base text-charcoal/65">
              Each inquiry is reviewed before anything is booked.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {steps.map((step) => (
              <li
                key={step.number}
                className="bg-cream/45 rounded-2xl border border-olive/15 p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-olive text-cream flex items-center justify-center flex-shrink-0 text-sm font-medium">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-charcoal">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Quick reassurance */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {clarityPoints.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 rounded-xl border border-olive/15 bg-white px-4 py-3 text-sm text-charcoal/65"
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
          IMPORTANT NOTE
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="rounded-2xl bg-white border border-olive/15 p-6 sm:p-7 text-center">
            <p className="text-sm uppercase tracking-[0.18em] text-gold font-medium mb-2">
              Personal review
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
              Your inquiry is a request, not an instant booking.
            </h2>

            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-charcoal/70 leading-relaxed">
              Availability, scope, priorities, and the estimate are reviewed
              first. Your session is confirmed only after the details are clear
              to both sides.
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
            Ready when you are
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Tell Ligpit about your space.
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            Start with a few details. Your request will be reviewed before
            anything is confirmed.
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