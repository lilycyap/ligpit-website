// src/pages/Contact.jsx
//
// NETLIFY FORMS SETUP
// --------------------
// This form is configured for Netlify Forms:
// - <form> has name="ligpit-inquiry", method="POST", data-netlify="true"
// - A hidden input "form-name" matches the form name (required by Netlify)
// - A honeypot field ("bot-field") is included for spam protection
//   (configured via netlify.attributes / data-netlify-honeypot below)
//
// Because this is a client-rendered React app (Vite), Netlify needs a
// static HTML version of this form to detect it at build time. A copy
// of this form's fields is included in /public/forms.html — do not
// delete that file, and keep its fields in sync with this file if you
// add or remove fields.
//
// After deploying to Netlify:
// 1. Go to Site settings → Forms in the Netlify dashboard.
// 2. Set up a notification (Forms → Settings → Form notifications)
//    to send new submissions to hello@ligpit.com.
// 3. Keep /public/forms.html synchronized with every field name in this file.

import { useState } from "react";
import Icon from "../components/Icon";

const FORM_NAME = "ligpit-inquiry";

const countOptions = ["Not sure", "0", "1", "2", "3", "4", "5+"];

const floorOptions = [
  "Ground floor",
  "1st floor",
  "2nd floor",
  "3rd floor",
  "4th floor",
  "5th floor or higher",
  "Not sure / to be confirmed",
];

const elevatorOptions = [
  "Yes, elevator available",
  "No elevator / walk-up",
  "Not sure",
  "Not applicable",
];

const inquiryChatOptions = [
  "Written form is enough",
  "WhatsApp chat preferred",
  "Email exchange preferred",
  "Short call only if needed",
  "Not sure yet",
];

const focusAreaOptions = [
  "Kitchen",
  "Bathroom",
  "Toilet",
  "Living room",
  "Bedroom",
  "Floors",
  "Interior windows",
  "Oven",
  "Fridge",
  "Inside cabinets / drawers",
  "Balcony",
  "Whole apartment",
  "Office / workspace",
];

const priorityOptions = [
  "General cleaning",
  "Deep cleaning / catch-up cleaning",
  "Light organizing / resetting",
  "Dusting surfaces",
  "Kitchen grease",
  "Bathroom kalk / limescale",
  "Vacuuming and mopping floors",
  "Laundry folding",
  "Preparing for guests",
  "Move-in / move-out reset",
  "Recurring maintenance",
  "Not sure yet — I need advice",
];

const chatAppointmentChoices = [
  "WhatsApp chat preferred",
  "Email exchange preferred",
  "Short call only if needed",
];

const sourceOptions = [
  "Facebook — personal profile",
  "Facebook — Ligpit page",
  "Instagram",
  "WhatsApp",
  "Google Search",
  "Referral",
  "Returning client",
  "Other",
];

const petOptions = [
  "No pets",
  "Cat(s)",
  "Dog(s)",
  "Other pets",
  "Prefer to discuss",
];

