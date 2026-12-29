// src/pages/About.jsx
import { Art } from "../components/AboutArt";
import { Ask, Hero, Section } from "../components/Design";

const checks = [
  ["Police clearance", "No entries, November 2026"],
  ["Insurance", "Business liability insurance, registered in Berlin"],
  ["Your keys", "Signed receipt, returned whenever you ask"],
  ["Food hygiene", "Official briefing completed (§\u00a043 IfSG)"],
  ["References", "From past employers, on request"],
];

export default function About() {
  return (
    <>
      <Hero corner="lamp" loc="Our story" title="A little more order. A little more room to breathe." sub="Ligpit is a founder-led cleaning service for homes and offices in Berlin." />

      <section className="l-sec">
        <div className="l-wrap l-side" style={{ alignItems: "center" }}>
          <figure>
            <img src="/lily-2027.jpg" alt="Lily Yap" style={{ width: "100%", borderRadius: 6, aspectRatio: "1/1.1", objectFit: "cover", objectPosition: "50% 10%" }} />
          </figure>
          <div className="l-letter">
            <h2 className="l-h2">Why I started Ligpit</h2>
            <p>You come home after a long day, and the first thing you see is everything that still needs to be done.</p>
            <p>I'm Lily. Originally from the Philippines, I made Berlin my home. Starting over while balancing work, studies and family taught me how much our surroundings can influence our everyday lives.</p>
            <p>With more than 15 years in finance, operations and process improvement, I've learned that small, thoughtful changes can make everyday life easier.</p>
            <p className="big">No judgment. No pressure to make everything perfect.</p>
            <p><b style={{ color: "var(--ink)", fontWeight: 600 }}>Lily Yap</b><br />Founder, Ligpit</p>
          </div>
        </div>
      </section>

      <Section beige>
        <div className="l-duo" style={{ marginTop: 0 }}>
          <div><Art name="home" /><h2 className="l-h2">A home you look forward to coming back to.</h2></div>
          <div><Art name="office" /><h2 className="l-h2">A workplace you feel good walking into.</h2></div>
        </div>
        <p className="l-mean">In Filipino, <i>ligpit</i> means putting things back in order.</p>
      </Section>

      <Section title="What matters to us">
        <div className="l-three l-cards">
          <div><Art name="lived" /><div><h3 className="l-h3">Practical, not perfect</h3><p>Your place doesn't need to look like a showroom.</p></div></div>
          <div><Art name="priv" /><div><h3 className="l-h3">Respect for your space</h3><p>We take no photos and throw nothing away without asking.</p></div></div>
          <div><Art name="agreed" /><div><h3 className="l-h3">Honest and reliable</h3><p>Tasks, hours and price are agreed before we start.</p></div></div>
        </div>
      </Section>

      <Section beige title="Before you open your door">
        <div className="l-door">
          <Art name="door" />
          <ol>
            {checks.map(([a, b]) => (
              <li key={a}><div><h3>{a}</h3><p>{b}</p></div></li>
            ))}
          </ol>
        </div>
      </Section>
      <Ask />
    </>
  );
}
