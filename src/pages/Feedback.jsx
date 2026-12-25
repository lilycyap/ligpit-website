// src/pages/Feedback.jsx - what clients say
// Only use words a client allowed us to publish, and only the name they agreed to.
// The German versions are in src/i18n/de.js. Change both.
import { Link } from "react-router-dom";
import { Ask, Hero, Section } from "../components/Design";

const quotes = [
  ["“We trust Lily in our home. She is discreet and has always respected our wishes and our privacy. Our home feels calmer and better cared for after each visit.”", "Tina, home cleaning"],
  ["“She works carefully, communicates clearly, and lets us know which areas need extra attention. We trust her in our home, including when we are not there.”", "Allen, home cleaning"],
  ["“Ms. Yap works reliably, punctually, thoroughly and independently. … We are very happy with her work and can recommend Ms. Yap without reservation.”", "Tobias & Juliane B., home cleaning"],
  ["“She works with great care and diligence, and communicates in a clear and friendly way … We have complete trust in her …”", "Norman, home cleaning"],
  ["“I trusted her immediately and left her alone in my apartment. Can't wait for next visit.”", "Georgia, home cleaning"],
  ["“She respects people's time, and my wishes for my home and treats my place with care.”", "Angelica, home cleaning"],
];

export default function Feedback() {
  return (
    <>
      <Hero corner="sofa" loc="Client feedback" title="What clients say" sub="Letting someone into your space takes trust. Here is what our clients tell us.">
        <Link className="l-btn l-light" to="/contact">Request a date</Link>
        <Link className="l-btn l-line" to="/pricing">See your price</Link>
      </Hero>
      <section className="l-sec">
        <div className="l-wrap l-quotes">
          {quotes.map(([words, name]) => (
            <figure key={name}>
              <blockquote>{words}</blockquote>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Section beige title="About these quotes">
        <div className="l-three">
          <div><h3 className="l-h3">Real clients</h3><p>Every quote is from someone we have cleaned for. Tina, Allen, Norman and Tobias also gave us signed reference letters.</p></div>
          <div><h3 className="l-h3">Shared with permission</h3><p>We show only the names our clients agreed to. We don't show photos of their homes.</p></div>
          <div><h3 className="l-h3">Their own words</h3><p>The words of Norman and of Tobias and Juliane are translated from German. Where you see “…”, we shortened the text.</p></div>
        </div>
      </Section>
      <Ask />
    </>
  );
}
