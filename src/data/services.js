// src/data/services.js
//
// Core Ligpit services and optional add-ons.
//
// Short fields are used on overview pages.
// Longer fields are used on individual service detail pages.
//
// Pricing is estimate-based and confirmed before booking.

export const coreServices = [
  {
    id: "home-clean",
    name: "Ligpit Home Clean",
    shortName: "Home Clean",
    tagline: "Regular or one-time home cleaning",
    icon: "home",

    // Overview
    summary:
      "For apartments and homes that need calm, practical cleaning support based on agreed priorities.",

    bullets: [
      "Kitchen and bathroom basics",
      "Floors, dusting, and surfaces",
      "Priority areas agreed first",
    ],

    priceNote:
      "Personal estimate after reviewing your space and priorities",

    // Detail
    fullDescription:
      "Regular or one-time cleaning for apartments and homes, focused on the areas that matter most to you. Priorities are agreed before the session so the available time is used where it counts.",

    includes: [
      "Kitchen surfaces and sink",
      "Bathroom, toilet, shower or bathtub",
      "Dusting, vacuuming, and mopping",
      "Light tidying of agreed priority areas",
    ],

    notIncluded: [
      "Deep oven, fridge, or microwave cleaning (available as add-ons)",
      "Interior window cleaning (available as an add-on)",
      "Heavy decluttering or full reorganizing (see Light Organizing)",
    ],

    prioritiesNote:
      "Before each session, the most important areas are agreed with you and handled first. This keeps expectations clear and focuses the available time on what matters most.",

    pricingExplanation:
      "Every home is different. Ligpit reviews the size, current condition, priorities, and requested tasks before confirming a personal estimate. You will know the estimate before the booking is confirmed.",
  },

  {
    id: "first-reset-clean",
    name: "Ligpit First Reset Clean",
    shortName: "First Reset Clean",
    tagline: "A fresh start for homes that need extra care",
    icon: "sparkles",

    // Overview
    summary:
      "For first sessions, catch-up cleaning, or spaces that need more time before regular maintenance.",

    bullets: [
      "Includes Home Clean basics",
      "Extra time for catch-up areas",
      "Priorities agreed before starting",
    ],

    priceNote:
      "Personal estimate — first reset sessions may take more time than regular maintenance",

    // Detail
    fullDescription:
      "For first visits, catch-up cleaning, or homes that need extra attention before moving into regular maintenance. Clear priorities are agreed first so the areas that matter most are addressed before anything else.",

    goodFitFor: [
      "Catch-up cleaning after a busy period",
      "Areas that have not been cleaned for a while",
      "A first session before regular maintenance",
      "A reset before guests, a move, or a new routine",
    ],

    oneSessionNote:
      "Depending on the condition of the space and the agreed priorities, everything may not fit into one session. Ligpit will communicate this clearly so you can adjust priorities or plan a follow-up if needed.",

    pricingExplanation:
      "First Reset sessions vary depending on the space and the amount of catch-up work required. Ligpit reviews the request first and confirms a personal estimate before booking.",
  },

  {
    id: "office-clean",
    name: "Ligpit Office Clean",
    shortName: "Office Clean",
    tagline: "Reliable cleaning for small offices and workspaces",
    icon: "briefcase",

    // Overview
    summary:
      "For small offices, studios, treatment rooms, coworking rooms, and private workspaces in Berlin.",

    bullets: [
      "Desks, surfaces, and shared areas",
      "Kitchen, bathroom, and floors",
      "Scope agreed in advance",
    ],

    priceNote:
      "Custom quote based on scope, access, frequency, and business requirements",

    // Detail
    fullDescription:
      "Cleaning support for small offices, studios, treatment rooms, coworking rooms, and private workspaces in Berlin. The scope is agreed in advance so the service fits the way the workspace actually operates.",

    includes: [
      "Desks and shared surfaces",
      "Shared kitchen or pantry area",
      "Bathroom cleaning",
      "Floors and general tidying",
      "Trash handling and a general workspace reset",
    ],

    whyQuotedSeparately:
      "Workspaces vary in size, access, working hours, frequency, and operational requirements. Office Clean is therefore reviewed and quoted individually rather than treated the same as a home cleaning session.",

    considerations: [
      "Timing: before office hours, after office hours, or during suitable quiet periods",
      "Access: keys, codes, reception, building rules, and working hours",
      "Frequency: one-time, weekly, or another recurring schedule",
      "Supplies: what cleaning products and equipment are available",
      "Business requirements: insurance, security, or other site-specific needs",
    ],

    pricingExplanation:
      "Office requests are reviewed individually. Share the space size, access, frequency, timing, and any specific requirements, and Ligpit will confirm a custom estimate before booking.",
  },

  {
    id: "light-organizing",
    name: "Ligpit Light Organizing",
    shortName: "Light Organizing",
    tagline: "Calmer systems for everyday spaces",
    icon: "layout-grid",

    // Overview
    summary:
      "For sorting, grouping, folding, arranging, and creating simple systems that are easier to maintain.",

    bullets: [
      "Sorting and grouping",
      "Folding and arranging",
      "Can be combined with cleaning",
    ],

    priceNote:
      "Estimated based on scope and time",

    // Detail
    fullDescription:
      "Practical help for everyday spaces that need better order — sorting, grouping, folding, arranging, and creating simple systems that are easier to use and maintain.",

    whatItIncludes: [
      "Sorting items into useful groups",
      "Grouping similar items in drawers, shelves, or cupboards",
      "Folding and arranging clothing, linens, or other everyday items",
      "Creating simple, low-maintenance systems for daily use",
    ],

    whatItIsNot: [
      "Heavy disposal or large-scale decluttering projects",
      "Renovation or furniture assembly",
      "Professional interior design or styling",
      "Archive management or complex document organization",
    ],

    combinationNote:
      "Light Organizing can be booked on its own or combined with Home Clean or First Reset Clean — for example, organizing a kitchen or wardrobe while other agreed areas are cleaned.",

    pricingExplanation:
      "Light Organizing is estimated according to the scope and the time realistically needed. The estimate is confirmed with you before booking.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// OPTIONAL ADD-ONS
// ─────────────────────────────────────────────────────────────────────────────

export const addOnServices = [
  {
    id: "oven",
    name: "Oven",
    description:
      "Deep cleaning of the oven interior and racks.",
  },

  {
    id: "fridge",
    name: "Fridge",
    description:
      "Interior clean-out and wipe-down of the refrigerator.",
  },

  {
    id: "microwave",
    name: "Microwave",
    description:
      "Interior and exterior cleaning of the microwave.",
  },

  {
    id: "windows",
    name: "Interior Windows",
    description:
      "Interior window cleaning for agreed rooms or areas.",
  },

  {
    id: "balcony",
    name: "Balcony",
    description:
      "Sweeping, wiping, and light tidying of balcony areas.",
  },

  {
    id: "cabinets",
    name: "Inside Cabinets",
    description:
      "Wipe-down and light organizing inside cabinets or drawers.",
  },

  {
    id: "laundry",
    name: "Laundry Folding",
    description:
      "Folding and putting away clean laundry.",
  },

  {
    id: "extra-organizing",
    name: "Extra Organizing Time",
    description:
      "Additional organizing time added to a cleaning or Light Organizing session when agreed in advance.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PRICING PAGE DATA
// ─────────────────────────────────────────────────────────────────────────────

export const pricingInfo = {
  homeClean: {
    label: "Home Clean & First Reset Clean",
    badge: "Personal estimate",
    text:
      "For home cleaning and First Reset sessions, the estimate depends on the size of the space, current condition, priorities, and whether additional catch-up cleaning is needed.",
  },

  officeClean: {
    label: "Ligpit Office Clean",
    badge: "Custom quote",
    text:
      "Office cleaning is quoted separately based on scope, space size, access, supplies, business requirements, cleaning frequency, and preferred cleaning times.",
  },

  addOns: {
    label: "Add-ons",
    badge: "Estimated separately",
    text:
      "Add-ons such as oven, fridge, microwave, interior windows, balcony, inside cabinets, laundry folding, or extra organizing time are estimated separately depending on the task and time required.",
  },
};