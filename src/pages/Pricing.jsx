// src/pages/Pricing.jsx - prices and hours are in src/data/site.js
import { useState } from "react";
import { Link } from "react-router-dom";
import { Ask, Fold, Hero, Rows, Section, Side } from "../components/Design";
import { getLang } from "../i18n";
import { coreServices } from "../data/services";
import { HOME_SIZES, KNOW, OFFICE_SIZES, PRICE, RATES } from "../data/site";

function Calculator() {
  const [type, setType] = useState(0);
  const [size, setSize] = useState(0);
  const r = RATES[type];
  const [lo, hi] = r.hours[size];
  const de = getLang() === "de";
  const money = (a, b) => (de ? `${a}${b ? `–${b}` : ""} €` : `€${a}${b ? `–${b}` : ""}`);
  const total = !hi ? (de ? "ab " : "from ") + money(lo * r.rate) : lo === hi ? money(lo * r.rate) : money(lo * r.rate, hi * r.rate);
  const span = !hi ? "" : lo === hi ? `${lo}` : `${lo}–${hi}`;
  const time = de
    ? `${!hi ? `Mindestens ${lo}` : lo === hi ? `Etwa ${span}` : span} Stunden zu je ${r.rate} €.`
    : `${!hi ? `${lo} hours or more` : lo === hi ? `About ${span} hours` : `${span} hours`} at €${r.rate} per hour.`;
  const Seg = ({ of, at, set }) => (
    <div className="l-seg">
      {of.map((x, i) => <button type="button" key={x} aria-pressed={i === at} onClick={() => set(i)}>{x}</button>)}
    </div>
  );
  return (
    <div className="l-calc">
      <p className="l">What do you need?</p>
      <Seg of={RATES.map((x) => x.name)} at={type} set={setType} />
      <p className="l">How big is the space?</p>
      <Seg of={r.office ? OFFICE_SIZES : HOME_SIZES} at={size} set={setSize} />
      <div className="l-out" aria-live="polite">
        <p className="l">Estimated total</p>
        <b>{total}</b>
        <span>
          {time} <i>The time depends on size, condition and tasks.</i>{" "}
          {r.office && <i>This is for a normal clean. Deep cleaning takes about twice as long, and we quote it separately. </i>}
          {(!hi || hi > 6) && <i>Longer cleans are split into two visits. </i>}
          <i>We confirm the price before you book.</i>
        </span>
      </div>
      <Link className="l-btn l-light" to="/contact">Request a date</Link>
    </div>
  );
}

const affects = [
  ["Where you are", "Your postal code and how long it takes us to reach you."],
  ["Getting in", "Floor, elevator, keys and building access. None of these automatically costs more."],
  ["Size and condition", "Rooms, bathrooms and kitchens, and how much catching up is needed."],
  ["Tasks and extras", "What you want done, and any extras you add."],
  ["Supplies", "Which products and equipment you have, and any rules in your building."],
];

export default function Pricing() {
  return (
    <>
      <Hero corner="desk" loc="Prices" title="Clear before you book." sub="One simple price list for homes and offices. Check your estimate here." />

      <Section title="See your price before you ask">
        <div className="l-two" style={{ gridTemplateColumns: undefined }}>
          <Calculator />
          <Rows items={KNOW} />
        </div>
      </Section>

      <Side beige title="Every service at a glance">
        <div className="l-list">
          {coreServices.map((s) => (
            <Link key={s.id} to={`/services/${s.id}`} className="l-row"><b>{s.shortName}</b><span className="p">{PRICE[s.id]}</span></Link>
          ))}
        </div>
      </Side>

      <Side title="What affects your estimate">
        <Rows items={affects} />
      </Side>

      <Side beige title="You may get 20% back in tax">
        <p style={{ maxWidth: "62ch", marginBottom: 26 }}>
          Cleaning in a private home may count as a household service under §35a EStG. If it does, your income tax can be
          reduced by 20% of the eligible costs, up to €4,000 a year.
        </p>
        <div className="l-list">
          <Fold title="What you need">
            <ul><li>An invoice from us</li><li>Payment by bank transfer, not cash</li></ul>
          </Fold>
          <Fold title="Does it apply to you?">
            It depends on your own tax situation. We can't give tax advice, so please check with your tax adviser or Finanzamt.
          </Fold>
        </div>
      </Side>
      <Ask />
    </>
  );
}
