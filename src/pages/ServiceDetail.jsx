// src/pages/ServiceDetail.jsx - the texts are in src/data/services.js
import { Link, Navigate, useParams } from "react-router-dom";
import { Ask, Fold, Hero, Rows, Section, Side } from "../components/Design";
import { addOnServices, coreServices } from "../data/services";
import { KNOW, PRICE } from "../data/site";
import { getLang, t } from "../i18n";

const corner = { "standard-clean": "sofa", "first-reset-clean": "tools", "move-out-clean": "empty", "office-clean": "office", "light-organizing": "desk" };
const extras = {
  "first-reset-clean": ["oven", "fridge", "microwave", "windows", "balcony", "laundry", "extra-organizing"],
  "move-out-clean": ["oven", "fridge", "microwave", "windows", "balcony", "cabinets"],
  "office-clean": ["windows", "cabinets", "extra-organizing", "fridge", "microwave"],
  "light-organizing": ["cabinets", "laundry"],
};
const officeRoutine = [
  "Loading and unloading the dishwasher",
  "Cleaning the coffee machine: used grounds, removable parts and the outside",
  "Refilling toilet paper, towels and soap that you provide",
];

const Items = ({ of }) => <ul>{of.map((x) => <li key={x}>{x}</li>)}</ul>;

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const s = coreServices.find((x) => x.id === serviceId);
  if (serviceId === "one-time-clean" || serviceId === "home-clean") return <Navigate to="/services/standard-clean" replace />;
  if (!s) return <Navigate to="/services" replace />;
  const included = s.includes || s.whatItIncludes;
  const not = s.notIncluded || s.whatItIsNot;
  const add = addOnServices.filter((a) => !extras[s.id] || extras[s.id].includes(a.id));

  return (
    <>
      <Hero corner={corner[s.id]} loc={<Link to="/services">All services</Link>} title={`${t(s.shortName)}.`} sub={s.summary}>
        <Link className="l-btn l-light" to="/contact">Request a date</Link>
        <Link className="l-btn l-line" to="/pricing">See your price</Link>
      </Hero>

      <section style={{ padding: "26px 0 0" }}>
        <nav className="l-wrap l-tabs" aria-label="Services">
          {coreServices.map((x) => (
            <Link key={x.id} to={`/services/${x.id}`} aria-current={x.id === s.id ? "page" : undefined}>{x.shortName}</Link>
          ))}
        </nav>
      </section>

      {["standard-clean", "first-reset-clean"].includes(s.id) && (
        <Section title="What gets cleaned?">
          <l-rooms key={s.id} lang={getLang()} mode={s.id === "first-reset-clean" ? "deep" : "standard"} />
        </Section>
      )}

      <Side beige={["standard-clean", "first-reset-clean"].includes(s.id)} title={s.tagline}>
        <p style={{ maxWidth: "62ch", marginBottom: 26 }}>{s.fullDescription}</p>
        <div className="l-list">
          {s.howOften && s.howOften.map(([a, b]) => <Fold key={a} open title={a}>{b}</Fold>)}
          {included && <Fold open title="What's included"><Items of={included} /></Fold>}
          {s.goodFitFor && <Fold open title="A good fit for"><Items of={s.goodFitFor} /></Fold>}
          {not && <Fold title="Not included"><Items of={not} /></Fold>}
          <Fold title="Extras you can add">
            <p>{add.map((a, i) => (i && getLang() === "en" ? a.name.toLowerCase() : t(a.name))).join(", ")}. You pay only for the extra time. <Link className="l-link" to="/services">See all extras</Link></p>
          </Fold>
          {s.id === "office-clean" && (
            <Fold title="Small extra tasks in the office">
              <p>We can do these if we agree on them first:</p>
              <Items of={officeRoutine} />
              <p>Repairs and buying supplies are not included.</p>
            </Fold>
          )}
          {s.prioritiesNote && <Fold title="How we agree priorities">{s.prioritiesNote}</Fold>}
          {s.oneSessionNote && <Fold title="What if one visit isn't enough?">{s.oneSessionNote}</Fold>}
          {s.considerations && <Fold title="What affects your quote"><Items of={s.considerations} /></Fold>}
          {s.combinationNote && <Fold title="Combine it with cleaning">{s.combinationNote}</Fold>}
        </div>
      </Side>

      <Side beige={!["standard-clean", "first-reset-clean"].includes(s.id)} title={`${PRICE[s.id][0].toUpperCase()}${PRICE[s.id].slice(1)}`}>
        <p style={{ maxWidth: "62ch", marginBottom: 26 }}>{s.pricingExplanation}</p>
        <Rows items={KNOW.filter(([k]) => ["Minimum", "Travel", "Supplies"].includes(k))} />
        <p style={{ marginTop: 20 }}><Link className="l-link" to="/pricing">See all price details</Link></p>
      </Side>

      <Ask />
    </>
  );
}
