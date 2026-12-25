// Shared facts for all pages. The homepage keeps its own copy in homepage/en.html and homepage/de.html.
export const PHONE = "4915158845018";
export const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
export const HELLO = "Hi Ligpit, I'd like to ask about cleaning.";

// Change NOW to "open", "limited" or "full" (also in homepage/en.html and homepage/de.html)
const NOW = "limited";
export const STATUS = {
  open: "We have space for new clients. Tell us which day suits you.",
  limited: "We have limited space for new clients right now. Send a request, and we'll tell you the earliest date we can offer.",
  full: "We're fully booked for new clients right now. Leave a request, and we'll contact you when a place opens.",
}[NOW];

export const HOME_SIZES = ["Studio / 1 room", "2 rooms", "3 rooms"];
export const OFFICE_SIZES = ["Up to 100 m²", "100–200 m²", "200–400 m²"];
// hours: [from, to] for small, medium and large. One number means "from".
export const RATES = [
  { id: "one-time-clean", name: "One-time", rate: 30, hours: [[3, 3], [3, 4], [4, 5]] },
  { id: "first-reset-clean", name: "Deep", rate: 35, hours: [[4, 6], [6, 8], [8]] },
  { id: "move-out-clean", name: "Move-out", rate: 35, hours: [[5, 6], [6, 8], [8, 10]] },
  { id: "office-clean", name: "Office", rate: 30, hours: [[3, 3], [3, 4], [5, 8]], office: true },
];
export const PRICE = {
  "home-clean": "waiting list",
  "one-time-clean": "€30 per hour",
  "first-reset-clean": "€35 per hour",
  "move-out-clean": "€35 per hour",
  "office-clean": "from €30 per hour",
  "light-organizing": "€35 per hour",
};
export const KNOW = [
  ...(new Date() < new Date("2027-04-01") ? [["Welcome extra", "Until 31 March 2027, cleaning the microwave is included in your first visit."]] : []),
  ["Minimum", "3 hours per visit"],
  ["Travel", "Included within 10 km of Hermannplatz. Further away in Berlin, it is €10 per visit."],
  ["Supplies", "You provide products and equipment, unless we agree otherwise."],
  ["Extras", "Oven, fridge, inside windows and balcony are not part of a normal clean. Want one? Tell us, and you pay only for the extra time. Example: 30 minutes more is €15 with one-time cleaning."],
  ["Tidying", "Not part of a normal clean. Tell us if you want it, and we'll include it in your price."],
  ["Extra time", "We ask you first. The hourly rate stays the same."],
  ["Cancellation", "Cancel or change your visit for free up to 24 hours before it starts. Cancelling later costs up to 50% of the agreed price."],
  ["VAT", "Not charged at the moment (small business, §19 UStG). If this changes, we'll tell you the new total before you book. You get an invoice."],
];
