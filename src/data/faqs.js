// src/data/faqs.js
//
// FAQ content for Ligpit.
// Keep answers concise and practical.
// The FAQ page supports category filtering and keyword search.

export const faqCategories = [
  "Booking & Availability",
  "Services & Scope",
  "Pricing, Invoices & Payment",
  "Office Cleaning",
  "Supplies & Equipment",
  "Privacy & Trust",
  "Changes, Safety & Limits",
];

export const faqs = [
  // ==========================================================================
  // BOOKING & AVAILABILITY
  // ==========================================================================
  {
    category: "Booking & Availability",
    question: "How do I request a session?",
    answer:
      "Send an inquiry through the website or WhatsApp. Ligpit reviews your space, priorities, preferred timing, and any practical details before confirming availability and an estimate.",
  },
  {
    category: "Booking & Availability",
    question: "Is booking instant?",
    answer:
      "No. Your inquiry is a request first. Availability, scope, timing, and the estimate are reviewed before a session is confirmed.",
  },
  {
    category: "Booking & Availability",
    question: "How quickly will I receive a reply?",
    answer:
      "Ligpit aims to reply as soon as possible, usually within 1–2 business days. If your request is time-sensitive, include your preferred date or timing in the inquiry.",
  },
  {
    category: "Booking & Availability",
    question: "What areas of Berlin do you serve?",
    answer:
      "Ligpit serves homes and workspaces in Berlin. Travel time, route practicality, location, and access are reviewed before availability is confirmed, so please include your postal code or area in your inquiry.",
  },
  {
    category: "Booking & Availability",
    question: "Can I request recurring cleaning?",
    answer:
      "Yes. Recurring cleaning may be available depending on location, schedule, and the needs of the space. A first session can help establish realistic priorities and maintenance needs.",
  },
  {
    category: "Booking & Availability",
    question: "Can we discuss my inquiry by phone or WhatsApp call?",
    answer:
      "Yes. If a short call would help clarify the space, priorities, access, timing, or office requirements, this can be arranged after the initial inquiry. Written communication is also completely fine.",
  },
  {
    category: "Booking & Availability",
    question: "Do you work on weekends?",
    answer:
      "Weekend availability may be possible depending on the schedule and location. Include your preferred date or timing when sending your request.",
  },

  // ==========================================================================
  // SERVICES & SCOPE
  // ==========================================================================
  {
    category: "Services & Scope",
    question: "What services does Ligpit offer?",
    answer:
      "Ligpit offers Home Clean, First Reset Clean, Office Clean, Light Organizing, and selected add-ons such as oven, fridge, microwave, interior windows, balcony, inside cabinets, laundry folding, and extra organizing time.",
  },
  {
    category: "Services & Scope",
    question: "What is the difference between Home Clean and First Reset Clean?",
    answer:
      "Home Clean is generally suited to spaces that are already manageable and need regular or one-time cleaning. First Reset Clean is intended for first visits, catch-up cleaning, or spaces that need more time and attention before regular maintenance.",
  },
  {
    category: "Services & Scope",
    question: "What happens if everything does not fit into the planned time?",
    answer:
      "Priorities are agreed first so the most important areas are handled before lower-priority tasks. If more time is realistically needed, Ligpit will discuss the options with you before extending the scope or planning a follow-up.",
  },
  {
    category: "Services & Scope",
    question: "Can I combine cleaning and Light Organizing?",
    answer:
      "Yes. Light Organizing can be requested on its own or combined with cleaning when the scope and available time make sense.",
  },
  {
    category: "Services & Scope",
    question: "What add-ons are available?",
    answer:
      "Depending on the main service and the space, add-ons can include oven, fridge, microwave, interior windows, balcony, inside cabinets, laundry folding, or extra organizing time. Add-ons should be requested in advance so enough time can be considered.",
  },
  {
    category: "Services & Scope",
    question: "Do you clean windows?",
    answer:
      "Interior window cleaning may be available as an add-on depending on the type of window, safe access, scope, and time needed. High-risk or unsafe window cleaning is not accepted.",
  },
  {
    category: "Services & Scope",
    question: "What if the service I need is not listed?",
    answer:
      "You can still describe what you need in the inquiry. Ligpit will review whether it fits within the cleaning and light organizing scope and will tell you before booking if specialist support would be more appropriate.",
  },
  {
    category: "Services & Scope",
    question: "Do I need to tidy up before the session?",
    answer:
      "No perfect preparation is expected. If possible, keep important documents, valuables, medications, and sensitive personal items safely aside. The session will focus on the priorities agreed with you.",
  },
  {
    category: "Services & Scope",
    question: "How long does a session usually take?",
    answer:
      "There is no single standard duration. The time depends on the size and condition of the space, access, agreed priorities, service type, and any add-ons. The expected time is considered when your estimate is prepared.",
  },

  // ==========================================================================
  // PRICING, INVOICES & PAYMENT
  // ==========================================================================
  {
    category: "Pricing, Invoices & Payment",
    question: "Why are fixed prices not listed publicly?",
    answer:
      "Every request is different. Ligpit reviews the space, condition, priorities, travel, access, service type, frequency, supplies, add-ons, and time realistically needed before confirming an estimate.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "Will I know the estimate before booking?",
    answer:
      "Yes. The estimate is confirmed before your session is booked.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "What affects my estimate?",
    answer:
      "The main factors are location and travel, access, space size and condition, agreed scope and extras, frequency and preferred timing, and any relevant supplies or special requirements.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "Do travel distance, stairs, or lack of an elevator matter?",
    answer:
      "They can. Travel time, route practicality, floor level, stairs, elevator availability, building access, and equipment that needs to be carried help determine whether the request is practical and how much time should be allowed. They do not automatically mean a surcharge.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "Can Ligpit issue an invoice?",
    answer:
      "Yes. Ligpit can issue an invoice for completed cleaning and organizing services.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "Can home cleaning qualify for a tax benefit in Germany?",
    answer:
      "Qualifying household-related services may be eligible for a German income-tax reduction under §35a EStG. In qualifying cases, the reduction can be 20% of eligible costs up to the statutory annual limit of €4,000. An invoice and payment to the service provider's account are required. Eligibility depends on your individual tax situation, so please check with your tax adviser or Finanzamt if you are unsure.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "How can I pay?",
    answer:
      "Payment is normally made after the session by bank transfer or cash unless another arrangement is agreed. If you intend to claim a possible §35a household-services tax benefit, use a qualifying cashless payment to the service provider's account rather than cash.",
  },
  {
    category: "Pricing, Invoices & Payment",
    question: "Are add-ons included in the estimate automatically?",
    answer:
      "No. Requested add-ons are reviewed separately and should be mentioned before booking so the scope and time can be included in the estimate.",
  },

  // ==========================================================================
  // OFFICE CLEANING
  // ==========================================================================
  {
    category: "Office Cleaning",
    question: "What types of workplaces does Ligpit clean?",
    answer:
      "Ligpit Office Clean is intended for small offices, studios, treatment rooms, coworking rooms, and private workspaces in Berlin.",
  },
  {
    category: "Office Cleaning",
    question: "What can Office Clean include?",
    answer:
      "Depending on the agreed scope, Office Clean can include desks and shared surfaces, kitchen or pantry areas, bathrooms, floors, trash handling, and a general workspace reset.",
  },
  {
    category: "Office Cleaning",
    question: "Why is Office Clean quoted separately?",
    answer:
      "Workspaces can have different access arrangements, cleaning schedules, security requirements, supplies, insurance considerations, frequency, and operational needs. The request is therefore reviewed individually.",
  },
  {
    category: "Office Cleaning",
    question: "Can cleaning happen outside normal office hours?",
    answer:
      "Potentially, yes. Timing depends on location, access, safety, building rules, and availability. Before-hours, after-hours, or suitable quiet periods can be discussed.",
  },
  {
    category: "Office Cleaning",
    question: "Can routine shared-area tasks be included?",
    answer:
      "Yes, when agreed in the scope. Depending on the workplace, this may include shared kitchen surfaces, dishwasher loading or unloading, light coffee-machine care, or refilling basic supplies provided by the client.",
  },

  // ==========================================================================
  // SUPPLIES & EQUIPMENT
  // ==========================================================================
  {
    category: "Supplies & Equipment",
    question: "Do I need to provide cleaning supplies and equipment?",
    answer:
      "Clients usually provide the basic products and equipment needed for their space, such as a vacuum, mop, cloths, and standard cleaning products, unless another arrangement is agreed in advance.",
  },
  {
    category: "Supplies & Equipment",
    question: "What if I do not have the right supplies?",
    answer:
      "Mention this in your inquiry. Ligpit can clarify what will be needed before the session and whether another arrangement is practical.",
  },
  {
    category: "Supplies & Equipment",
    question: "Why are client-provided products usually preferred?",
    answer:
      "Homes and workplaces can have different surfaces, sensitivities, preferences, and product requirements. Using products intended for your own space helps reduce the risk of product mismatch or surface damage.",
  },

  // ==========================================================================
  // PRIVACY & TRUST
  // ==========================================================================
  {
    category: "Privacy & Trust",
    question: "Do you take before-and-after photos or videos?",
    answer:
      "Only with permission. Photos or videos are not shared publicly without explicit approval.",
  },
  {
    category: "Privacy & Trust",
    question: "Can I send photos of my space before booking?",
    answer:
      "Yes, if you are comfortable doing so. Photos can help clarify the condition, priorities, and scope. Please avoid including faces, children, personal documents, valuables, or other sensitive information whenever possible.",
  },
  {
    category: "Privacy & Trust",
    question: "Can I upload photos directly through the website?",
    answer:
      "Not currently. If photos are helpful, they can be shared after the initial inquiry by WhatsApp or email.",
  },
  {
    category: "Privacy & Trust",
    question: "Can I stay home while the cleaning is happening?",
    answer:
      "Yes. You can remain in the space during the session. Some clients prefer to explain priorities at the beginning and then continue with their day.",
  },
  {
    category: "Privacy & Trust",
    question: "Will anything be thrown away or reorganized without asking me?",
    answer:
      "No. Items are not intentionally discarded or substantially reorganized without your agreement.",
  },
  {
    category: "Privacy & Trust",
    question: "How is my privacy handled?",
    answer:
      "Homes, workspaces, belongings, access details, and information shared during an inquiry are treated with care and discretion. Public photos or identifying details are not shared without permission.",
  },
  {
    category: "Privacy & Trust",
    question: "What if I feel embarrassed about the condition of my space?",
    answer:
      "You do not need to present a perfect space. Ligpit focuses on practical support, agreed priorities, and respectful service rather than judgment.",
  },

  // ==========================================================================
  // CHANGES, SAFETY & LIMITS
  // ==========================================================================
  {
    category: "Changes, Safety & Limits",
    question: "What if I need to cancel or reschedule?",
    answer:
      "Please tell Ligpit as early as possible if your plans change. Any applicable cancellation or rescheduling terms will be communicated before the booking is confirmed.",
  },
  {
    category: "Changes, Safety & Limits",
    question: "What happens after the session?",
    answer:
      "You can share feedback, clarify anything about the completed work, and discuss whether a follow-up or recurring service would be useful.",
  },
  {
    category: "Changes, Safety & Limits",
    question: "Is Ligpit insured?",
    answer:
      "Ligpit holds business liability insurance. Coverage is subject to the terms of the policy, and further information can be provided when relevant.",
  },
  {
    category: "Changes, Safety & Limits",
    question: "Do you handle pest control, mold, hazardous waste, or biohazards?",
    answer:
      "No. Ligpit does not provide pest control, mold remediation, hazardous-waste handling, biohazard cleaning, or work in unsafe conditions. Specialist services should be used for these situations.",
  },
  {
    category: "Changes, Safety & Limits",
    question: "Do you clean high-risk or unsafe areas?",
    answer:
      "No. Work depends on safe access, appropriate equipment, and reasonable working conditions. High-risk exterior windows, unsafe heights, or tasks requiring specialist equipment are not accepted.",
  },
  {
    category: "Changes, Safety & Limits",
    question: "Do you provide childcare, medical care, or pet care?",
    answer:
      "No. Ligpit provides cleaning and light organizing support. Childcare, medical care, and pet-care services are outside the service scope.",
  },
];