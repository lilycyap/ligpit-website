// src/pages/FAQ.jsx - questions and answers are in src/data/faqs.js
import { useState } from "react";
import { Ask, Fold, Hero } from "../components/Design";
import { faqCategories, faqs } from "../data/faqs";
import { t } from "../i18n";

export default function FAQ() {
  const [topic, setTopic] = useState(faqCategories[0]);
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const shows = (f) => (q ? [f.question, f.answer, f.category].map(t).join(" ").toLowerCase().includes(q) : f.category === topic);
  const list = faqs.filter(shows);

  return (
    <>
      <Hero corner="lamp" loc="Questions" title="Good to know." sub="Straight answers about booking, services, prices and trust." />
      <section className="l-sec">
        <div className="l-wrap l-side">
          <div>
            <label htmlFor="faq-search" style={{ fontSize: 14, fontWeight: 600 }}>What would you like to know?</label>
            <input id="faq-search" type="search" className="l-input" style={{ marginTop: 6 }} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="For example: invoice, windows, keys" />
            {!q && (
              <div className="l-tabs" style={{ marginTop: 20 }}>
                {faqCategories.map((c) => <button type="button" key={c} aria-pressed={c === topic} onClick={() => setTopic(c)}>{c}</button>)}
              </div>
            )}
          </div>
          <div>
            <h2 className="l-h2" style={{ marginBottom: 20 }}>{q ? (list.length ? "What we found" : "No answer found yet") : topic}</h2>
            {/* All answers are in the page, so search engines and AI tools can read them. Only the chosen ones are shown. */}
            {[true, false].map((shown) => (
              <div className="l-list" key={shown} hidden={!shown || !list.length}>
                {faqs.filter((f) => shows(f) === shown).map((f) => <Fold key={f.question} title={f.question}>{f.answer}</Fold>)}
              </div>
            ))}
            {!list.length && <p>Try another word, or ask us directly below.</p>}
          </div>
        </div>
      </section>
      <Ask />
    </>
  );
}
