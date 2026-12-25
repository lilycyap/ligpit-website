// src/components/Design.jsx
// Building blocks shared by all pages, taken from the homepage design.
import { Link } from "react-router-dom";
import { room } from "../data/room";
import { HELLO, STATUS, wa } from "../data/site";

// Each corner lists furniture from the homepage room and how far it moves: [name, left/right, up/down]
const corners = {
  sofa: [["poster", -430, 80], ["picture", -740, 60], ["rug", -430, 0], ["sofa", -430, 0], ["plant", -790, 0]],
  tools: [["mop", -330, 0], ["picture", -560, 60], ["basket", -790, 0], ["shoes", 190, 10], ["plant", -800, 0]],
  desk: [["picture", -720, 60], ["sideboard", 0, 0], ["papers", 0, 0], ["mugs", 0, 0], ["lamp", -440, 0]],
  office: [["poster", -590, 80], ["desk", 30, 0], ["papers", -60, 0], ["mugs", 10, 0], ["lamp", -420, 0]],
  lamp: [["poster", -245, 80], ["lamp", -790, 0], ["sideboard", 170, 0]],
  empty: [["mop", -270, 0], ["emptybasket", -755, 0], ["plant", -800, 0]],
};

export function Hero({ loc, title, sub, corner, children }) {
  return (
    <section className={`l-hero ${corner ? "" : "plain"}`}>
      <div className="l-floor" />
      <div className="l-wrap">
        {corner && (
          <svg
            className="l-scene" viewBox="0 380 660 480" aria-hidden="true"
            dangerouslySetInnerHTML={{
              __html: corners[corner].map(([k, x, y]) => `<g transform="translate(${x} ${y})">${room[k]}</g>`).join(""),
            }}
          />
        )}
        <div className="l-say">
          {loc && <p className="loc">{loc}</p>}
          <h1 className="l-h1">{title}</h1>
          {sub && <p className="sub">{sub}</p>}
          {children && <div className="l-acts">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function Section({ beige, title, lead, children, id }) {
  return (
    <section className={`l-sec ${beige ? "l-beige" : ""}`} id={id}>
      <div className="l-wrap">
        {title && <h2 className="l-h2">{title}</h2>}
        {lead && <p className="l-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function Side({ beige, title, children }) {
  return (
    <section className={`l-sec ${beige ? "l-beige" : ""}`}>
      <div className="l-wrap l-side">
        <h2 className="l-h2">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function Fold({ title, open, children }) {
  return (
    <details className="l-fold" open={open}>
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}

export function Rows({ items }) {
  return (
    <dl className="l-dl">
      {items.map(([a, b]) => (
        <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
      ))}
    </dl>
  );
}

export function Ask() {
  return (
    <section className="l-sec l-ask">
      <div className="l-wrap">
        <h2 className="l-h2">Let's find a date</h2>
        <p style={{ marginTop: 18, maxWidth: "52ch", fontWeight: 600 }}>{STATUS}</p>
        <p style={{ marginTop: 14, maxWidth: "52ch" }}>We communicate in English. You're welcome to write in German. We usually reply within 24 hours.</p>
        <div className="l-acts">
          <Link className="l-btn l-light" to="/contact">Request a date</Link>
          <a className="l-btn l-line" href={wa(HELLO)} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
