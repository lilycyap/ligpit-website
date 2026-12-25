// src/data/services.js
// Names and short descriptions are the same as on the homepage (homepage/en.html).
// If you change one here, change it there too. Prices are in src/data/site.js.

export const coreServices = [
  {
    id: "one-time-clean",
    shortName: "One-time cleaning",
    tagline: "A hand when you need it",
    summary: "Kitchen, bathroom, floors and surfaces, when you need help once. No fixed schedule.",
    fullDescription: "We agree with you on what matters most and start there. After the visit there is nothing to cancel.",
    includes: [
      "Kitchen surfaces and sink",
      "Bathroom, toilet, shower or bathtub",
      "Dusting, vacuuming and mopping",
    ],
    notIncluded: [
      "Tidying before we clean. Tell us if you want it, and we'll plan extra time",
      "Oven, fridge, microwave, inside windows and balcony. You can add them as extras",
      "Catching up after a long time. See Deep cleaning",
    ],
    pricingExplanation: "The hours depend on the size and condition of your space and the tasks you choose. We confirm the hours and price before you book.",
  },
  {
    id: "first-reset-clean",
    shortName: "Deep cleaning",
    tagline: "A fresh start for your space",
    summary: "More time for a space that needs catching up.",
    fullDescription: "A longer visit with more time for the areas that have been waiting. We agree on what comes first, so the most important things get done.",
    goodFitFor: [
      "Areas that have not been cleaned for a while",
      "Catching up after a busy time",
      "Getting ready for guests or visitors",
    ],
    oneSessionNote: "Sometimes not everything fits into one visit. We tell you early, so you can choose what comes first or plan a second visit.",
    pricingExplanation: "The hours depend on the size of your space and how much catching up it needs. Longer cleans are split into two visits. We confirm the hours and price before you book.",
  },
  {
    id: "move-out-clean",
    shortName: "Move-out cleaning",
    tagline: "Before you hand back the keys",
    summary: "For empty apartments before the handover. Trash removal and heavy carrying are not included.",
    fullDescription: "We agree on the tasks with you first, so you know what will be done.",
    includes: [
      "Kitchen surfaces and sink",
      "Bathroom, toilet, shower or bathtub",
      "Dusting, vacuuming and mopping",
    ],
    notIncluded: [
      "Trash removal, bulky waste or heavy carrying",
      "Repairs, painting or renovation",
      "A guarantee that your deposit is returned",
    ],
    pricingExplanation: "The hours depend on the size and condition of the apartment. Longer cleans are split into two visits. We confirm the hours and price before you book.",
  },
  {
    id: "office-clean",
    shortName: "Office cleaning",
    tagline: "A clean place to work",
    summary: "Desks, kitchen, bathrooms, floors and trash. Your quote depends on size, access and timing.",
    fullDescription: "For small offices, studios, treatment rooms and coworking rooms in Berlin. We agree on a checklist with you, so everyone knows what will be done.",
    includes: ["Desks and shared surfaces", "Kitchen", "Bathrooms", "Floors", "Emptying the trash"],
    considerations: [
      "Size: how many rooms, bathrooms and kitchens",
      "Access: keys, codes, reception and building rules",
      "Timing: before, during or after office hours",
      "Supplies: which products and equipment you have",
    ],
    pricingExplanation: "Every office is different, so we check your request and then send you a quote. Deep cleaning takes about twice as long as a normal clean and has a separate price. We confirm the hours and price before you book.",
  },
  {
    id: "light-organizing",
    shortName: "Light organizing",
    tagline: "A place for everyday things",
    summary: "Sorting, folding and putting things away in the areas you choose. On its own or together with cleaning.",
    fullDescription: "We sort, group and put away everyday things with you, so they are easier to find and easier to keep in order.",
    whatItIncludes: [
      "Sorting everyday things into groups",
      "Arranging drawers, shelves and cabinets",
      "Folding clothes and linens",
      "Simple systems that are easy to keep",
    ],
    whatItIsNot: [
      "Trash removal, bulky waste or heavy carrying",
      "Renovation or furniture assembly",
      "Interior design or styling",
      "Sorting documents or archives",
    ],
    combinationNote: "For example, we organize the wardrobe and then clean the bedroom. Tell us what you want, and we'll plan time for both.",
    pricingExplanation: "The hours depend on the areas you choose and how much there is to sort. We confirm the hours and price before you book.",
  },
  {
    id: "home-clean",
    shortName: "Regular cleaning",
    tagline: "Weekly or every two weeks",
    summary: "We have no free regular places right now. Join the waiting list, and we'll contact you when a place opens.",
    fullDescription: "We only take on as many regular clients as we can look after well. Send us your request, and we'll put you on the list. It costs nothing, and you can say no at any time.",
    includes: ["Kitchen surfaces and sink", "Bathroom, toilet, shower or bathtub", "Dusting, vacuuming and mopping"],
    pricingExplanation: "When a place opens, we agree on the tasks, hours and price with you first. Do you need help sooner? Request one-time cleaning.",
  },
];

export const addOnServices = [
  { id: "oven", name: "Oven", description: "The inside of the oven and the racks." },
  { id: "fridge", name: "Fridge", description: "The inside of the fridge, shelves and drawers." },
  { id: "microwave", name: "Microwave", description: "Inside and outside." },
  { id: "windows", name: "Inside windows", description: "The inside of the windows in the rooms you choose, where we can reach them safely." },
  { id: "balcony", name: "Balcony", description: "Sweeping and wiping." },
  { id: "cabinets", name: "Inside cabinets", description: "Wiping the inside of cabinets and drawers." },
  { id: "laundry", name: "Folding laundry", description: "Folding clean laundry and putting it away." },
  { id: "extra-organizing", name: "Tidying", description: "Putting things away before we clean, so floors and surfaces are clear." },
];
