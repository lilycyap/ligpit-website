// src/pages/Services.jsx
import { Link } from "react-router-dom";
import { Ask, Fold, Hero, Section } from "../components/Design";
import { getLang } from "../i18n";
import { addOnServices, coreServices } from "../data/services";
import { PRICE } from "../data/site";

const photo = (id) =>
  `/.netlify/images?url=${encodeURIComponent(`https://images.unsplash.com/${id}`)}&w=1200&h=800&fit=cover&q=75`;

function List({ ids }) {
  return (
    <div className="l-list">
      {ids.map((id) => {
        const s = coreServices.find((x) => x.id === id);
        return (
          <Link key={id} to={`/services/${id}`} className="l-row">
            <b>{s.shortName}</b>
            <span className="p">{PRICE[id]}</span>
            <span className="d">{s.summary}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function Services() {
  return (
    <>
      <Hero corner="tools" loc="Services" title="What we can do for your space." sub="Choose the closest match. You don't need to choose perfectly: we check every request with you before you book.">
        <Link className="l-btn l-light" to="/pricing">See your price</Link>
        <Link className="l-btn l-line" to="/contact">Request a date</Link>
      </Hero>

      <Section>
        <div className="l-two" style={{ marginTop: 0 }}>
          <div>
            <img className="l-photo" style={{ filter: "brightness(1.2) saturate(.72) sepia(.1)" }} src={photo("photo-1529408686214-b48b8532f72c")} alt="Living and dining room in a Berlin apartment" />
            <h2 className="l-h3" style={{ fontSize: 34, margin: "20px 0 10px" }}>Homes</h2>
            <List ids={["standard-clean", "first-reset-clean", "move-out-clean", "light-organizing"]} />
          </div>
          <div>
            <img className="l-photo" src={photo("photo-1562664377-709f2c337eb2")} alt="Bright Berlin office with wooden floors and plants" />
            <h2 className="l-h3" style={{ fontSize: 34, margin: "20px 0 10px" }}>Offices</h2>
            <List ids={["office-clean"]} />
          </div>
        </div>
        <p style={{ marginTop: 30, maxWidth: "62ch" }}>
          <b style={{ fontWeight: 600 }}>Recurring cleaning</b> for homes and offices is by waiting list right now.{" "}
          <Link className="l-link" to="/contact">Join the waiting list</Link>
        </p>
        <p style={{ marginTop: 20, fontSize: 13, color: "var(--soft)" }}>
          Photos: Grant and CoWomen on Unsplash. They show typical Berlin spaces, not client projects.
        </p>
      </Section>

      <Section beige title="What gets cleaned?" id="rooms">
        <l-rooms lang={getLang()} />
      </Section>

      <Section title="Extras you can add" lead="Extras are not included in the price. Tell us which ones you want, and you pay only for the extra time.">
        <div className="l-two">
          {[addOnServices.slice(0, 4), addOnServices.slice(4)].map((half, i) => (
            <div className="l-list" key={i}>
              {half.map((a) => <Fold key={a.id} title={a.name}>{a.description}</Fold>)}
            </div>
          ))}
        </div>
      </Section>
      <Ask />
    </>
  );
}
