// src/pages/Contact.jsx
//
// LIGPIT GUIDED INQUIRY
// ---------------------
// Multi-step inquiry form designed to reduce form fatigue while still
// collecting enough information for Lily to review and respond efficiently.
//
// NETLIFY FORMS:
// Keep /public/forms.html synchronized with the field names submitted here.

import { useRef, useState } from "react";
import Icon from "../components/Icon";

const FORM_NAME = "ligpit-inquiry";
const TOTAL_STEPS = 7;

const serviceOptions = [
  {
    value: "Ligpit Home Clean",
    title: "Home Cleaning",
    description: "Regular cleaning for a home that is already reasonably maintained.",
    icon: "🏠",
  },
  {
    value: "Ligpit First Reset Clean",
    title: "First Reset / Catch-up Clean",
    description: "For a first visit, deeper catch-up, or a space needing more attention.",
    icon: "✨",
  },
  {
    value: "Ligpit Cleaning + Light Organizing",
    title: "Cleaning + Light Organizing",
    description: "Cleaning together with light resetting and everyday organizing.",
    icon: "🧺",
  },
  {
    value: "Ligpit Office / Workspace Clean",
    title: "Office / Workspace",
    description: "Cleaning support for offices, studios, treatment rooms, or workspaces.",
    icon: "🏢",
  },
  {
    value: "Not sure yet",
    title: "I'm not sure",
    description: "Tell me about the space and I’ll suggest a suitable starting point.",
    icon: "🤔",
  },
];

const sizeOptions = [
  "Under 40 m²",
  "40–60 m²",
  "61–80 m²",
  "81–100 m²",
  "101–150 m²",
  "More than 150 m²",
  "Not sure",
];

const priorityOptions = [
  "General cleaning",
  "Deep cleaning / catch-up cleaning",
  "Bathroom / limescale",
  "Kitchen / grease",
  "Vacuuming and mopping",
  "Dusting and surfaces",
  "Light organizing / resetting",
  "Whole-home reset",
  "Preparing for guests",
  "Move-in / move-out reset",
  "Recurring maintenance",
  "Something else",
];

const frequencyOptions = [
  "One-time",
  "First visit / reset",
  "Weekly",
  "Every two weeks",
  "Monthly",
  "Not sure yet",
];

const homePracticalOptions = [
  "Pets in the home",
  "No elevator / walk-up",
  "Special access considerations",
  "Baby or young children at home",
  "Cleaning supplies are not available",
  "I can share space photos privately if needed",
];

const officePracticalOptions = [
  "Cleaning outside office hours preferred",
  "Cleaning during office hours is possible",
  "Special building access",
  "Security / reception access required",
  "Cleaning supplies are not available",
  "I can share space photos privately if needed",
];

const sourceOptions = [
  "Facebook",
  "Instagram",
  "Google Search",
  "WhatsApp",
  "Referral",
  "Returning client",
  "Other",
];

const initialForm = {
  service: "",
  unsureSpaceType: "",
  area: "",
  sizeRange: "",
  mainPriorities: [],
  priorityOther: "",
  frequency: "",
  schedulePreference: "Preferred date",
  preferredCleaningDate: "",
  preferredCleaningTime: "",
  cleaningTimingNotes: "",
  practicalConsiderations: [],
  practicalNotes: "",
  companyName: "",
  officeTiming: "",
  name: "",
  email: "",
  phone: "",
  preferredContactMethod: "WhatsApp",
  leadSource: "",
  referredBy: "",
  invoiceRequired: "No",
  message: "",
  contactConsent: false,
};

