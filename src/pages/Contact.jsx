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
import { Hero } from "../components/Design";
import { HELLO, STATUS, wa } from "../data/site";
import { getLang } from "../i18n";

const FORM_NAME = "ligpit-inquiry";
const TOTAL_STEPS = 10;

const WHATSAPP_URL = "https://wa.me/4915158845018";

const serviceOptions = [
  {
    value: "One-time cleaning",
    title: "One-time cleaning",
    description:
      "Kitchen, bathroom, floors and surfaces, when you need help once.",
    iconName: "home",
  },
  {
    value: "Deep cleaning",
    title: "Deep cleaning",
    description:
      "More time for a space that needs catching up.",
    iconName: "sparkles",
  },
  {
    value: "Move-out cleaning",
    title: "Move-out cleaning",
    description:
      "For empty apartments before the handover. Trash removal and heavy carrying are not included.",
    iconName: "sparkles",
  },
  {
    value: "Office cleaning",
    title: "Office cleaning",
    description:
      "Desks, kitchen, bathrooms, floors and trash.",
    iconName: "briefcase",
  },
  {
    value: "Light organizing",
    title: "Light organizing",
    description:
      "Sorting, folding and putting things away in the areas you choose.",
    iconName: "layout-grid",
  },
  {
    value: "Regular cleaning",
    title: "Regular cleaning",
    description:
      "Waiting list: we contact you when a place opens.",
    iconName: "home",
  },
  {
    value: "Not sure yet",
    title: "I'm not sure",
    description:
      "Tell us about your space, and we'll suggest what fits.",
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
    value: "Cleaned regularly",
    title: "Cleaned regularly",
    description:
      "The space needs its usual cleaning.",
  },
  {
    value: "Needs some catching up",
    title: "Needs some catching up",
    description:
      "Some areas have been waiting for a while.",
  },
  {
    value: "Needs deep cleaning",
    title: "Needs deep cleaning",
    description:
      "Several areas need more time.",
  },
  {
    value: "Not sure",
    title: "Not sure",
    description:
      "That's fine. We check it with you.",
  },
];

const homePriorityOptions = [
  "General cleaning",
  "Bathroom / limescale",
  "Kitchen / grease",
  "Floors / vacuuming and mopping",
  "Dusting and surfaces",
  "Tidying or light organizing",
  "Deep cleaning everywhere",
  "Preparing for guests",
  "Move-in or move-out",
  "Something else",
];

const officePriorityOptions = [
  "General office cleaning",
  "Desks and shared surfaces",
  "Kitchen / pantry",
  "Bathrooms",
  "Floors",
  "Trash",
  "Catching up",
  "Tidying or light organizing",
  "Something else",
];

const organizingPriorityOptions = [
  "Sorting and grouping",
  "Folding and arranging",
  "Everyday tidying",
  "Wardrobe or storage area",
  "Sorting things out together",
  "Creating simple systems",
  "Combine with cleaning",
  "Something else",
];

const homeFrequencyOptions = [
  "One-time",
  "Weekly (waiting list)",
  "Every two weeks (waiting list)",
  "Not sure yet",
];

const regularFrequencyOptions = ["Weekly (waiting list)", "Every two weeks (waiting list)", "Not sure yet"];

const oneTimeFrequencyOptions = ["One-time", "Not sure yet"];

const resetFrequencyOptions = [
  "One-time deep cleaning",
  "Deep cleaning, then regular cleaning (waiting list)",
  "Not sure yet",
];

const officeFrequencyOptions = [
  "One-time",
  "Weekly (waiting list)",
  "Every two weeks (waiting list)",
  "Not sure yet",
];

const organizingFrequencyOptions = [
  "One-time",
  "Regular visits (waiting list)",
  "Not sure yet",
];

