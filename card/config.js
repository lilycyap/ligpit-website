// card/config.js - ALL contact details and texts of the digital business card.
// 1. Change something here and save.  2. Double-click update-card.bat.  3. Commit and push in GitHub Desktop.
// The English page, the German page and the contact file (VCF) update together.
export const contact = {
  business: "Ligpit",
  firstName: "Lily",
  lastName: "Yap",
  role: "Founder",
  city: "Berlin",
  country: "Germany",
  phone: "+4915158845018", // no spaces, used for calls, WhatsApp and the contact file
  phoneShown: "+49 151 5884 5018", // the same number as people read it
  email: "hello@ligpit.com",
  website: "https://ligpit.com",
  instagram: "https://www.instagram.com/ligpit.berlin/",
  facebook: "https://www.facebook.com/ligpit.berlin/",
  googleReviews: "", // paste the Google review link here. While it is empty, the button stays hidden.
};

// The page address. English: ligpit.com/card   German: ligpit.com/de/card
export const path = "card";

export const text = {
  en: {
    title: "Ligpit | Home and office cleaning in Berlin",
    description: "Contact Ligpit: WhatsApp, services and prices, cleaning request and contact details.",
    motto: ["Restore order.", "Reclaim calm."],
    what: "Home and office cleaning in Berlin",
    intro: ["A home you look forward to coming back to.", "A workplace you feel good walking into."],
    whatsapp: "Message us on WhatsApp",
    message: "Hello Ligpit! I came across your business card and would like to know more about your cleaning services.",
    prices: "View services and prices",
    request: "Request a cleaning",
    save: "Save contact",
    mail: "Send an email",
    subject: "Cleaning request",
    language: "Language",
    follow: "Ligpit online",
    reviews: "Google reviews",
    founder: "Lily Yap, Founder",
    note: "",
    privacy: "Privacy policy",
  },
  de: {
    title: "Ligpit | Reinigung für Wohnungen und Büros in Berlin",
    description: "Kontakt zu Ligpit: WhatsApp, Leistungen und Preise, Reinigungsanfrage und Kontaktdaten.",
    motto: ["Restore order.", "Reclaim calm."],
    what: "Reinigung für Wohnungen und Büros in Berlin",
    intro: ["Ein Zuhause, in das Sie gerne zurückkehren.", "Ein Arbeitsplatz, an dem Sie sich wohlfühlen."],
    whatsapp: "Per WhatsApp schreiben",
    message: "Hallo Ligpit! Ich habe Ihre Visitenkarte erhalten und möchte gerne mehr über Ihre Reinigungsleistungen erfahren.",
    prices: "Leistungen und Preise ansehen",
    request: "Reinigung anfragen",
    save: "Kontakt speichern",
    mail: "E-Mail senden",
    subject: "Reinigungsanfrage",
    language: "Sprache",
    follow: "Ligpit online",
    reviews: "Google-Bewertungen",
    founder: "Lily Yap, Gründerin",
    note: "Schreiben Sie uns gern auf Deutsch. Wir antworten auf Englisch.",
    privacy: "Datenschutz",
  },
};
