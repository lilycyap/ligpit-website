// src/data/faqs.js
// The first answers in each topic match the homepage (homepage/en.html). Prices come from src/data/site.js.
import { PRICE } from "./site";

const B = "Booking";
const S = "Services";
const P = "Prices and payment";
const O = "Offices";
const U = "Supplies";
const T = "Privacy and trust";
const C = "Changes and safety";
export const faqCategories = [B, S, P, O, U, T, C];

const q = (category, question, answer) => ({ category, question, answer });

export const faqs = [
  q(B, "Do you speak German?", "You're welcome to write to us in German. We currently communicate in English, so we're a good fit if you want an English-speaking cleaner in Berlin."),
  q(B, "How do I request a date?", "Use the contact form or WhatsApp. Tell us your postal code, the size of the space, what you need and a day that suits you."),
  q(B, "Is my request a booking?", "Not yet. We first agree on the tasks, hours, price and date with you. Nothing is booked until you say yes."),
  q(B, "How quickly do you reply?", "We usually reply within 24 hours."),
  q(B, "Which areas of Berlin do you serve?", "Homes and offices within 10 km of Hermannplatz, with travel included. That covers areas such as Neukölln, Kreuzberg, Friedrichshain, Mitte, Schöneberg and Treptow. Further away in Berlin, it is €10 per visit."),
  q(B, "Do you offer recurring cleaning?", "We have no free places for recurring cleaning right now. Join the waiting list, and we'll contact you when a place opens."),
  q(B, "Can we talk on the phone?", "Yes. Send your request first, and we can arrange a short call in English. Writing is fine too."),
  q(B, "Can you come at short notice?", "Sometimes. Message us on WhatsApp, and we'll tell you if we have time. The price stays the same."),
  q(B, "Do you work on weekends?", "Sometimes. Tell us which day you prefer, and we'll check if it's possible."),

  q(S, "What is the difference between standard and deep cleaning?", "Standard cleaning is for a space that is already well kept. Deep cleaning takes longer and adds the details, such as limescale, grout, door frames and the inside of empty cabinets. The pictures on the Services page show both. Not sure? Tell us, and we'll suggest what fits."),
  q(S, "Do I need to tidy up before you come?", "It helps. Tidying means putting things away, and it comes before cleaning. If it's done before we come, your booked time goes into cleaning. Want us to tidy too? Tell us first, and we'll plan extra time."),
  q(S, "Do you move my things?", "We lift small objects to clean around them and put them back. We don't reorganize anything unless you ask."),
  q(S, "Which extras can I add?", "Oven, fridge, microwave, inside windows, balcony, inside cabinets, folding laundry and tidying. We only clean windows we can reach safely. Tell us before the visit, so we can plan the time."),
  q(S, "Do you offer move-out cleaning?", "Yes, for empty apartments before the handover. Trash removal and heavy carrying are not included, and we can't guarantee that your deposit is returned."),
  q(S, "How long does a visit take?", "At least 3 hours. The price calculator shows the usual hours for your size. Cleans of more than 6 hours are split into two visits. We confirm the hours before you book."),
  q(S, "What if not everything fits into the time?", "We start with what matters most to you. If more time is needed, we ask you first. The hourly rate stays the same."),
  q(S, "What if I need something that is not listed?", "Tell us what you need. We'll tell you honestly if we can do it or if you need a specialist."),

  q(P, "How much does cleaning cost?", `Standard cleaning is ${PRICE["standard-clean"]}, deep cleaning ${PRICE["first-reset-clean"]}, move-out cleaning ${PRICE["move-out-clean"]}, light organizing ${PRICE["light-organizing"]} and office cleaning ${PRICE["office-clean"]}. The minimum is 3 hours per visit. We agree on hours and cost before you book.`),
  q(P, "What do extras cost?", "You pay only for the extra time. Example: 30 minutes more is €15 with standard cleaning."),
  q(P, "Does it cost more if there is no elevator?", "Not automatically. Tell us about stairs, so we can plan the time."),
  q(P, "Do you charge VAT?", "Not at the moment (small business, §19 UStG). If this changes, we'll tell you the new total before you book."),
  q(P, "How do I pay?", "After the visit, by bank transfer or cash. You always get an invoice."),
  q(P, "Can I get some of the cost back in tax?", "Maybe. Cleaning in a private home may count as a household service under §35a EStG. If it does, your income tax can be reduced by 20% of the eligible costs, up to €4,000 a year. You need an invoice and must pay by bank transfer. We can't give tax advice, so please check with your tax adviser or Finanzamt."),

  q(O, "Which offices do you clean?", "Small offices, studios, treatment rooms and coworking rooms in Berlin."),
  q(O, "What is included in office cleaning?", "Desks, kitchen, bathrooms, floors and trash. We agree on a checklist with you."),
  q(O, "Why do offices get a quote?", "Your quote depends on size, access and timing."),
  q(O, "Can you come outside office hours?", "Often, yes. Tell us which times suit you and how we get in."),
  q(O, "Who holds the keys and codes?", "We agree on this in writing. We note who holds keys, codes and alarm instructions, and you get a signed key receipt."),
  q(O, "Can you also load the dishwasher or refill supplies?", "Yes, if we agree on it first. You provide the supplies."),

  q(U, "Do I need to provide products and equipment?", "Yes, unless we agree otherwise. You need a vacuum, mop, cloths and cleaning products."),
  q(U, "What if something is missing?", "Tell us before the visit. We'll tell you what is needed and look for a solution with you."),
  q(U, "Why do you use my products?", "You know your surfaces and which products you like. That lowers the risk of damage."),

  q(T, "Will the same person come every time?", "Lily currently does the cleaning herself. You'll always know who is coming before the visit."),
  q(T, "Do I need to be there?", "No. You can stay or go. If you give us a key, you get a signed receipt for it."),
  q(T, "Do you take photos?", "Only with your permission."),
  q(T, "Will you throw anything away?", "No. Nothing is discarded without your permission."),
  q(T, "Can I send you photos of my space?", "Yes, by WhatsApp or email. They help us estimate the hours. Please leave out people, documents and valuables."),
  q(T, "What if I feel embarrassed about my space?", "You don't need to be. Life gets busy for everyone. We are here to help, without judgment."),

  q(C, "Can I change or cancel a visit?", "Yes, free of charge up to 24 hours before your visit. If you cancel later, we charge 50% of the agreed price, or less if you can show that our loss was smaller. If you are ill or have an emergency, please talk to us. We'll find a fair solution. If we have to cancel, you pay nothing and we offer you a new date. Your legal right of withdrawal is not affected."),
  q(C, "What if something gets damaged?", "We tell you straight away and sort it out with you. Ligpit has business liability insurance."),
  q(C, "What if I'm not happy with something?", "Tell us as soon as you notice, and we'll agree with you on how to put it right."),
  q(C, "What do you not do?", "Pest control, mold removal, hazardous waste, work at unsafe heights, childcare, medical care and pet care."),
];