const homePracticalOptions = [
  "Pets",
  "Babies or young children",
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
  "Facebook: Ligpit page or post",
  "Facebook: group or recommendation",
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
      className={`w-full h-full text-left rounded-md border px-4 py-4 transition-all ${
        selected
          ? "border-olive bg-olive/10 ring-2 ring-olive/15"
          : "border-[#d6d1c7] bg-white hover:border-olive/40 hover:bg-cream"
      }`}
    >
      <div className="flex items-start gap-3">
        {iconName && <ServiceIcon name={iconName} />}

        <div>
          <p className="font-medium text-charcoal">
            {title}
          </p>

          {description && (
            <p className="mt-1 text-[13px] sm:text-sm text-charcoal/75 leading-relaxed">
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
      className={`rounded-md border px-4 py-3.5 text-left text-sm transition ${
        selected
          ? "border-olive bg-olive/10 text-charcoal ring-1 ring-olive/10"
          : disabled
          ? "border-[#d6d1c7] text-charcoal/30 cursor-not-allowed"
          : "border-[#d6d1c7] bg-white text-charcoal/75 hover:border-olive/40"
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
    <div className="flex items-start justify-between gap-5 py-2.5 border-b border-[#d6d1c7] last:border-b-0">
      <dt className="text-charcoal/75">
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
    form.service === "Office cleaning" ||
    (form.service === "Not sure yet" &&
      form.unsureSpaceType ===
        "Office");

  const isLightOrganizing =
    form.service ===
    "Light organizing";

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
    if (form.service === "Move-out cleaning") {
      return "Move-out cleaning";
    }

    if (isOffice) {
      return "Office cleaning";
    }

    if (
      form.service ===
      "Light organizing"
    ) {
      return "Light organizing";
    }

    if (
      form.service ===
      "Deep cleaning"
    ) {
      return "Deep cleaning";
    }

    const strongResetSignal =
      form.currentCondition ===
        "Needs deep cleaning" ||
      form.mainPriorities.includes(
        "Deep cleaning"
      ) ||
      form.mainPriorities.includes(
        "Deep cleaning everywhere"
      ) ||
      form.mainPriorities.includes(
        "Move-in or move-out"
      );

    if (strongResetSignal) {
      return "Deep cleaning";
    }

    if (
      form.service ===
      "Not sure yet" &&
      form.mainPriorities.includes(
        "Tidying or light organizing"
      )
    ) {
      return "Light organizing";
    }

    if (
      form.service !== "Regular cleaning" && !form.frequency.includes("waiting list")
    ) {
      return "One-time cleaning";
    }

    return "Regular cleaning";
  }

  function getFrequencyOptions(
    service
  ) {
    if (
      service ===
      "Office cleaning"
    ) {
      return officeFrequencyOptions;
    }

    if (
      service ===
      "Deep cleaning"
    ) {
      return resetFrequencyOptions;
    }

    if (
      service ===
      "Light organizing"
    ) {
      return organizingFrequencyOptions;
    }

    if (service === "Move-out cleaning") return ["One-time"];
    if (form.service === "One-time cleaning") return oneTimeFrequencyOptions;
    if (form.service === "Regular cleaning") return regularFrequencyOptions;

    return homeFrequencyOptions;
  }

  function getSpaceType() {
    if (isOffice) {
      return "Office";
    }

    return "Home";
  }

  function getTimingSummary() {
    if (
      form.schedulePreference ===
      "I'm flexible"
    ) {
      return form.cleaningTimingNotes
        ? `Flexible: ${form.cleaningTimingNotes}`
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
          new Date(`${form.preferredCleaningDate}T12:00`).toLocaleDateString(
            getLang() === "de" ? "de-DE" : "en-GB",
            { day: "numeric", month: "long", year: "numeric" }
          )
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
        return "Please tell us if this is mainly for a home or an office.";
      }
    }

    if (
      currentStep === 2 &&
      !form.area.trim()
    ) {
      return "Please enter the Berlin postal code or neighborhood.";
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
          return "Please tell us what type of home this is.";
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
        return "Please choose how you would like us to reply.";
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
        "Please confirm that we may contact you about this request."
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
        "Your request was not sent. Please try again or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="l-beige">
      <Hero corner="sofa" loc="Contact form" title="Request a date." sub="A few short questions, one at a time. This is a request, not an instant booking: we confirm tasks, date and price with you first." />
      <div className="l-wrap l-side l-contact">
        <div>
          <h2 className="l-h2">Tell us about your space</h2>
          <p style={{ marginTop: 18, fontWeight: 600 }}>{STATUS}</p>
          <p style={{ marginTop: 14 }}>We communicate in English. You're welcome to write in German. We usually reply within 24 hours.</p>
          <p style={{ marginTop: 14 }}>In a hurry? <a className="l-link" href={wa(HELLO)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>.</p>
        </div>

        {/* WIZARD */}
        <div
          ref={wizardRef}
          className="l-form"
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
              <div className="border-b border-[#d6d1c7] px-5 sm:px-8 pt-5 pb-4">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <p className="text-[13px] text-charcoal/75">
                    Your request
                  </p>

                  <p className="text-[13px] text-charcoal/75">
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
                    className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                {/* STEP 1 */}
                {step === 1 && (
                  <section>
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Starting point
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      What do you need?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75">
                      Choose the closest match. You don't need to choose perfectly.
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
                      <div className="mt-6 rounded-md border border-[#d6d1c7] bg-cream p-5">
                        <p className="text-sm font-medium text-charcoal">
                          Is this mainly for a home or an office?
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                          {[
                            "Home",
                            "Office",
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
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Location
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Where is the
                      space?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
                      A postal code or
                      neighborhood is
                      enough. Please
                      don&apos;t enter
                      your full private
                      address yet.
                    </p>

                    <label
                      htmlFor="area"
                      className="block text-sm font-medium text-charcoal mt-7 mb-2"
                    >
                      Berlin postal code or
                      neighborhood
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
                      className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-olive/30"
                    />

                    <p className="mt-3 text-[13px] text-charcoal/75 leading-relaxed">
                      Travel is included within 10 km of Hermannplatz. Further away in Berlin, it is €10 per visit.
                    </p>
                  </section>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <section>
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Space
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Approximately how
                      large is it?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75">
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
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Current condition
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      How would you
                      describe the space
                      right now?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75">
                      No judgment. This helps us plan enough time. If things need putting away before we clean, tell us in the next step, because tidying takes extra time.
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
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Priorities
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      What matters most
                      right now?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75">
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
                          Tell us what matters most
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
                          className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}

                    <p className="mt-4 text-[13px] text-charcoal/75">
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
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Frequency
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      How often would you like us to come?
                    </h2>

                    {suggestedService ===
                      "Deep cleaning" && (
                      <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
                        Based on the
                        service, condition,
                        or priorities you
                        selected, deep cleaning may fit better.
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
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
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
                            className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="preferredCleaningTime"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Preferred
                            start time{" "}
                            <span className="font-normal text-charcoal/75">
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
                            className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                        <span className="font-normal text-charcoal/75">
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
                        className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>
                  </section>
                )}

                {/* STEP 8 */}
                {step === 8 && (
                  <section>
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Access &amp;
                      supplies
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Anything we should plan for?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
                      These details help us plan the right hours.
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
                        <div className="mt-5 rounded-md border border-[#d6d1c7] bg-cream p-5">
                          <p className="text-sm font-medium text-charcoal">
                            Apartment
                            access
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            <div>
                              <label
                                htmlFor="floorLevel"
                                className="block text-[13px] text-charcoal/75 mb-2"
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
                                className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                                className="block text-[13px] text-charcoal/75 mb-2"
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
                                className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                      <div className="mt-6 rounded-md border border-[#d6d1c7] bg-cream p-5">
                        <div>
                          <label
                            htmlFor="companyName"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Company or office name{" "}
                            <span className="font-normal text-charcoal/75">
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
                            className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                            <span className="font-normal text-charcoal/75">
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
                            className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                              className="block text-[13px] text-charcoal/75 mb-2"
                            >
                              Floor
                              level{" "}
                              <span className="text-charcoal/75">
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
                              className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                              className="block text-[13px] text-charcoal/75 mb-2"
                            >
                              Elevator{" "}
                              <span className="text-charcoal/75">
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
                              className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                        <span className="font-normal text-charcoal/75">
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
                        <span className="font-normal text-charcoal/75">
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
                        className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />

                      <p className="mt-2 text-[13px] text-charcoal/75 leading-relaxed">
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
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Contact
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      How should we reply?
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75">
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
                        className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                            <span className="font-normal text-charcoal/75">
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
                          className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                            <span className="font-normal text-charcoal/75">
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
                          className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                        />
                      </div>
                    )}
                  </section>
                )}

                {/* STEP 10 */}
                {step === 10 && (
                  <section>
                    <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                      Review
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      Check your request
                    </h2>

                    <p className="mt-2 text-sm text-charcoal/75">
                      Nothing is booked yet. We confirm tasks, date and price with you first.
                    </p>

                    {/* SUGGESTION */}
                    <div className="mt-6 rounded-md border border-[#a9a397] bg-cream p-5">
                      <p className="text-[13px] text-olive font-medium">
                        Our suggestion
                      </p>

                      <p className="mt-1 font-serif text-xl text-charcoal">
                        {suggestedService}
                      </p>

                      {form.service !==
                        "Not sure yet" &&
                        suggestedService !==
                          form.service && (
                          <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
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
                            we may suggest{" "}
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

                      <p className="mt-2 text-[13px] text-charcoal/75 leading-relaxed">
                        We confirm tasks, hours and price before you book.
                      </p>
                    </div>

                    {/* SUMMARY */}
                    <div className="mt-5 rounded-md border border-[#d6d1c7] p-5">
                      <p className="text-sm font-medium text-charcoal mb-2">
                        Your request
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
                        <span className="font-normal text-charcoal/75">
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
                        className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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

                      <p className="mt-2 text-[13px] text-charcoal/75 leading-relaxed">
                        You always get an invoice. You can read about a possible tax reduction for private homes on the{" "}
                        <Link
                          to="/pricing"
                          className="text-olive font-medium hover:text-charcoal"
                        >
                          Prices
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
                        Anything else we should know?{" "}
                        <span className="font-normal text-charcoal/75">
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
                        className="w-full rounded-md border border-[#a9a397] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
                      />
                    </div>

                    {/* LEAD SOURCE — intentionally secondary */}
                    <div className="mt-5 max-w-md">
                      <label
                        htmlFor="leadSource"
                        className="block text-[13px] font-medium text-charcoal/75 mb-2"
                      >
                        How did you find us?{" "}
                        <span className="font-normal text-charcoal/75">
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
                        className="w-full rounded-md border border-[#a9a397] bg-white px-4 py-2.5 text-sm text-charcoal/75 focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                          className="block text-[13px] font-medium text-charcoal/75 mb-2"
                        >
                          Who referred
                          you?{" "}
                          <span className="font-normal text-charcoal/75">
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
                          className="w-full rounded-md border border-[#a9a397] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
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
                          I agree that Ligpit may contact me about this request.
                        </span>
                      </label>

                      {consentError && (
                        <p
                          role="alert"
                          className="mt-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          {consentError}
                        </p>
                      )}
                    </div>
                  </section>
                )}

                {/* NAVIGATION */}
                <div className="mt-9 pt-6 border-t border-[#d6d1c7] flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={
                        previousStep
                      }
                      className="rounded-full border border-[#a9a397] px-5 py-2.5 text-sm font-medium text-charcoal/75 hover:border-olive hover:text-olive transition"
                    >
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step <
                  TOTAL_STEPS ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="rounded-full bg-teal text-white min-h-[50px] px-7 py-3 text-[15px] font-semibold hover:bg-tealdark transition-colors"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={
                        submitting
                      }
                      className="rounded-full bg-teal text-white min-h-[50px] px-7 py-3 text-[15px] font-semibold hover:bg-tealdark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting
                        ? "Sending..."
                        : "Send request"}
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

              <p className="text-[13px] text-charcoal/75 font-medium mb-2">
                Request received
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                Thank you, {form.name}
              </h2>

              <p className="mt-3 max-w-lg mx-auto text-sm sm:text-base text-charcoal/75 leading-relaxed">
                We usually reply within 24 hours. Then we agree on the tasks, hours and price with you.
              </p>

              <div className="mt-6 max-w-md mx-auto rounded-md border border-[#d6d1c7] bg-cream p-5 text-left">
                <p className="text-[13px] text-charcoal/75">
                  Our suggestion
                </p>

                <p className="font-serif text-lg text-charcoal mt-1">
                  {suggestedService}
                </p>

                <p className="mt-2 text-[13px] text-charcoal/75 leading-relaxed">
                  We confirm tasks, hours and price before you book.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* DIRECT CONTACT */}
        <div className="mt-6">
          <p className="text-sm text-charcoal/75 mb-3">
            Prefer to ask something
            directly?
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-teal text-teal px-6 py-2.5 text-sm font-medium hover:bg-teal hover:text-white transition-colors"
          >
            <Icon
              name="whatsapp"
              className="h-4 w-4"
            />
            Message on WhatsApp
          </a>

          <p className="mt-4 text-[13px] text-charcoal/75">
            Or email{" "}
            <a
              href="mailto:hello@ligpit.com"
              className="text-teal underline underline-offset-4 hover:text-charcoal font-medium"
            >
              hello@ligpit.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}