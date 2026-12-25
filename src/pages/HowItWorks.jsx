// src/pages/HowItWorks.jsx
import { Link } from "react-router-dom";
import { Ask, Hero, Section, Side } from "../components/Design";

const steps = [
  ["Tell us about your space", "Send your postal code, the size of the space, what you need and a day that suits you. Use the form or WhatsApp."],
  ["Get your estimate", "We check the tasks, timing and travel, and ask if something is unclear. Then you get the expected hours and price."],
  ["Confirm your date", "When tasks, price and time are clear for both of us, we book your visit. You get the cancellation terms before you confirm."],
  ["We clean, you pay afterwards", "We start with what matters most to you. You pay by bank transfer or cash and get an invoice."],
];

export default function HowItWorks() {
  return (
    <>
      <Hero corner="sofa" loc="How it works" title="Simple from the first message." sub="Four steps, and no surprises. Nothing is booked until you say yes.">
        <Link className="l-btn l-light" to="/contact">Request a date</Link>
        <Link className="l-btn l-line" to="/pricing">See your price</Link>
      </Hero>
      <Side title="What happens next">
        <ol className="l-steps">
          {steps.map(([t, d], i) => <li key={t}><b>{i + 1}</b><div><h3 className="l-h3">{t}</h3><p>{d}</p></div></li>)}
        </ol>
      </Side>
      <Section beige title="Good to know before your visit">
        <div className="l-three">
          <div><h3 className="l-h3">Tidying is not cleaning</h3><p>Tidying means putting things away. Cleaning means floors, surfaces, kitchen and bathroom. If things are put away before we come, your booked time goes into cleaning. Want us to tidy too? Tell us first, and we'll plan extra time.</p></div>
          <div><h3 className="l-h3">Have supplies ready</h3><p>You provide a vacuum, mop, cloths and cleaning products, unless we agree otherwise. Please also put valuables, medicines and important papers aside.</p></div>
          <div><h3 className="l-h3">Stay or go</h3><p>You can be there, or give us a key. You get a signed receipt for it.</p></div>
        </div>
      </Section>
      <Ask />
    </>
  );
}
