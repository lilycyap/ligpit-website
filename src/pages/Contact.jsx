// src/pages/Contact.jsx
//
// LIGPIT GUIDED INQUIRY
// ---------------------
// Short multi-step inquiry designed to reduce form fatigue while still
// collecting the information Ligpit needs to review availability,
// scope, condition, access, travel practicality, and the estimate.
//
// NETLIFY FORMS:
// Keep /public/forms.html synchronized with the field names submitted here.

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";

const FORM_NAME = "ligpit-inquiry";
const TOTAL_STEPS = 10;

const WHATSAPP_URL = "https://wa.me/4915158845018";

const serviceOptions = [
  {
    value: "Ligpit Home Clean",
    title: "Home Clean",
    description:
      "Regular or one-time cleaning for a home that is already reasonably manageable.",
    iconName: "home",
  },
  {
    value: "Ligpit First Reset Clean",
    title: "First Reset Clean",
    description:
      "For a first visit, catch-up cleaning, or a space that needs extra attention.",
    iconName: "sparkles",
  },
  {
    value: "Ligpit Office Clean",
    title: "Office Clean",
    description:
      "Cleaning support for small offices, studios, treatment rooms, and workspaces.",
    iconName: "briefcase",
  },
  {
    value: "Ligpit Light Organizing",
    title: "Light Organizing",
    description:
      "Sorting, grouping, folding, arranging, and creating simpler everyday systems.",
    iconName: "layout-grid",
  },
  {
    value: "Not sure yet",
    title: "I'm not sure",
    description:
      "Tell Ligpit about the space and your priorities, and a suitable starting point can be suggested.",
    iconName: "question",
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

const conditionOptions = [
  {
    value: "Generally maintained",
    title: "Generally maintained",
    description:
      "The space mostly needs regular upkeep and routine attention.",
  },
  {
    value: "Needs some catch-up",
    title: "Needs some catch-up",
    description:
      "Some areas need extra attention beyond routine maintenance.",
  },
  {
    value: "Needs a deeper reset",
    title: "Needs a deeper reset",
    description:
      "Several areas need more time, detailed cleaning, or catch-up work.",
  },
  {
    value: "Not sure",
    title: "Not sure",
    description:
      "That's completely fine. Ligpit can review the other details with you.",
  },
];

const homePriorityOptions = [
  "General cleaning",
  "Deep cleaning / catch-up cleaning",
  "Bathroom / limescale",
  "Kitchen / grease",
  "Floors / vacuuming and mopping",
  "Dusting and surfaces",
  "Light organizing / resetting",
  "Whole-home reset",
  "Preparing for guests",
  "Move-in / move-out reset",
  "Recurring maintenance",
  "Something else",
];

const officePriorityOptions = [
  "General office cleaning",
  "Desks and shared surfaces",
  "Kitchen / pantry",
  "Bathrooms",
  "Floors",
  "Trash / bins",
  "Catch-up cleaning",
  "Recurring maintenance",
  "Light organizing / resetting",
  "Something else",
];

const organizingPriorityOptions = [
  "Sorting and grouping",
  "Folding and arranging",
  "Everyday reset / tidying",
  "Wardrobe or storage area",
  "Light decluttering with guidance",
  "Creating simple systems",
  "Combine with cleaning",
  "Something else",
];

const homeFrequencyOptions = [
  "One-time",
  "Weekly",
  "Every two weeks",
  "Monthly",
  "Not sure yet",
];

const resetFrequencyOptions = [
  "One-time First Reset",
  "First Reset, then recurring maintenance",
  "Not sure yet",
];

const officeFrequencyOptions = [
  "One-time",
  "Weekly",
  "Every two weeks",
  "Monthly",
  "Not sure yet",
];

const organizingFrequencyOptions = [
  "One-time",
  "Recurring organizing support",
  "Not sure yet",
];

const homePracticalOptions = [
  "Pets in the home",
  "Baby or young children at home",
  "Special access considerations",
  "I can share space photos privately if needed",
];

const officePracticalOptions = [
  "Special building access",
  "Security / reception access required",
  "Quiet or sensitive work areas",
  "I can share space photos privately if needed",
];

const floorOptions = [
  "Ground floor",
  "1st floor",
  "2nd floor",
  "3rd floor",
  "4th floor",
  "5th floor or higher",
  "Not sure",
];

const elevatorOptions = [
  "Yes",
  "No",
  "Not sure",
  "Not applicable",
];

const propertyTypeOptions = [
  "Apartment",
  "House",
  "Other / not sure",
];

const suppliesOptions = [
  "Yes",
  "No",
  "Not sure",
];

const sourceOptions = [
  "Facebook — Ligpit page / post",
  "Facebook — group / recommendation",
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

  currentCondition: "",

  mainPriorities: [],
  priorityOther: "",

  frequency: "",

  schedulePreference: "",
  preferredCleaningDate: "",
  preferredCleaningTime: "",
  cleaningTimingNotes: "",

  practicalConsiderations: [],
  practicalNotes: "",

  propertyType: "",
  floorLevel: "",
  elevator: "",
  suppliesAvailable: "",

  companyName: "",
  officeTiming: "",

  name: "",
  email: "",
  phone: "",
  preferredContactMethod: "",

  invoiceRequired: "",
  leadSource: "",
  referredBy: "",
  message: "",

  contactConsent: false,
};

function ServiceIcon({ name }) {
  if (name === "question") {
    return (
      <span
        className="h-10 w-10 rounded-full bg-olive/10 text-olive flex items-center justify-center text-lg font-serif flex-shrink-0"
        aria-hidden="true"
      >
        ?
      </span>
    );
  }

  return (
    <span className="h-10 w-10 rounded-full bg-olive/10 text-olive flex items-center justify-center flex-shrink-0">
      <Icon name={name} className="h-5 w-5" />
    </span>
  );
}

function ChoiceCard({
  selected,
  onClick,
  title,
  description,
  iconName,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full h-full text-left rounded-2xl border px-4 py-4 transition-all ${
        selected
          ? "border-olive bg-olive/10 ring-2 ring-olive/15"
          : "border-olive/15 bg-white hover:border-olive/40 hover:bg-cream/40"
      }`}
    >
      <div className="flex items-start gap-3">
        {iconName && <ServiceIcon name={iconName} />}

        <div>
          <p className="font-medium text-charcoal">
            {title}
          </p>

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

function SimpleChoice({
  selected,
  onClick,
  children,
  disabled = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`rounded-xl border px-4 py-3.5 text-left text-sm transition ${
        selected
          ? "border-olive bg-olive/10 text-charcoal ring-1 ring-olive/10"
          : disabled
          ? "border-olive/10 text-charcoal/30 cursor-not-allowed"
          : "border-olive/15 bg-white text-charcoal/75 hover:border-olive/40"
      }`}
    >
      <span className="flex items-center justify-between gap-3">
        <span>{children}</span>

        {selected && (
          <Icon
            name="check"
            className="h-4 w-4 text-olive flex-shrink-0"
          />
        )}
      </span>
    </button>
  );
}

function SummaryRow({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-5 py-2.5 border-b border-olive/10 last:border-b-0">
      <dt className="text-charcoal/50">
        {label}
      </dt>

      <dd className="text-charcoal text-right max-w-[65%]">
        {children || "—"}
      </dd>
    </div>
  );
}

export default function Contact() {
  const wizardRef = useRef(null);
  const consentRef = useRef(null);

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);

  const [submitted, setSubmitted] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [consentError, setConsentError] =
    useState("");

  const isOffice =
    form.service === "Ligpit Office Clean" ||
    (form.service === "Not sure yet" &&
      form.unsureSpaceType ===
        "Office / workspace");

  const isLightOrganizing =
    form.service ===
    "Ligpit Light Organizing";

  const progress = Math.round(
    (step / TOTAL_STEPS) * 100
  );

  const priorities = isOffice
    ? officePriorityOptions
    : isLightOrganizing
    ? organizingPriorityOptions
    : homePriorityOptions;

  const practicalOptions = isOffice
    ? officePracticalOptions
    : homePracticalOptions;

  const suggestedService =
    getSuggestedService();

  const frequencyOptions =
    getFrequencyOptions(
      suggestedService
    );

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrorMessage("");

    if (
      field === "contactConsent" &&
      value
    ) {
      setConsentError("");
    }
  }

  function selectService(value) {
    setForm((current) => ({
      ...current,

      service: value,
      unsureSpaceType: "",

      currentCondition: "",

      mainPriorities: [],
      priorityOther: "",

      frequency: "",

      practicalConsiderations: [],
      practicalNotes: "",

      propertyType: "",
      floorLevel: "",
      elevator: "",
      suppliesAvailable: "",

      companyName: "",
      officeTiming: "",
    }));

    setErrorMessage("");
  }

  function selectUnsureSpaceType(value) {
    setForm((current) => ({
      ...current,

      unsureSpaceType: value,

      currentCondition: "",

      mainPriorities: [],
      priorityOther: "",

      frequency: "",

      practicalConsiderations: [],
      practicalNotes: "",

      propertyType: "",
      floorLevel: "",
      elevator: "",
      suppliesAvailable: "",

      companyName: "",
      officeTiming: "",
    }));

    setErrorMessage("");
  }

  function selectPropertyType(value) {
    setForm((current) => ({
      ...current,
      propertyType: value,

      floorLevel:
        value === "Apartment"
          ? current.floorLevel
          : "",

      elevator:
        value === "Apartment"
          ? current.elevator
          : "",
    }));

    setErrorMessage("");
  }

  function selectSchedulePreference(
    value
  ) {
    setForm((current) => ({
      ...current,
      schedulePreference: value,

      preferredCleaningDate:
        value === "Preferred date"
          ? current.preferredCleaningDate
          : "",

      preferredCleaningTime:
        value === "Preferred date"
          ? current.preferredCleaningTime
          : "",
    }));

    setErrorMessage("");
  }

  function toggleArrayField(
    field,
    value,
    max = null
  ) {
    setForm((current) => {
      const currentValues =
        current[field];

      if (
        currentValues.includes(value)
      ) {
        return {
          ...current,
          [field]:
            currentValues.filter(
              (item) =>
                item !== value
            ),
        };
      }

      if (
        max &&
        currentValues.length >= max
      ) {
        return current;
      }

      return {
        ...current,
        [field]: [
          ...currentValues,
          value,
        ],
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

  function scrollToConsent() {
    window.setTimeout(() => {
      consentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  }

  function getSuggestedService() {
    if (isOffice) {
      return "Ligpit Office Clean";
    }

    if (
      form.service ===
      "Ligpit Light Organizing"
    ) {
      return "Ligpit Light Organizing";
    }

    if (
      form.service ===
      "Ligpit First Reset Clean"
    ) {
      return "Ligpit First Reset Clean";
    }

    const strongResetSignal =
      form.currentCondition ===
        "Needs a deeper reset" ||
      form.mainPriorities.includes(
        "Deep cleaning / catch-up cleaning"
      ) ||
      form.mainPriorities.includes(
        "Whole-home reset"
      ) ||
      form.mainPriorities.includes(
        "Move-in / move-out reset"
      );

    if (strongResetSignal) {
      return "Ligpit First Reset Clean";
    }

    if (
      form.service ===
      "Not sure yet" &&
      form.mainPriorities.includes(
        "Light organizing / resetting"
      )
    ) {
      return "Ligpit Light Organizing";
    }

    return "Ligpit Home Clean";
  }

  function getFrequencyOptions(
    service
  ) {
    if (
      service ===
      "Ligpit Office Clean"
    ) {
      return officeFrequencyOptions;
    }

    if (
      service ===
      "Ligpit First Reset Clean"
    ) {
      return resetFrequencyOptions;
    }

    if (
      service ===
      "Ligpit Light Organizing"
    ) {
      return organizingFrequencyOptions;
    }

    return homeFrequencyOptions;
  }

  function getSpaceType() {
    if (isOffice) {
      return "Office / workspace";
    }

    return "Home";
  }

  function getTimingSummary() {
    if (
      form.schedulePreference ===
      "I'm flexible"
    ) {
      return form.cleaningTimingNotes
        ? `Flexible — ${form.cleaningTimingNotes}`
        : "Flexible";
    }

    if (
      form.schedulePreference ===
      "Preferred date"
    ) {
      const parts = [];

      if (
        form.preferredCleaningDate
      ) {
        parts.push(
          form.preferredCleaningDate
        );
      }

      if (
        form.preferredCleaningTime
      ) {
        parts.push(
          form.preferredCleaningTime
        );
      }

      if (
        form.cleaningTimingNotes
      ) {
        parts.push(
          form.cleaningTimingNotes
        );
      }

      return (
        parts.join(" · ") ||
        "Preferred date"
      );
    }

    return "—";
  }

  function getAccessSummary() {
    if (isOffice) {
      const details = [];

      if (form.floorLevel) {
        details.push(form.floorLevel);
      }

      if (form.elevator) {
        details.push(
          `Elevator: ${form.elevator}`
        );
      }

      if (
        form.practicalConsiderations
          .length > 0
      ) {
        details.push(
          form.practicalConsiderations.join(
            ", "
          )
        );
      }

      return details.length
        ? details.join(" · ")
        : "No special access noted";
    }

    if (
      form.propertyType === "Apartment"
    ) {
      return `${form.propertyType} · ${form.floorLevel} · Elevator: ${form.elevator}`;
    }

    return (
      form.propertyType || "—"
    );
  }

  function validateStep(currentStep) {
    if (currentStep === 1) {
      if (!form.service) {
        return "Please choose the option that best describes what you need.";
      }

      if (
        form.service ===
          "Not sure yet" &&
        !form.unsureSpaceType
      ) {
        return "Please tell Ligpit whether this is mainly for a home or workspace.";
      }
    }

    if (
      currentStep === 2 &&
      !form.area.trim()
    ) {
      return "Please enter the Berlin postcode or neighbourhood.";
    }

    if (
      currentStep === 3 &&
      !form.sizeRange
    ) {
      return "Please select the approximate size of the space.";
    }

    if (
      currentStep === 4 &&
      !form.currentCondition
    ) {
      return "Please choose the option that best describes the current condition.";
    }

    if (
      currentStep === 5 &&
      form.mainPriorities.length === 0
    ) {
      return "Please choose at least one main priority.";
    }

    if (currentStep === 6) {
      if (
        !form.frequency ||
        !frequencyOptions.includes(
          form.frequency
        )
      ) {
        return "Please select how often you are looking for support.";
      }
    }

    if (currentStep === 7) {
      if (
        !form.schedulePreference
      ) {
        return "Please choose whether you have a preferred date or are flexible.";
      }

      if (
        form.schedulePreference ===
          "Preferred date" &&
        !form.preferredCleaningDate
      ) {
        return "Please select your preferred date or choose flexible timing.";
      }
    }

    if (currentStep === 8) {
      if (!isOffice) {
        if (!form.propertyType) {
          return "Please tell Ligpit what type of home this is.";
        }

        if (
          form.propertyType ===
            "Apartment" &&
          !form.floorLevel
        ) {
          return "Please select the floor level or choose Not sure.";
        }

        if (
          form.propertyType ===
            "Apartment" &&
          !form.elevator
        ) {
          return "Please confirm whether an elevator is available or choose Not sure.";
        }
      }

      if (!form.suppliesAvailable) {
        return "Please confirm whether cleaning products and equipment are available.";
      }
    }

    if (currentStep === 9) {
      if (!form.name.trim()) {
        return "Please enter your name.";
      }

      if (
        !form.preferredContactMethod
      ) {
        return "Please choose how you would prefer Ligpit to reply.";
      }

      if (
        form.preferredContactMethod ===
          "WhatsApp" &&
        !form.phone.trim()
      ) {
        return "Please enter your WhatsApp number.";
      }

      if (
        form.preferredContactMethod ===
          "Email" &&
        !form.email.trim()
      ) {
        return "Please enter your email address.";
      }

      if (
        form.preferredContactMethod ===
          "Either is fine" &&
        !form.email.trim() &&
        !form.phone.trim()
      ) {
        return "Please provide either an email address or WhatsApp number.";
      }
    }

    return "";
  }

  function nextStep() {
    const validationError =
      validateStep(step);

    if (validationError) {
      setErrorMessage(
        validationError
      );
      return;
    }

    if (step < TOTAL_STEPS) {
      setStep(
        (current) => current + 1
      );

      setErrorMessage("");
      scrollToWizard();
    }
  }

  function previousStep() {
    if (step > 1) {
      setStep(
        (current) => current - 1
      );

      setErrorMessage("");
      setConsentError("");
      scrollToWizard();
    }
  }

  function encode(data) {
    return Object.keys(data)
      .map(
        (key) =>
          encodeURIComponent(key) +
          "=" +
          encodeURIComponent(
            data[key] ?? ""
          )
      )
      .join("&");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (step < TOTAL_STEPS) {
      nextStep();
      return;
    }

    if (!form.contactConsent) {
      setConsentError(
        "Please confirm that Ligpit may contact you about this inquiry."
      );

      scrollToConsent();
      return;
    }

    setConsentError("");

    const validationError =
      validateStep(step);

    if (validationError) {
      setErrorMessage(
        validationError
      );
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    const data = {
      "form-name": FORM_NAME,

      name: form.name,
      email: form.email,
      phone: form.phone,
      preferredContactMethod:
        form.preferredContactMethod,

      service: form.service,
      suggestedService:
        getSuggestedService(),
      spaceType: getSpaceType(),
      unsureSpaceType:
        form.unsureSpaceType,

      area: form.area,
      sizeRange: form.sizeRange,

      currentCondition:
        form.currentCondition,

      mainPriorities:
        form.mainPriorities.join(
          ", "
        ),

      priorityOther:
        form.priorityOther,

      frequency: form.frequency,

      schedulePreference:
        form.schedulePreference,

      preferredCleaningDate:
        form.schedulePreference ===
        "Preferred date"
          ? form.preferredCleaningDate
          : "",

      preferredCleaningTime:
        form.schedulePreference ===
        "Preferred date"
          ? form.preferredCleaningTime
          : "",

      cleaningTimingNotes:
        form.cleaningTimingNotes,

      practicalConsiderations:
        form.practicalConsiderations.join(
          ", "
        ),

      practicalNotes:
        form.practicalNotes,

      propertyType: !isOffice
        ? form.propertyType
        : "",

      floorLevel:
        form.floorLevel,

      elevator:
        form.elevator,

      suppliesAvailable:
        form.suppliesAvailable,

      companyName: isOffice
        ? form.companyName
        : "",

      officeTiming: isOffice
        ? form.officeTiming
        : "",

      invoiceRequired:
        form.invoiceRequired,

      leadSource:
        form.leadSource,

      referredBy:
        form.leadSource ===
        "Referral"
          ? form.referredBy
          : "",

      message: form.message,

      contactConsent:
        form.contactConsent
          ? "Yes"
          : "No",
    };

    try {
      const response = await fetch(
        "/",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },

          body: encode(data),
        }
      );

      if (!response.ok) {
        throw new Error(
          `Netlify form submission failed: ${response.status}`
        );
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

  return (
    <div className="bg-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* INTRO */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            Request availability
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Tell Ligpit about your
            space
          </h1>

          <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Answer a few short
            questions one at a time.
            You&apos;ll only see
            details relevant to your
            request.
          </p>

          <p className="mt-2 text-xs text-charcoal/50 leading-relaxed">
            This is an inquiry, not an
            instant booking.
            Availability, scope, and
            the estimate are reviewed
            before anything is
            confirmed.
          </p>
        </div>

        {/* WIZARD */}
        <div
          ref={wizardRef}
          className="scroll-mt-24 bg-white rounded-3xl border border-olive/15 shadow-sm overflow-hidden"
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
                  Don&apos;t fill this
                  out if you&apos;re
                  human:
                  <input name="bot-field" />
                </label>
              </p>

              {/* PROGRESS */}
              <div className="border-b border-olive/10 px-5 sm:px-8 pt-5 pb-4">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/45">
                    Your request
                  </p>

                  <p className="text-xs text-charcoal/50">
                    {progress}% complete
                  </p>
                </div>

                <div className="h-1.5 rounded-full bg-olive/10 overflow-hidden">
                  <div
                    className="h-full bg-olive transition-all duration-300"
                    style={{
                      width: `${progress}%`,
                    }}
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
                      Starting point
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      What can Ligpit
                      help you with?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Choose the closest
                      match. You do not
                      need to choose
                      perfectly.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {serviceOptions.map(
                        (option) => (
                          <div
                            key={
                              option.value
                            }
                            className={
                              option.value ===
                              "Not sure yet"
                                ? "sm:col-span-2"
                                : ""
                            }
                          >
                            <ChoiceCard
                              selected={
                                form.service ===
                                option.value
                              }
                              onClick={() =>
                                selectService(
                                  option.value
                                )
                              }
                              title={
                                option.title
                              }
                              description={
                                option.description
                              }
                              iconName={
                                option.iconName
                              }
                            />
                          </div>
                        )
                      )}
                    </div>

                    {form.service ===
                      "Not sure yet" && (
                      <div className="mt-6 rounded-2xl border border-olive/15 bg-cream/40 p-5">
                        <p className="text-sm font-medium text-charcoal">
                          Is this mainly
                          for a home or a
                          workspace?
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                          {[
                            "Home",
                            "Office / workspace",
                          ].map(
                            (option) => (
                              <SimpleChoice
                                key={
                                  option
                                }
                                selected={
                                  form.unsureSpaceType ===
                                  option
                                }
                                onClick={() =>
                                  selectUnsureSpaceType(
                                    option
                                  )
                                }
                              >
                                {option}
                              </SimpleChoice>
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
                      Where is the
                      space?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60 leading-relaxed">
                      A postcode or
                      neighbourhood is
                      enough. Please
                      don&apos;t enter
                      your full private
                      address yet.
                    </p>

                    <label
                      htmlFor="area"
                      className="block text-sm font-medium text-charcoal mt-7 mb-2"
                    >
                      Berlin postcode or
                      neighbourhood
                    </label>

                    <input
                      id="area"
                      type="text"
                      value={form.area}
                      onChange={(
                        event
                      ) =>
                        updateField(
                          "area",
                          event.target
                            .value
                        )
                      }
                      placeholder="e.g. 12043 Neukölln"
                      autoComplete="postal-code"
                      className="w-full rounded-xl border border-olive/25 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-olive/30"
                    />

                    <p className="mt-3 text-xs text-charcoal/50 leading-relaxed">
                      Location and travel
                      practicality are
                      reviewed before
                      availability and
                      the estimate are
                      confirmed.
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
                      Approximately how
                      large is it?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      A rough estimate
                      is completely fine.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {sizeOptions.map(
                        (option) => (
                          <SimpleChoice
                            key={option}
                            selected={
                              form.sizeRange ===
                              option
                            }
                            onClick={() =>
                              updateField(
                                "sizeRange",
                                option
                              )
                            }
                          >
                            {option}
                          </SimpleChoice>
                        )
                      )}
                    </div>
                  </section>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Current condition
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      How would you
                      describe the space
                      right now?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      No judgment — this
                      simply helps
                      estimate the time
                      realistically
                      needed.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {conditionOptions.map(
                        (option) => (
                          <ChoiceCard
                            key={
                              option.value
                            }
                            selected={
                              form.currentCondition ===
                              option.value
                            }
                            onClick={() => {
                              updateField(
                                "currentCondition",
                                option.value
                              );

                              setForm(
                                (
                                  current
                                ) => ({
                                  ...current,
                                  frequency:
                                    "",
                                })
                              );
                            }}
                            title={
                              option.title
                            }
                            description={
                              option.description
                            }
                          />
                        )
                      )}
                    </div>
                  </section>
                )}

                {/* STEP 5 */}
                {step === 5 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Priorities
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      What matters most
                      right now?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Choose up to 3
                      priorities.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {priorities.map(
                        (option) => {
                          const selected =
                            form.mainPriorities.includes(
                              option
                            );

                          const reachedLimit =
                            form
                              .mainPriorities
                              .length >= 3 &&
                            !selected;

                          return (
                            <SimpleChoice
                              key={
                                option
                              }
                              selected={
                                selected
                              }
                              disabled={
                                reachedLimit
                              }
                              onClick={() => {
                                toggleArrayField(
                                  "mainPriorities",
                                  option,
                                  3
                                );

                                setForm(
                                  (
                                    current
                                  ) => ({
                                    ...current,
                                    frequency:
                                      "",
                                  })
                                );
                              }}
                            >
                              {option}
                            </SimpleChoice>
                          );
                        }
                      )}
                    </div>

                    {form.mainPriorities.includes(
                      "Something else"
                    ) && (
                      <div className="mt-5">
                        <label
                          htmlFor="priorityOther"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          Tell Ligpit
                          briefly what
                          matters most
                        </label>

                        <textarea
                          id="priorityOther"
                          rows={3}
                          value={
                            form.priorityOther
                          }
                          onChange={(
                            event
                          ) =>
                            updateField(
                              "priorityOther",
                              event.target
                                .value
                            )
                          }
                          placeholder="e.g. hallway, storage area, specific room..."
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    <p className="mt-4 text-xs text-charcoal/50">
                      {
                        form.mainPriorities
                          .length
                      }
                      /3 selected
                    </p>
                  </section>
                )}

                {/* STEP 6 */}
                {step === 6 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Frequency
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      How often would
                      you like support?
                    </h2>

                    {suggestedService ===
                      "Ligpit First Reset Clean" && (
                      <p className="mt-2 text-sm text-charcoal/60 leading-relaxed">
                        Based on the
                        service, condition,
                        or priorities you
                        selected, a First
                        Reset may be the
                        better starting
                        point.
                      </p>
                    )}

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {frequencyOptions.map(
                        (option) => (
                          <SimpleChoice
                            key={option}
                            selected={
                              form.frequency ===
                              option
                            }
                            onClick={() =>
                              updateField(
                                "frequency",
                                option
                              )
                            }
                          >
                            {option}
                          </SimpleChoice>
                        )
                      )}
                    </div>
                  </section>
                )}

                {/* STEP 7 */}
                {step === 7 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Timing
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Do you already
                      have a preferred
                      date?
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                      {[
                        "Preferred date",
                        "I'm flexible",
                      ].map(
                        (option) => (
                          <SimpleChoice
                            key={option}
                            selected={
                              form.schedulePreference ===
                              option
                            }
                            onClick={() =>
                              selectSchedulePreference(
                                option
                              )
                            }
                          >
                            {option}
                          </SimpleChoice>
                        )
                      )}
                    </div>

                    {form.schedulePreference ===
                      "Preferred date" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                        <div>
                          <label
                            htmlFor="preferredCleaningDate"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Preferred
                            date
                          </label>

                          <input
                            id="preferredCleaningDate"
                            type="date"
                            value={
                              form.preferredCleaningDate
                            }
                            onChange={(
                              event
                            ) =>
                              updateField(
                                "preferredCleaningDate",
                                event
                                  .target
                                  .value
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
                            Preferred
                            start time{" "}
                            <span className="font-normal text-charcoal/40">
                              optional
                            </span>
                          </label>

                          <input
                            id="preferredCleaningTime"
                            type="time"
                            value={
                              form.preferredCleaningTime
                            }
                            onChange={(
                              event
                            ) =>
                              updateField(
                                "preferredCleaningTime",
                                event
                                  .target
                                  .value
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
                        value={
                          form.cleaningTimingNotes
                        }
                        onChange={(
                          event
                        ) =>
                          updateField(
                            "cleaningTimingNotes",
                            event.target
                              .value
                          )
                        }
                        placeholder="e.g. weekday mornings, after 18:00, next week"
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>
                  </section>
                )}

                {/* STEP 8 */}
                {step === 8 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Access &amp;
                      supplies
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Anything Ligpit
                      should plan for?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60 leading-relaxed">
                      These details help
                      avoid unnecessary
                      follow-up and make
                      the estimate more
                      realistic.
                    </p>

                    {!isOffice && (
                      <div className="mt-6">
                        <p className="text-sm font-medium text-charcoal mb-3">
                          What type of
                          home is it?
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {propertyTypeOptions.map(
                            (option) => (
                              <SimpleChoice
                                key={
                                  option
                                }
                                selected={
                                  form.propertyType ===
                                  option
                                }
                                onClick={() =>
                                  selectPropertyType(
                                    option
                                  )
                                }
                              >
                                {option}
                              </SimpleChoice>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {!isOffice &&
                      form.propertyType ===
                        "Apartment" && (
                        <div className="mt-5 rounded-2xl border border-olive/15 bg-cream/35 p-5">
                          <p className="text-sm font-medium text-charcoal">
                            Apartment
                            access
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            <div>
                              <label
                                htmlFor="floorLevel"
                                className="block text-xs text-charcoal/55 mb-2"
                              >
                                Floor
                                level
                              </label>

                              <select
                                id="floorLevel"
                                value={
                                  form.floorLevel
                                }
                                onChange={(
                                  event
                                ) =>
                                  updateField(
                                    "floorLevel",
                                    event
                                      .target
                                      .value
                                  )
                                }
                                className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                              >
                                <option value="">
                                  Select
                                </option>

                                {floorOptions.map(
                                  (
                                    option
                                  ) => (
                                    <option
                                      key={
                                        option
                                      }
                                      value={
                                        option
                                      }
                                    >
                                      {
                                        option
                                      }
                                    </option>
                                  )
                                )}
                              </select>
                            </div>

                            <div>
                              <label
                                htmlFor="elevator"
                                className="block text-xs text-charcoal/55 mb-2"
                              >
                                Elevator
                              </label>

                              <select
                                id="elevator"
                                value={
                                  form.elevator
                                }
                                onChange={(
                                  event
                                ) =>
                                  updateField(
                                    "elevator",
                                    event
                                      .target
                                      .value
                                  )
                                }
                                className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                              >
                                <option value="">
                                  Select
                                </option>

                                {elevatorOptions.map(
                                  (
                                    option
                                  ) => (
                                    <option
                                      key={
                                        option
                                      }
                                      value={
                                        option
                                      }
                                    >
                                      {
                                        option
                                      }
                                    </option>
                                  )
                                )}
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                    {isOffice && (
                      <div className="mt-6 rounded-2xl border border-olive/15 bg-cream/35 p-5">
                        <div>
                          <label
                            htmlFor="companyName"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Company or
                            workspace
                            name{" "}
                            <span className="font-normal text-charcoal/40">
                              optional
                            </span>
                          </label>

                          <input
                            id="companyName"
                            type="text"
                            value={
                              form.companyName
                            }
                            onChange={(
                              event
                            ) =>
                              updateField(
                                "companyName",
                                event
                                  .target
                                  .value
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
                            Preferred
                            office
                            cleaning
                            period{" "}
                            <span className="font-normal text-charcoal/40">
                              optional
                            </span>
                          </label>

                          <select
                            id="officeTiming"
                            value={
                              form.officeTiming
                            }
                            onChange={(
                              event
                            ) =>
                              updateField(
                                "officeTiming",
                                event
                                  .target
                                  .value
                              )
                            }
                            className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                          >
                            <option value="">
                              No
                              preference
                              yet
                            </option>

                            <option>
                              Before
                              office
                              hours
                            </option>

                            <option>
                              After
                              office
                              hours
                            </option>

                            <option>
                              During
                              office
                              hours
                            </option>

                            <option>
                              Flexible /
                              to be
                              discussed
                            </option>
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                          <div>
                            <label
                              htmlFor="officeFloorLevel"
                              className="block text-xs text-charcoal/55 mb-2"
                            >
                              Floor
                              level{" "}
                              <span className="text-charcoal/35">
                                optional
                              </span>
                            </label>

                            <select
                              id="officeFloorLevel"
                              value={
                                form.floorLevel
                              }
                              onChange={(
                                event
                              ) =>
                                updateField(
                                  "floorLevel",
                                  event
                                    .target
                                    .value
                                )
                              }
                              className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                            >
                              <option value="">
                                Select if
                                relevant
                              </option>

                              {floorOptions.map(
                                (
                                  option
                                ) => (
                                  <option
                                    key={
                                      option
                                    }
                                    value={
                                      option
                                    }
                                  >
                                    {
                                      option
                                    }
                                  </option>
                                )
                              )}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="officeElevator"
                              className="block text-xs text-charcoal/55 mb-2"
                            >
                              Elevator{" "}
                              <span className="text-charcoal/35">
                                optional
                              </span>
                            </label>

                            <select
                              id="officeElevator"
                              value={
                                form.elevator
                              }
                              onChange={(
                                event
                              ) =>
                                updateField(
                                  "elevator",
                                  event
                                    .target
                                    .value
                                )
                              }
                              className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                            >
                              <option value="">
                                Select if
                                relevant
                              </option>

                              {elevatorOptions.map(
                                (
                                  option
                                ) => (
                                  <option
                                    key={
                                      option
                                    }
                                    value={
                                      option
                                    }
                                  >
                                    {
                                      option
                                    }
                                  </option>
                                )
                              )}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mt-6">
                      <p className="text-sm font-medium text-charcoal mb-3">
                        Are cleaning
                        products and
                        equipment
                        available at the
                        space?
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {suppliesOptions.map(
                          (option) => (
                            <SimpleChoice
                              key={
                                option
                              }
                              selected={
                                form.suppliesAvailable ===
                                option
                              }
                              onClick={() =>
                                updateField(
                                  "suppliesAvailable",
                                  option
                                )
                              }
                            >
                              {option}
                            </SimpleChoice>
                          )
                        )}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-sm font-medium text-charcoal mb-3">
                        Anything else
                        relevant?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {practicalOptions.map(
                          (option) => (
                            <SimpleChoice
                              key={
                                option
                              }
                              selected={form.practicalConsiderations.includes(
                                option
                              )}
                              onClick={() =>
                                toggleArrayField(
                                  "practicalConsiderations",
                                  option
                                )
                              }
                            >
                              {option}
                            </SimpleChoice>
                          )
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="practicalNotes"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Anything else
                        about access or
                        the space?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <textarea
                        id="practicalNotes"
                        rows={3}
                        value={
                          form.practicalNotes
                        }
                        onChange={(
                          event
                        ) =>
                          updateField(
                            "practicalNotes",
                            event.target
                              .value
                          )
                        }
                        placeholder="e.g. call on arrival, quiet hours, special building access..."
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />

                      <p className="mt-2 text-xs text-charcoal/45 leading-relaxed">
                        Please
                        don&apos;t enter
                        door codes, key
                        locations, alarm
                        information, or
                        other sensitive
                        security details
                        here.
                      </p>
                    </div>
                  </section>
                )}

                {/* STEP 9 */}
                {step === 9 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Contact
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      How should Ligpit
                      reply?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Only the contact
                      detail needed for
                      your preferred
                      method is required.
                    </p>

                    <div className="mt-6">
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
                        onChange={(
                          event
                        ) =>
                          updateField(
                            "name",
                            event.target
                              .value
                          )
                        }
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>

                    <div className="mt-5">
                      <p className="block text-sm font-medium text-charcoal mb-3">
                        Preferred reply
                        method
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          "WhatsApp",
                          "Email",
                          "Either is fine",
                        ].map(
                          (option) => (
                            <SimpleChoice
                              key={
                                option
                              }
                              selected={
                                form.preferredContactMethod ===
                                option
                              }
                              onClick={() =>
                                updateField(
                                  "preferredContactMethod",
                                  option
                                )
                              }
                            >
                              {option}
                            </SimpleChoice>
                          )
                        )}
                      </div>
                    </div>

                    {(form.preferredContactMethod ===
                      "WhatsApp" ||
                      form.preferredContactMethod ===
                        "Either is fine") && (
                      <div className="mt-5">
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          WhatsApp
                          number
                          {form.preferredContactMethod ===
                            "Either is fine" && (
                            <span className="font-normal text-charcoal/40">
                              {" "}
                              optional
                              if email
                              is
                              provided
                            </span>
                          )}
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          value={
                            form.phone
                          }
                          onChange={(
                            event
                          ) =>
                            updateField(
                              "phone",
                              event.target
                                .value
                            )
                          }
                          placeholder="+49..."
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    {(form.preferredContactMethod ===
                      "Email" ||
                      form.preferredContactMethod ===
                        "Either is fine") && (
                      <div className="mt-5">
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-charcoal mb-2"
                        >
                          Email
                          address
                          {form.preferredContactMethod ===
                            "Either is fine" && (
                            <span className="font-normal text-charcoal/40">
                              {" "}
                              optional
                              if
                              WhatsApp
                              is
                              provided
                            </span>
                          )}
                        </label>

                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          value={
                            form.email
                          }
                          onChange={(
                            event
                          ) =>
                            updateField(
                              "email",
                              event.target
                                .value
                            )
                          }
                          className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}
                  </section>
                )}

                {/* STEP 10 */}
                {step === 10 && (
                  <section>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                      Review
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Check your request
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/60">
                      Nothing is booked
                      yet. Ligpit will
                      review this before
                      confirming
                      availability or an
                      estimate.
                    </p>

                    {/* SUGGESTION */}
                    <div className="mt-6 rounded-2xl border border-olive/20 bg-cream/50 p-5">
                      <p className="text-xs uppercase tracking-[0.14em] text-olive font-medium">
                        Suggested
                        starting point
                      </p>

                      <p className="mt-1 font-serif text-xl text-charcoal">
                        {suggestedService}
                      </p>

                      {form.service !==
                        "Not sure yet" &&
                        suggestedService !==
                          form.service && (
                          <p className="mt-2 text-sm text-charcoal/65 leading-relaxed">
                            You initially
                            selected{" "}
                            <strong>
                              {
                                form.service
                              }
                            </strong>
                            . Based on
                            the condition
                            and
                            priorities
                            you shared,
                            Ligpit may
                            recommend{" "}
                            <strong>
                              {
                                suggestedService
                              }
                            </strong>{" "}
                            as the
                            better
                            starting
                            point.
                          </p>
                        )}

                      <p className="mt-2 text-xs text-charcoal/55 leading-relaxed">
                        This is an
                        initial guide
                        based on your
                        answers. Final
                        scope, timing,
                        and estimate are
                        confirmed after
                        review.
                      </p>
                    </div>

                    {/* SUMMARY */}
                    <div className="mt-5 rounded-2xl border border-olive/15 p-5">
                      <p className="text-sm font-medium text-charcoal mb-2">
                        Your inquiry
                      </p>

                      <dl className="text-sm">
                        <SummaryRow label="Selected">
                          {form.service ===
                          "Not sure yet"
                            ? "Not sure yet"
                            : form.service}
                        </SummaryRow>

                        <SummaryRow label="Space">
                          {getSpaceType()}
                        </SummaryRow>

                        <SummaryRow label="Area">
                          {form.area}
                        </SummaryRow>

                        <SummaryRow label="Size">
                          {
                            form.sizeRange
                          }
                        </SummaryRow>

                        <SummaryRow label="Condition">
                          {
                            form.currentCondition
                          }
                        </SummaryRow>

                        <SummaryRow label="Priorities">
                          {form.mainPriorities.join(
                            ", "
                          )}
                        </SummaryRow>

                        <SummaryRow label="Frequency">
                          {
                            form.frequency
                          }
                        </SummaryRow>

                        <SummaryRow label="Timing">
                          {getTimingSummary()}
                        </SummaryRow>

                        <SummaryRow label="Access">
                          {getAccessSummary()}
                        </SummaryRow>

                        <SummaryRow label="Supplies">
                          {
                            form.suppliesAvailable
                          }
                        </SummaryRow>

                        <SummaryRow label="Reply by">
                          {
                            form.preferredContactMethod
                          }
                        </SummaryRow>
                      </dl>
                    </div>

                    {/* INVOICE */}
                    <div className="mt-6">
                      <label
                        htmlFor="invoiceRequired"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Will you need an
                        invoice?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <select
                        id="invoiceRequired"
                        value={
                          form.invoiceRequired
                        }
                        onChange={(
                          event
                        ) =>
                          updateField(
                            "invoiceRequired",
                            event.target
                              .value
                          )
                        }
                        className="w-full rounded-xl border border-olive/25 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      >
                        <option value="">
                          Choose if
                          relevant
                        </option>

                        <option>
                          Yes
                        </option>

                        <option>
                          No
                        </option>

                        <option>
                          Not sure yet
                        </option>
                      </select>

                      <p className="mt-2 text-xs text-charcoal/50 leading-relaxed">
                        Ligpit can issue
                        invoices.
                        Information
                        about possible
                        tax benefits for
                        qualifying
                        private
                        household
                        services is
                        available on
                        the{" "}
                        <Link
                          to="/pricing"
                          className="text-olive font-medium hover:text-charcoal"
                        >
                          Pricing &amp;
                          Estimates
                        </Link>{" "}
                        page.
                      </p>
                    </div>

                    {/* EXTRA MESSAGE */}
                    <div className="mt-5">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-charcoal mb-2"
                      >
                        Anything else
                        Ligpit should
                        know?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <textarea
                        id="message"
                        rows={3}
                        value={
                          form.message
                        }
                        onChange={(
                          event
                        ) =>
                          updateField(
                            "message",
                            event.target
                              .value
                          )
                        }
                        placeholder="Add anything that wasn't covered in the questions above."
                        className="w-full rounded-xl border border-olive/25 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>

                    {/* LEAD SOURCE — intentionally secondary */}
                    <div className="mt-5 max-w-md">
                      <label
                        htmlFor="leadSource"
                        className="block text-xs font-medium text-charcoal/65 mb-2"
                      >
                        How did you find
                        Ligpit?{" "}
                        <span className="font-normal text-charcoal/40">
                          optional
                        </span>
                      </label>

                      <select
                        id="leadSource"
                        value={
                          form.leadSource
                        }
                        onChange={(
                          event
                        ) =>
                          updateField(
                            "leadSource",
                            event.target
                              .value
                          )
                        }
                        className="w-full rounded-xl border border-olive/20 bg-white px-4 py-2.5 text-sm text-charcoal/70 focus:outline-none focus:ring-2 focus:ring-olive/30"
                      >
                        <option value="">
                          Choose one
                        </option>

                        {sourceOptions.map(
                          (option) => (
                            <option
                              key={
                                option
                              }
                              value={
                                option
                              }
                            >
                              {option}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    {form.leadSource ===
                      "Referral" && (
                      <div className="mt-4 max-w-md">
                        <label
                          htmlFor="referredBy"
                          className="block text-xs font-medium text-charcoal/65 mb-2"
                        >
                          Who referred
                          you?{" "}
                          <span className="font-normal text-charcoal/40">
                            optional
                          </span>
                        </label>

                        <input
                          id="referredBy"
                          type="text"
                          value={
                            form.referredBy
                          }
                          onChange={(
                            event
                          ) =>
                            updateField(
                              "referredBy",
                              event.target
                                .value
                            )
                          }
                          className="w-full rounded-xl border border-olive/20 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    {/* CONSENT */}
                    <div
                      ref={consentRef}
                      className="mt-7 scroll-mt-28"
                    >
                      <label className="flex items-start gap-3 text-sm text-charcoal/75">
                        <input
                          type="checkbox"
                          checked={
                            form.contactConsent
                          }
                          onChange={(
                            event
                          ) =>
                            updateField(
                              "contactConsent",
                              event
                                .target
                                .checked
                            )
                          }
                          className="mt-1 accent-olive"
                        />

                        <span>
                          I agree that
                          Ligpit may
                          contact me
                          about this
                          inquiry.
                        </span>
                      </label>

                      {consentError && (
                        <p
                          role="alert"
                          className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          {consentError}
                        </p>
                      )}
                    </div>
                  </section>
                )}

                {/* NAVIGATION */}
                <div className="mt-9 pt-6 border-t border-olive/10 flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={
                        previousStep
                      }
                      className="rounded-full border border-olive/25 px-5 py-2.5 text-sm font-medium text-charcoal/70 hover:border-olive hover:text-olive transition"
                    >
                      ← Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step <
                  TOTAL_STEPS ? (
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
                      disabled={
                        submitting
                      }
                      className="rounded-full bg-charcoal text-cream px-6 py-3 text-sm font-medium hover:bg-olive transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting
                        ? "Sending..."
                        : "Send inquiry"}
                    </button>
                  )}
                </div>
              </div>
            </form>
          ) : (
            /* SUCCESS */
            <div className="px-5 sm:px-8 lg:px-10 py-12 sm:py-16 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-olive/10 flex items-center justify-center text-olive mb-5">
                <Icon
                  name="check"
                  className="h-6 w-6"
                />
              </div>

              <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium mb-2">
                Inquiry received
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Thank you, {form.name}
              </h2>

              <p className="mt-3 max-w-lg mx-auto text-sm sm:text-base text-charcoal/65 leading-relaxed">
                Ligpit will review the
                space, condition,
                priorities, timing,
                travel practicality,
                access, supplies, and
                other details you
                shared before replying
                through your preferred
                contact method.
              </p>

              <div className="mt-6 max-w-md mx-auto rounded-2xl border border-olive/15 bg-cream/40 p-5 text-left">
                <p className="text-xs uppercase tracking-wide text-charcoal/40">
                  Suggested starting
                  point
                </p>

                <p className="font-serif text-lg text-charcoal mt-1">
                  {suggestedService}
                </p>

                <p className="mt-2 text-xs text-charcoal/55 leading-relaxed">
                  Final scope,
                  availability,
                  timing, and estimate
                  will be confirmed
                  after review.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* DIRECT CONTACT */}
        <div className="text-center mt-8">
          <p className="text-sm text-charcoal/55 mb-3">
            Prefer to ask something
            directly?
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-olive text-olive px-6 py-2.5 text-sm font-medium hover:bg-olive hover:text-cream transition-colors"
          >
            <Icon
              name="whatsapp"
              className="h-4 w-4"
            />
            Message Ligpit
          </a>

          <p className="mt-4 text-xs text-charcoal/45">
            Or email{" "}
            <a
              href="mailto:hello@ligpit.com"
              className="text-olive hover:text-charcoal font-medium"
            >
              hello@ligpit.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}