const invoiceOptions = ["Yes", "No", "Not sure yet"];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [inquiryChatPreference, setInquiryChatPreference] = useState(
    "Written form is enough"
  );
  const [leadSource, setLeadSource] = useState(sourceOptions[0]);
  const [spaceType, setSpaceType] = useState("Home");
  const [invoiceRequired, setInvoiceRequired] = useState("No");

  const showChatAppointmentFields =
    chatAppointmentChoices.includes(inquiryChatPreference);
  const showReferralField = leadSource === "Referral";
  const showOfficeFields = spaceType !== "Home";
  const showInvoiceFields = invoiceRequired === "Yes";

  function encode(data) {
    return Object.keys(data)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
      )
      .join("&");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(false);

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    data.focusAreas = formData.getAll("focusAreas").join(", ");
    data.mainPriorities = formData.getAll("mainPriorities").join(", ");

    if (!showChatAppointmentFields) {
      data.preferredChatDate = "";
      data.preferredChatTime = "";
      data.chatTimingNotes = "";
    }

    if (!showReferralField) data.referredBy = "";

    if (!showOfficeFields) {
      data.officeTiming = "";
      data.companyName = "";
    }

    if (!showInvoiceFields) {
      data.billingName = "";
      data.billingAddress = "";
      data.vatId = "";
    }

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": FORM_NAME, ...data }),
      });

      // Track a Meta Lead only after the Netlify form submission succeeds.
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("track", "Lead");
      }

      setSubmitted(true);
    } catch (err) {
      setError(true);
    }
  }

  return (
    <div className="bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            Get in touch
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Request Availability
          </h1>
          <p className="mt-3 text-sm sm:text-base text-charcoal/70">
            Tell Lily a little about your home, office, or workspace. Booking
            is not instant — every inquiry is reviewed personally so the scope,
            priorities, and estimate are clear before confirming.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/15 p-5 sm:p-8 lg:p-10 mb-8">
          {submitted ? (
            <div className="text-center py-10">
              <h2 className="font-serif text-2xl text-charcoal mb-2">
                Thank you
              </h2>
              <p className="text-charcoal/70">
                Thank you — your inquiry has been received. Lily will review the
                details and get back to you personally.
              </p>
            </div>
          ) : (
            <form
              name={FORM_NAME}
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Required for Netlify Forms */}
              <input type="hidden" name="form-name" value={FORM_NAME} />

              {/* Honeypot field — hidden from real users */}
              <p className="hidden">
                <label>
                  Don&apos;t fill this out if you&apos;re human:
                  <input name="bot-field" />
                </label>
              </p>

              {error && (
                <p className="text-sm text-red-600">
                  Something went wrong sending your inquiry. Please try again,
                  or message via WhatsApp instead.
                </p>
              )}

              {/* ── Contact details ─────────────────────────────── */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                />
              </div>

              {/* ── Contact preferences ──────────────────────────── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="preferredContactMethod"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Preferred contact method
                  </label>
                  <select
                    id="preferredContactMethod"
                    name="preferredContactMethod"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    <option>WhatsApp text</option>
                    <option>WhatsApp call</option>
                    <option>Email</option>
                    <option>Phone call</option>
                    <option>No preference</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferredContactTime"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Preferred contact time
                  </label>
                  <select
                    id="preferredContactTime"
                    name="preferredContactTime"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                    <option>Flexible</option>
                  </select>
                </div>
              </div>

              {/* ── Inquiry source ────────────────────────────────── */}
              <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                <legend className="px-2 text-sm font-medium text-charcoal">
                  How did you hear about Ligpit?
                </legend>

                <div>
                  <label
                    htmlFor="leadSource"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Source
                  </label>
                  <select
                    id="leadSource"
                    name="leadSource"
                    value={leadSource}
                    onChange={(e) => setLeadSource(e.target.value)}
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    {sourceOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {showReferralField && (
                  <div className="mt-4">
                    <label
                      htmlFor="referredBy"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Who referred you?
                    </label>
                    <input
                      id="referredBy"
                      name="referredBy"
                      type="text"
                      placeholder="Name of the person who referred you"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                    />
                  </div>
                )}
              </fieldset>

              {/* ── Inquiry chat preference ──────────────────────── */}
              <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                <legend className="px-2 text-sm font-medium text-charcoal">
                  Inquiry chat preference
                </legend>

                <p className="text-xs text-charcoal/60 mb-4">
                  This is for inquiry and planning only. Cleaning sessions are
                  confirmed separately after Lily reviews the details.
                </p>

                <div>
                  <label
                    htmlFor="inquiryChatPreference"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Would you like a short inquiry chat?
                  </label>
                  <select
                    id="inquiryChatPreference"
                    name="inquiryChatPreference"
                    value={inquiryChatPreference}
                    onChange={(e) => setInquiryChatPreference(e.target.value)}
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    {inquiryChatOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {showChatAppointmentFields && (
                  <div className="mt-5 rounded-xl border border-olive/10 bg-white/70 p-4">
                    <p className="text-sm font-medium text-charcoal mb-1">
                      Preferred inquiry chat date and time
                    </p>
                    <p className="text-xs text-charcoal/60 mb-4">
                      Select a preferred date and time for your inquiry chat.
                      This is a request only and will be confirmed personally.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="preferredChatDate"
                          className="block text-sm font-medium text-charcoal mb-1"
                        >
                          Preferred chat date
                        </label>
                        <input
                          id="preferredChatDate"
                          name="preferredChatDate"
                          type="date"
                          className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="preferredChatTime"
                          className="block text-sm font-medium text-charcoal mb-1"
                        >
                          Preferred chat time
                        </label>
                        <input
                          id="preferredChatTime"
                          name="preferredChatTime"
                          type="time"
                          className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="chatTimingNotes"
                        className="block text-sm font-medium text-charcoal mb-1"
                      >
                        Other chat timing notes
                      </label>
                      <input
                        id="chatTimingNotes"
                        name="chatTimingNotes"
                        type="text"
                        placeholder="e.g. weekday evening, flexible, after 18:00"
                        className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                      />
                    </div>
                  </div>
                )}
              </fieldset>

              <div>
                <label
                  htmlFor="area"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  Berlin area or neighborhood
                </label>
                <input
                  id="area"
                  name="area"
                  type="text"
                  placeholder="e.g. Neukölln, Kreuzberg"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                />
              </div>

              {/* ── Location / travel screening ──────────────────── */}
              <div>
                <label
                  htmlFor="locationFit"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  Location / travel fit
                </label>
                <select
                  id="locationFit"
                  name="locationFit"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                >
                  <option>Near Hermannplatz</option>
                  <option>
                    Within easy reach of Hermannplatz by public transport
                  </option>
                  <option>Further within Berlin</option>
                  <option>Outside Berlin</option>
                  <option>Not sure</option>
                </select>
                <p className="mt-1 text-xs text-charcoal/50">
                  Ligpit is based around the Hermannplatz area. For locations
                  further away, difficult to access, or requiring extra travel
                  time, a travel/access fee may apply and will be included in
                  the estimate before confirmation.
                </p>
              </div>

              {/* ── Service & space details ─────────────────────── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Service needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    <option>Ligpit Home Clean</option>
                    <option>Ligpit First Reset Clean</option>
                    <option>Ligpit Office Clean</option>
                    <option>Ligpit Light Organizing</option>
                    <option>Add-ons</option>
                    <option>Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="spaceType"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Is this for a home or office?
                  </label>
                  <select
                    id="spaceType"
                    name="spaceType"
                    value={spaceType}
                    onChange={(e) => setSpaceType(e.target.value)}
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    <option>Home</option>
                    <option>Office</option>
                    <option>Studio / treatment room</option>
                    <option>Coworking room</option>
                    <option>Other workspace</option>
                  </select>
                </div>
              </div>

              {/* ── Space size and access ───────────────────────── */}
              <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                <legend className="px-2 text-sm font-medium text-charcoal">
                  Space details
                </legend>

                <p className="text-xs text-charcoal/60 mb-4">
                  Select what applies. Estimates are easier when the number of
                  rooms and building access are clear.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label
                      htmlFor="bedrooms"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Bedrooms
                    </label>
                    <select
                      id="bedrooms"
                      name="bedrooms"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {countOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bathrooms"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Bathrooms
                    </label>
                    <select
                      id="bathrooms"
                      name="bathrooms"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {countOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="toilets"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Separate toilets
                    </label>
                    <select
                      id="toilets"
                      name="toilets"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {countOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="kitchens"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Kitchens
                    </label>
                    <select
                      id="kitchens"
                      name="kitchens"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {countOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="livingRooms"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Living rooms
                    </label>
                    <select
                      id="livingRooms"
                      name="livingRooms"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {countOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="balconies"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Balconies
                    </label>
                    <select
                      id="balconies"
                      name="balconies"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {countOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="floorLevel"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Floor level
                    </label>
                    <select
                      id="floorLevel"
                      name="floorLevel"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {floorOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="elevator"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Elevator
                    </label>
                    <select
                      id="elevator"
                      name="elevator"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {elevatorOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="size"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Approximate size, if known
                  </label>
                  <input
                    id="size"
                    name="size"
                    type="text"
                    placeholder="e.g. 60 m², 2-room apartment, small office"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                </div>
              </fieldset>

              {/* ── Household and access considerations ──────────── */}
              <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                <legend className="px-2 text-sm font-medium text-charcoal">
                  Household and access considerations
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="pets"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Pets
                    </label>
                    <select
                      id="pets"
                      name="pets"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      {petOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="parkingAccess"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Parking / loading access
                    </label>
                    <select
                      id="parkingAccess"
                      name="parkingAccess"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                    >
                      <option>Not needed / public transport access</option>
                      <option>Street parking nearby</option>
                      <option>Paid parking nearby</option>
                      <option>Private parking or loading access available</option>
                      <option>Not sure</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="accessConsiderations"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Access or household considerations
                  </label>
                  <textarea
                    id="accessConsiderations"
                    name="accessConsiderations"
                    rows={3}
                    placeholder="e.g. call on arrival, baby sleeping, pet instructions, shoes off"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                  <p className="mt-1 text-xs text-charcoal/50">
                    Please do not enter door codes, key locations, or other sensitive
                    security details here. These can be shared privately after booking.
                  </p>
                </div>
              </fieldset>

              {/* ── Preferred cleaning session date and time ─────── */}
              <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                <legend className="px-2 text-sm font-medium text-charcoal">
                  Preferred cleaning session date and time
                </legend>

                <p className="text-xs text-charcoal/60 mb-4">
                  Select your preferred date and start time for the cleaning
                  session. This is not an automatic booking. Final availability,
                  scope, and estimate are confirmed personally.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="preferredCleaningDate"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Preferred cleaning date
                    </label>
                    <input
                      id="preferredCleaningDate"
                      name="preferredCleaningDate"
                      type="date"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredCleaningTime"
                      className="block text-sm font-medium text-charcoal mb-1"
                    >
                      Preferred cleaning start time
                    </label>
                    <input
                      id="preferredCleaningTime"
                      name="preferredCleaningTime"
                      type="time"
                      className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="cleaningTimingNotes"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Other cleaning timing notes
                  </label>
                  <input
                    id="cleaningTimingNotes"
                    name="cleaningTimingNotes"
                    type="text"
                    placeholder="e.g. next week, weekday mornings, flexible"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                </div>
              </fieldset>

              {showOfficeFields && (
                <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                  <legend className="px-2 text-sm font-medium text-charcoal">
                    Office / workspace details
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-sm font-medium text-charcoal mb-1"
                      >
                        Company or workspace name
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="officeTiming"
                        className="block text-sm font-medium text-charcoal mb-1"
                      >
                        Preferred cleaning time
                      </label>
                      <select
                        id="officeTiming"
                        name="officeTiming"
                        className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                      >
                        <option>Before office hours</option>
                        <option>After office hours</option>
                        <option>During office hours, only if quiet or empty</option>
                        <option>Flexible / to be discussed</option>
                      </select>
                    </div>
                  </div>
                </fieldset>
              )}

              <div>
                <label
                  htmlFor="frequency"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  One-time, first reset, or regular support
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                >
                  <option>One-time</option>
                  <option>First reset</option>
                  <option>Weekly</option>
                  <option>Biweekly</option>
                  <option>Monthly</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              {/* ── Focus areas ─────────────────────────────────── */}
              <fieldset>
                <legend className="block text-sm font-medium text-charcoal mb-2">
                  Space or area to focus on
                </legend>

                <p className="text-xs text-charcoal/60 mb-3">
                  Check all that apply.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {focusAreaOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-start gap-3 rounded-xl border border-olive/15 bg-cream/40 px-4 py-3 text-sm text-charcoal/80"
                    >
                      <input
                        type="checkbox"
                        name="focusAreas"
                        value={option}
                        className="mt-0.5 accent-olive"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="focusAreasOther"
                    className="block text-xs font-medium text-charcoal/70 mb-1"
                  >
                    Other area or detail
                  </label>
                  <input
                    id="focusAreasOther"
                    name="focusAreasOther"
                    type="text"
                    placeholder="e.g. hallway, storage room, special area"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                </div>
              </fieldset>

              {/* ── Main priorities ─────────────────────────────── */}
              <fieldset>
                <legend className="block text-sm font-medium text-charcoal mb-2">
                  Main priorities
                </legend>

                <p className="text-xs text-charcoal/60 mb-3">
                  Check all that apply.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {priorityOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-start gap-3 rounded-xl border border-olive/15 bg-cream/40 px-4 py-3 text-sm text-charcoal/80"
                    >
                      <input
                        type="checkbox"
                        name="mainPriorities"
                        value={option}
                        className="mt-0.5 accent-olive"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="mainPrioritiesOther"
                    className="block text-xs font-medium text-charcoal/70 mb-1"
                  >
                    Other priority or detail
                  </label>
                  <textarea
                    id="mainPrioritiesOther"
                    name="mainPrioritiesOther"
                    rows={3}
                    placeholder="What matters most for this session?"
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                  />
                </div>
              </fieldset>

              {/* ── Supplies ─────────────────────────────────────── */}
              <div>
                <label
                  htmlFor="supplies"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  Do you have basic cleaning supplies and equipment available?
                </label>
                <select
                  id="supplies"
                  name="supplies"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                >
                  <option>Yes</option>
                  <option>No</option>
                  <option>Not sure</option>
                </select>
              </div>

              {/* ── Invoice details ─────────────────────────────── */}
              <fieldset className="rounded-2xl border border-olive/15 bg-cream/30 p-5">
                <legend className="px-2 text-sm font-medium text-charcoal">
                  Invoice
                </legend>

                <div>
                  <label
                    htmlFor="invoiceRequired"
                    className="block text-sm font-medium text-charcoal mb-1"
                  >
                    Do you require an invoice?
                  </label>
                  <select
                    id="invoiceRequired"
                    name="invoiceRequired"
                    value={invoiceRequired}
                    onChange={(e) => setInvoiceRequired(e.target.value)}
                    className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                  >
                    {invoiceOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {showInvoiceFields && (
                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="billingName"
                        className="block text-sm font-medium text-charcoal mb-1"
                      >
                        Billing name or company
                      </label>
                      <input
                        id="billingName"
                        name="billingName"
                        type="text"
                        className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="billingAddress"
                        className="block text-sm font-medium text-charcoal mb-1"
                      >
                        Billing address
                      </label>
                      <textarea
                        id="billingAddress"
                        name="billingAddress"
                        rows={3}
                        className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="vatId"
                        className="block text-sm font-medium text-charcoal mb-1"
                      >
                        VAT ID, if applicable
                      </label>
                      <input
                        id="vatId"
                        name="vatId"
                        type="text"
                        className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                      />
                    </div>
                  </div>
                )}
              </fieldset>

              {/* ── Photo/video consent ──────────────────────────── */}
              <fieldset>
                <legend className="block text-sm font-medium text-charcoal mb-2">
                  Photo/video consent
                </legend>
                <div className="space-y-2">
                  {[
                    "Internal records only",
                    "Photos/videos may be used for marketing without personal or identifying details",
                    "Photos only for internal records",
                    "No photos/videos",
                  ].map((option, idx) => (
                    <label
                      key={option}
                      className="flex items-start gap-3 text-sm text-charcoal/80"
                    >
                      <input
                        type="radio"
                        name="photoConsent"
                        value={option}
                        defaultChecked={idx === 0}
                        className="mt-0.5 accent-olive"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* ── Share space photos for booking ───────────────── */}
              <div>
                <label
                  htmlFor="shareSpacePhotos"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  Would you be open to sharing photos or videos of your space
                  later if needed?
                </label>
                <select
                  id="shareSpacePhotos"
                  name="shareSpacePhotos"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40 bg-white"
                >
                  <option>Yes, by WhatsApp</option>
                  <option>Yes, by email</option>
                  <option>No, I prefer not to share photos/videos</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              {/* ── Message ──────────────────────────────────────── */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-charcoal mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Anything else you'd like Lily to know?"
                  className="w-full rounded-lg border border-olive/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/40"
                />
              </div>

              {/* ── Consent checkbox ─────────────────────────────── */}
              <label className="flex items-start gap-3 text-sm text-charcoal/80">
                <input
                  type="checkbox"
                  name="contactConsent"
                  required
                  className="mt-0.5 accent-olive"
                />
                <span>I agree to be contacted about my inquiry.</span>
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-cream px-6 py-3 text-sm font-medium hover:bg-olive transition-colors"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>

        <div className="text-center">
          <p className="text-sm text-charcoal/60 mb-3">
            Prefer to message directly?
          </p>

          <a
            href="https://wa.me/4915158845018"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-olive text-olive px-6 py-2.5 text-sm font-medium hover:bg-olive hover:text-cream transition-colors"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            Request via WhatsApp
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
                <Icon name="instagram" className="h-5 w-5" />
              </a>

              <a
                href="https://www.facebook.com/ligpit.berlin/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ligpit on Facebook"
                className="text-charcoal/50 hover:text-olive transition-colors"
              >
                <Icon name="facebook" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}