function ChoiceCard({
  selected,
  onClick,
  title,
  description,
  icon,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-2xl border px-4 py-4 transition-all ${
        selected
          ? "border-olive bg-olive/10 ring-2 ring-olive/15"
          : "border-olive/15 bg-white hover:border-olive/40 hover:bg-cream/40"
      }`}
    >
      <div className="flex items-start gap-3">
        {icon && (
          <span className="text-xl leading-none mt-0.5" aria-hidden="true">
            {icon}
          </span>
        )}

        <div>
          <p className="font-medium text-charcoal">{title}</p>

          {description && (
            <p className="mt-1 text-xs sm:text-sm text-charcoal/60 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

export default function Contact() {
  const wizardRef = useRef(null);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isOffice =
    form.service === "Ligpit Office / Workspace Clean" ||
    (form.service === "Not sure yet" &&
      form.unsureSpaceType === "Office / workspace");

  const progress = (step / TOTAL_STEPS) * 100;

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrorMessage("");
  }

  function toggleArrayField(field, value, max = null) {
    setForm((current) => {
      const currentValues = current[field];

      if (currentValues.includes(value)) {
        return {
          ...current,
          [field]: currentValues.filter((item) => item !== value),
        };
      }

      if (max && currentValues.length >= max) {
        return current;
      }

      return {
        ...current,
        [field]: [...currentValues, value],
      };
    });

    setErrorMessage("");
  }

  function scrollToWizard() {
    window.setTimeout(() => {
      wizardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }

  function validateStep(currentStep) {
    if (currentStep === 1) {
      if (!form.service) {
        return "Please choose the option that best describes what you need.";
      }

      if (form.service === "Not sure yet" && !form.unsureSpaceType) {
        return "Please tell me whether this is for a home or workspace.";
      }
    }

    if (currentStep === 2 && !form.area.trim()) {
      return "Please enter the Berlin postcode or neighbourhood.";
    }

    if (currentStep === 3 && !form.sizeRange) {
      return "Please select the approximate size of the space.";
    }

    if (currentStep === 4 && form.mainPriorities.length === 0) {
      return "Please choose at least one main priority.";
    }

    if (currentStep === 5) {
      if (!form.frequency) {
        return "Please select how often you are looking for support.";
      }

      if (
        form.schedulePreference === "Preferred date" &&
        !form.preferredCleaningDate
      ) {
        return "Please select your preferred cleaning date or choose flexible timing.";
      }
    }

    if (currentStep === 7) {
      if (!form.name.trim()) {
        return "Please enter your name.";
      }

      if (
        form.preferredContactMethod === "WhatsApp" &&
        !form.phone.trim()
      ) {
        return "Please enter your WhatsApp number.";
      }

      if (
        form.preferredContactMethod === "Email" &&
        !form.email.trim()
      ) {
        return "Please enter your email address.";
      }

      if (
        form.preferredContactMethod === "Either is fine" &&
        !form.email.trim() &&
        !form.phone.trim()
      ) {
        return "Please provide either an email address or WhatsApp number.";
      }

      if (!form.contactConsent) {
        return "Please confirm that Ligpit may contact you about this inquiry.";
      }
    }

    return "";
  }

  function nextStep() {
    const validationError = validateStep(step);

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    if (step < TOTAL_STEPS) {
      setStep((current) => current + 1);
      setErrorMessage("");
      scrollToWizard();
    }
  }

  function previousStep() {
    if (step > 1) {
      setStep((current) => current - 1);
      setErrorMessage("");
      scrollToWizard();
    }
  }

  function encode(data) {
    return Object.keys(data)
      .map(
        (key) =>
          encodeURIComponent(key) +
          "=" +
          encodeURIComponent(data[key] ?? "")
      )
      .join("&");
  }

  function getSuggestedService() {
    if (form.service && form.service !== "Not sure yet") {
      return form.service;
    }

    if (isOffice) {
      return "Ligpit Office / Workspace Clean";
    }

    if (
      form.mainPriorities.includes("Deep cleaning / catch-up cleaning") ||
      form.mainPriorities.includes("Whole-home reset") ||
      form.mainPriorities.includes("Move-in / move-out reset")
    ) {
      return "Ligpit First Reset Clean";
    }

    if (form.mainPriorities.includes("Light organizing / resetting")) {
      return "Ligpit Cleaning + Light Organizing";
    }

    return "Ligpit Home Clean";
  }

  function getSpaceType() {
    if (isOffice) return "Office / workspace";
    return "Home";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (step < TOTAL_STEPS) {
      nextStep();
      return;
    }

    const validationError = validateStep(step);

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    const data = {
      "form-name": FORM_NAME,
      name: form.name,
      email: form.email,
      phone: form.phone,
      preferredContactMethod: form.preferredContactMethod,

      service: form.service,
      suggestedService: getSuggestedService(),
      spaceType: getSpaceType(),

      area: form.area,
      sizeRange: form.sizeRange,

      mainPriorities: form.mainPriorities.join(", "),
      priorityOther: form.priorityOther,

      frequency: form.frequency,
      schedulePreference: form.schedulePreference,
      preferredCleaningDate:
        form.schedulePreference === "Preferred date"
          ? form.preferredCleaningDate
          : "",
      preferredCleaningTime: form.preferredCleaningTime,
      cleaningTimingNotes: form.cleaningTimingNotes,

      practicalConsiderations:
        form.practicalConsiderations.join(", "),
      practicalNotes: form.practicalNotes,

      companyName: isOffice ? form.companyName : "",
      officeTiming: isOffice ? form.officeTiming : "",

      invoiceRequired: form.invoiceRequired,

      leadSource: form.leadSource,
      referredBy:
        form.leadSource === "Referral" ? form.referredBy : "",

      message: form.message,
      contactConsent: form.contactConsent ? "Yes" : "No",
    };

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: encode(data),
      });

      if (!response.ok) {
        throw new Error(
          `Netlify form submission failed: ${response.status}`
        );
      }

      if (
        typeof window !== "undefined" &&
        typeof window.fbq === "function"
      ) {
        window.fbq("track", "Lead");
      }

      setSubmitted(true);
      scrollToWizard();
    } catch (error) {
      console.error(error);

      setErrorMessage(
        "Something went wrong sending your inquiry. Please try again or contact Ligpit through WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const suggestedService = getSuggestedService();

  return (
    <div className="bg-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            Request availability
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Tell me what your space needs
          </h1>

          <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed">
            A few quick questions help me understand the space before
            getting back to you. You&apos;ll only see what is relevant
            to your inquiry.
          </p>

          <p className="mt-2 text-xs text-charcoal/50">
            No instant booking — every request is personally reviewed
            before the scope, availability, and estimate are confirmed.
          </p>
        </div>

        <div
          ref={wizardRef}
          className="scroll-mt-6 bg-white rounded-3xl border border-olive/15 shadow-sm overflow-hidden"
        >
          {!submitted ? (
            <form
              name={FORM_NAME}
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input
                type="hidden"
                name="form-name"
                value={FORM_NAME}
              />

              <p className="hidden">
                <label>
                  Don&apos;t fill this out if you&apos;re human:
                  <input name="bot-field" />
                </label>
              </p>

              {/* Progress */}
              <div className="border-b border-olive/10 px-5 sm:px-8 pt-5 pb-4">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <p className="text-xs uppercase tracking-wide text-charcoal/50">
                    Step {step} of {TOTAL_STEPS}
                  </p>

                  <p className="text-xs text-charcoal/50">
                    About 2 minutes
                  </p>
                </div>

                <div className="h-1.5 rounded-full bg-olive/10 overflow-hidden">
                  <div
                    className="h-full bg-olive transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="p-5 sm:p-8 lg:p-10">
                {errorMessage && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                {/* STEP 1 */}
                {step === 1 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      First things first
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      What can Ligpit help you with?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Choose the closest match. It does not need to be
                      perfect — I&apos;ll review the final scope with you.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {serviceOptions.map((option) => (
                        <ChoiceCard
                          key={option.value}
                          selected={form.service === option.value}
                          onClick={() =>
                            updateField("service", option.value)
                          }
                          title={option.title}
                          description={option.description}
                          icon={option.icon}
                        />
                      ))}
                    </div>

                    {form.service === "Not sure yet" && (
                      <div className="mt-6 rounded-2xl border border-olive/15 bg-cream/40 p-5">
                        <p className="text-sm font-medium text-charcoal">
                          Is the space mainly a home or workspace?
                        </p>

                        <div className="grid grid-cols-2 gap-3 mt-3">
                          {["Home", "Office / workspace"].map(
                            (option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  updateField(
                                    "unsureSpaceType",
                                    option
                                  )
                                }
                                className={`rounded-xl border px-4 py-3 text-sm transition ${
                                  form.unsureSpaceType === option
                                    ? "border-olive bg-olive/10 text-charcoal"
                                    : "border-olive/15 text-charcoal/70 hover:border-olive/40"
                                }`}
                              >
                                {option}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <section className="max-w-xl">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Location
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Where is the space?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      A postcode or neighbourhood is enough for the
                      initial inquiry. Please don&apos;t enter a full
                      private address yet.
                    </p>

                    <label
                      htmlFor="area"
                      className="block text-sm font-medium text-charcoal mt-7 mb-2"
                    >
                      Berlin postcode or neighbourhood
                    </label>

                    <input
                      id="area"
                      type="text"
                      value={form.area}
                      onChange={(event) =>
                        updateField("area", event.target.value)
                      }
                      placeholder="e.g. 12043 Neukölln"
                      autoComplete="postal-code"
                      className="w-full rounded-xl border border-olive/25 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-olive/30"
                    />

                    <p className="mt-3 text-xs text-charcoal/50 leading-relaxed">
                      Ligpit currently serves Berlin. Travel or unusual
                      access requirements, if applicable, are reviewed
                      before the booking is confirmed.
                    </p>
                  </section>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Space
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Approximately how large is the space?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      A rough estimate is completely fine.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {sizeOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            updateField("sizeRange", option)
                          }
                          className={`rounded-xl border px-4 py-4 text-left text-sm transition ${
                            form.sizeRange === option
                              ? "border-olive bg-olive/10 ring-2 ring-olive/10 text-charcoal"
                              : "border-olive/15 text-charcoal/75 hover:border-olive/40"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Priorities
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      What would make the biggest difference?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Choose up to 3 priorities.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {priorityOptions.map((option) => {
                        const selected =
                          form.mainPriorities.includes(option);

                        const reachedLimit =
                          form.mainPriorities.length >= 3 &&
                          !selected;

                        return (
                          <button
                            key={option}
                            type="button"
                            disabled={reachedLimit}
                            onClick={() =>
                              toggleArrayField(
                                "mainPriorities",
                                option,
                                3
                              )
                            }
                            className={`rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                              selected
                                ? "border-olive bg-olive/10 text-charcoal"
                                : reachedLimit
                                ? "border-olive/10 text-charcoal/30 cursor-not-allowed"
                                : "border-olive/15 text-charcoal/75 hover:border-olive/40"
                            }`}
                          >
                            <span className="flex items-center justify-between gap-3">
                              <span>{option}</span>

                              {selected && (
                                <span
                                  className="text-olive"
                                  aria-hidden="true"
                                >
                                  ✓
                                </span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {form.mainPriorities.includes(
                      "Something else"
                    ) && (
                      <div className="mt-5">
                        <label
                          htmlFor="priorityOther"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          Tell me briefly what matters most
                        </label>

                        <textarea
                          id="priorityOther"
                          rows={3}
                          value={form.priorityOther}
                          onChange={(event) =>
                            updateField(
                              "priorityOther",
                              event.target.value
                            )
                          }
                          placeholder="e.g. hallway, storage area, specific room..."
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    <p className="mt-4 text-xs text-charcoal/50">
                      {form.mainPriorities.length}/3 selected
                    </p>
                  </section>
                )}

                {/* STEP 5 */}
                {step === 5 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Timing
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      When would you like support?
                    </h2>

                    <div className="mt-6">
                      <label
                        htmlFor="frequency"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        How often are you looking for cleaning?
                      </label>

                      <select
                        id="frequency"
                        value={form.frequency}
                        onChange={(event) =>
                          updateField(
                            "frequency",
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      >
                        <option value="">Choose one</option>

                        {frequencyOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-6">
                      <p className="block text-sm font-medium text-charcoal mb-3">
                        Do you already have a preferred date?
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          "Preferred date",
                          "I'm flexible",
                        ].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              updateField(
                                "schedulePreference",
                                option
                              )
                            }
                            className={`rounded-xl border px-4 py-3 text-sm transition ${
                              form.schedulePreference === option
                                ? "border-olive bg-olive/10 text-charcoal"
                                : "border-olive/15 text-charcoal/70 hover:border-olive/40"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    {form.schedulePreference ===
                      "Preferred date" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                        <div>
                          <label
                            htmlFor="preferredCleaningDate"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Preferred date
                          </label>

                          <input
                            id="preferredCleaningDate"
                            type="date"
                            value={form.preferredCleaningDate}
                            onChange={(event) =>
                              updateField(
                                "preferredCleaningDate",
                                event.target.value
                              )
                            }
                            className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="preferredCleaningTime"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Preferred start time
                          </label>

                          <input
                            id="preferredCleaningTime"
                            type="time"
                            value={form.preferredCleaningTime}
                            onChange={(event) =>
                              updateField(
                                "preferredCleaningTime",
                                event.target.value
                              )
                            }
                            className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-5">
                      <label
                        htmlFor="cleaningTimingNotes"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Timing note{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <input
                        id="cleaningTimingNotes"
                        type="text"
                        value={form.cleaningTimingNotes}
                        onChange={(event) =>
                          updateField(
                            "cleaningTimingNotes",
                            event.target.value
                          )
                        }
                        placeholder="e.g. weekday mornings, after 18:00, next week"
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>
                  </section>
                )}

                {/* STEP 6 */}
                {step === 6 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Practical details
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Anything I should plan for?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Select anything that applies. You can also skip
                      this step if there is nothing unusual.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(isOffice
                        ? officePracticalOptions
                        : homePracticalOptions
                      ).map((option) => {
                        const selected =
                          form.practicalConsiderations.includes(
                            option
                          );

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              toggleArrayField(
                                "practicalConsiderations",
                                option
                              )
                            }
                            className={`rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                              selected
                                ? "border-olive bg-olive/10 text-charcoal"
                                : "border-olive/15 text-charcoal/75 hover:border-olive/40"
                            }`}
                          >
                            <span className="flex items-center justify-between gap-3">
                              <span>{option}</span>

                              {selected && (
                                <span className="text-olive">
                                  ✓
                                </span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isOffice && (
                      <div className="mt-6 rounded-2xl border border-olive/15 bg-cream/30 p-5">
                        <div>
                          <label
                            htmlFor="companyName"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Company or workspace name{" "}
                            <span className="font-normal text-charcoal/40">
                              optional
                            </span>
                          </label>

                          <input
                            id="companyName"
                            type="text"
                            value={form.companyName}
                            onChange={(event) =>
                              updateField(
                                "companyName",
                                event.target.value
                              )
                            }
                            className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                          />
                        </div>

                        <div className="mt-4">
                          <label
                            htmlFor="officeTiming"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Preferred office cleaning period
                          </label>

                          <select
                            id="officeTiming"
                            value={form.officeTiming}
                            onChange={(event) =>
                              updateField(
                                "officeTiming",
                                event.target.value
                              )
                            }
                            className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                          >
                            <option value="">
                              No preference yet
                            </option>
                            <option>
                              Before office hours
                            </option>
                            <option>
                              After office hours
                            </option>
                            <option>
                              During office hours
                            </option>
                            <option>
                              Flexible / to be discussed
                            </option>
                          </select>
                        </div>
                      </div>
                    )}

                    <div className="mt-5">
                      <label
                        htmlFor="practicalNotes"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Anything else about access or the space?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <textarea
                        id="practicalNotes"
                        rows={3}
                        value={form.practicalNotes}
                        onChange={(event) =>
                          updateField(
                            "practicalNotes",
                            event.target.value
                          )
                        }
                        placeholder="e.g. shoes off, call on arrival, quiet hours..."
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />

                      <p className="mt-2 text-xs text-charcoal/45">
                        Please don&apos;t enter door codes, key
                        locations, alarm information, or other sensitive
                        security details here.
                      </p>
                    </div>
                  </section>
                )}

                {/* STEP 7 */}
                {step === 7 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Almost done
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Where should I reply?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      I&apos;ll personally review your request before
                      confirming availability or pricing.
                    </p>

                    {/* Suggested service */}
                    <div className="mt-6 rounded-2xl border border-olive/20 bg-cream/50 p-5">
                      <p className="text-xs uppercase tracking-wide text-olive font-medium">
                        Suggested starting point
                      </p>

                      <p className="mt-1 font-serif text-xl text-charcoal">
                        {suggestedService}
                      </p>

                      <p className="mt-2 text-xs text-charcoal/55 leading-relaxed">
                        This is an initial guide based on your answers.
                        Final scope, timing, and estimate will be
                        confirmed after review.
                      </p>
                    </div>

                    {/* Inquiry summary */}
                    <div className="mt-5 rounded-2xl border border-olive/10 p-5">
                      <p className="text-sm font-medium text-charcoal mb-4">
                        Your inquiry
                      </p>

                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between gap-5">
                          <dt className="text-charcoal/50">
                            Space
                          </dt>
                          <dd className="text-charcoal text-right">
                            {getSpaceType()}
                          </dd>
                        </div>

                        <div className="flex justify-between gap-5">
                          <dt className="text-charcoal/50">
                            Area
                          </dt>
                          <dd className="text-charcoal text-right">
                            {form.area}
                          </dd>
                        </div>

                        <div className="flex justify-between gap-5">
                          <dt className="text-charcoal/50">
                            Size
                          </dt>
                          <dd className="text-charcoal text-right">
                            {form.sizeRange}
                          </dd>
                        </div>

                        <div className="flex justify-between gap-5">
                          <dt className="text-charcoal/50">
                            Frequency
                          </dt>
                          <dd className="text-charcoal text-right">
                            {form.frequency}
                          </dd>
                        </div>

                        <div className="pt-2 border-t border-olive/10">
                          <dt className="text-charcoal/50 mb-1">
                            Priorities
                          </dt>
                          <dd className="text-charcoal">
                            {form.mainPriorities.join(", ")}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Contact details */}
                    <div className="mt-7">
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Your name
                      </label>

                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>

                    <div className="mt-5">
                      <p className="block text-sm font-medium text-charcoal mb-3">
                        How would you prefer I reply?
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          "WhatsApp",
                          "Email",
                          "Either is fine",
                        ].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              updateField(
                                "preferredContactMethod",
                                option
                              )
                            }
                            className={`rounded-xl border px-4 py-3 text-sm transition ${
                              form.preferredContactMethod === option
                                ? "border-olive bg-olive/10 text-charcoal"
                                : "border-olive/15 text-charcoal/70 hover:border-olive/40"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    {(form.preferredContactMethod === "WhatsApp" ||
                      form.preferredContactMethod ===
                        "Either is fine") && (
                      <div className="mt-5">
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          WhatsApp number
                          {form.preferredContactMethod ===
                            "Either is fine" && (
                            <span className="font-normal text-charcoal/40">
                              {" "}
                              optional if email is provided
                            </span>
                          )}
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(event) =>
                            updateField(
                              "phone",
                              event.target.value
                            )
                          }
                          placeholder="+49..."
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    {(form.preferredContactMethod === "Email" ||
                      form.preferredContactMethod ===
                        "Either is fine") && (
                      <div className="mt-5">
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          Email address
                          {form.preferredContactMethod ===
                            "Either is fine" && (
                            <span className="font-normal text-charcoal/40">
                              {" "}
                              optional if WhatsApp is provided
                            </span>
                          )}
                        </label>

                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(event) =>
                            updateField(
                              "email",
                              event.target.value
                            )
                          }
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      <div>
                        <label
                          htmlFor="invoiceRequired"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          Will you need an invoice?
                        </label>

                        <select
                          id="invoiceRequired"
                          value={form.invoiceRequired}
                          onChange={(event) =>
                            updateField(
                              "invoiceRequired",
                              event.target.value
                            )
                          }
                          className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        >
                          <option>No</option>
                          <option>Yes</option>
                          <option>Not sure yet</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="leadSource"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          How did you find Ligpit?{" "}
                          <span className="font-normal text-charcoal/40">
                            optional
                          </span>
                        </label>

                        <select
                          id="leadSource"
                          value={form.leadSource}
                          onChange={(event) =>
                            updateField(
                              "leadSource",
                              event.target.value
                            )
                          }
                          className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        >
                          <option value="">
                            Choose one
                          </option>

                          {sourceOptions.map((option) => (
                            <option
                              key={option}
                              value={option}
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {form.leadSource === "Referral" && (
                      <div className="mt-4">
                        <label
                          htmlFor="referredBy"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          Who referred you?{" "}
                          <span className="font-normal text-charcoal/40">
                            optional
                          </span>
                        </label>

                        <input
                          id="referredBy"
                          type="text"
                          value={form.referredBy}
                          onChange={(event) =>
                            updateField(
                              "referredBy",
                              event.target.value
                            )
                          }
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    <div className="mt-5">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Anything else you&apos;d like me to know?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <textarea
                        id="message"
                        rows={3}
                        value={form.message}
                        onChange={(event) =>
                          updateField(
                            "message",
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>

                    <label className="flex items-start gap-3 mt-6 text-sm text-charcoal/75">
                      <input
                        type="checkbox"
                        checked={form.contactConsent}
                        onChange={(event) =>
                          updateField(
                            "contactConsent",
                            event.target.checked
                          )
                        }
                        className="mt-1 accent-olive"
                      />

                      <span>
                        I agree that Ligpit may contact me about
                        this inquiry.
                      </span>
                    </label>
                  </section>
                )}

                {/* Navigation */}
                <div className="mt-9 pt-6 border-t border-olive/10 flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={previousStep}
                      className="rounded-full border border-olive/25 px-5 py-2.5 text-sm font-medium text-charcoal/70 hover:border-olive hover:text-olive transition"
                    >
                      ← Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < TOTAL_STEPS ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="rounded-full bg-charcoal text-cream px-6 py-3 text-sm font-medium hover:bg-olive transition-colors"
                    >
                      Continue →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-full bg-charcoal text-cream px-6 py-3 text-sm font-medium hover:bg-olive transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting
                        ? "Sending..."
                        : "Request availability"}
                    </button>
                  )}
                </div>
              </div>
            </form>
          ) : (
            <div className="px-5 sm:px-8 lg:px-10 py-12 sm:py-16 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-olive/10 flex items-center justify-center text-olive text-xl mb-5">
                ✓
              </div>

              <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                Inquiry received
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Thank you, {form.name}
              </h2>

              <p className="mt-3 max-w-lg mx-auto text-sm sm:text-base text-charcoal/65 leading-relaxed">
                I&apos;ll review the space, priorities, timing, and
                practical details you shared and contact you through
                your preferred method.
              </p>

              <div className="mt-6 max-w-md mx-auto rounded-2xl border border-olive/15 bg-cream/40 p-5 text-left">
                <p className="text-xs uppercase tracking-wide text-charcoal/40">
                  Suggested starting point
                </p>

                <p className="font-serif text-lg text-charcoal mt-1">
                  {suggestedService}
                </p>

                <p className="mt-2 text-xs text-charcoal/55">
                  Final scope, availability, and estimate will be
                  confirmed personally.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Direct contact */}
        <div className="text-center mt-8">
          <p className="text-sm text-charcoal/55 mb-3">
            Prefer to message directly?
          </p>

          <a
            href="https://wa.me/4915158845018"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-olive text-olive px-6 py-2.5 text-sm font-medium hover:bg-olive hover:text-cream transition-colors"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            WhatsApp Ligpit
          </a>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-wide text-charcoal/40 mb-3">
              Or find Ligpit here
            </p>

            <div className="flex items-center justify-center gap-5">
              <a
                href="https://www.instagram.com/ligpit.berlin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ligpit on Instagram"
                className="text-charcoal/50 hover:text-olive transition-colors"
              >
                <Icon
                  name="instagram"
                  className="h-5 w-5"
                />
              </a>

              <a
                href="https://www.facebook.com/ligpit.berlin/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ligpit on Facebook"
                className="text-charcoal/50 hover:text-olive transition-colors"
              >
                <Icon
                  name="facebook"
                  className="h-5 w-5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}