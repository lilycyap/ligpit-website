// src/pages/About.jsx
import { Ask, Hero, Section, Side } from "../components/Design";

export default function About() {
  return (
    <>
      <Hero corner="lamp" loc="Our story" title="A little more order. A little more room to breathe." sub="Ligpit is a founder-led cleaning service for homes and offices in Berlin." />

      <section className="l-sec">
        <div className="l-wrap l-side" style={{ alignItems: "start" }}>
          <figure>
            <img src="/lily-2027.jpg" alt="Lily Yap" style={{ width: "100%", borderRadius: 6, aspectRatio: "1/1.15", objectFit: "cover", objectPosition: "50% 10%" }} />
          </figure>
          <div className="l-letter">
            <h2 className="l-h2">Why I started Ligpit</h2>
            <p>You come home after a long day, and the first thing you see is everything that still needs to be done. The kitchen, the floors, the little things that never quite found their place.</p>
            <p className="big">Your home should be somewhere you look forward to coming back to.</p>
            <p>And for many of us, nearly half our waking hours on a working day are spent at work. Walking into a clean, calm and welcoming workplace can make a difference in how we feel, how we work and how we welcome others.</p>
            <p>I'm Lily, the founder of Ligpit. Originally from the Philippines, I made Berlin my home. Starting over while balancing work, studies and family taught me how much our surroundings can influence our everyday lives.</p>
            <p>In Filipino, <i>ligpit</i> means putting things back in order.</p>
            <p>With more than 15 years in finance, operations and process improvement, I've learned that small, thoughtful changes can make everyday life easier.</p>
            <p>That's the philosophy behind Ligpit. We listen, understand what matters most to you, and start there.</p>
            <p>No judgment. No pressure to make everything perfect.</p>
            <p className="big">A home you look forward to coming back to.<br />A workplace you feel good walking into.</p>
            <p><b style={{ color: "var(--ink)", fontWeight: 600 }}>Lily Yap</b><br />Founder, Ligpit<br />Restore order. Reclaim calm.</p>
          </div>
        </div>
      </section>

      <Side beige title="What “ligpit” means to us">
        <div className="l-letter">
          <p className="big" style={{ marginTop: 0 }}>Growing up in the Philippines, Lily knew it as an everyday word. Today it stands for helping people breathe, feel comfortable and enjoy their spaces again.</p>
        </div>
      </Side>

      <Section title="What matters to us">
        <div className="l-three">
          <div><h3 className="l-h3">Practical, not perfect</h3><p>Your place doesn't need to look like a showroom. We make everyday spaces cleaner, calmer and easier to enjoy.</p></div>
          <div><h3 className="l-h3">Respect for your space</h3><p>Your priorities, belongings and privacy come first. Nothing is discarded or photographed without your permission.</p></div>
          <div><h3 className="l-h3">Honest and reliable</h3><p>We agree on tasks, hours and price before each visit, and we'll tell you if something changes.</p></div>
        </div>
      </Section>
      <Ask />
    </>
  );
}
