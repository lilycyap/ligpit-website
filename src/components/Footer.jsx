// src/components/Footer.jsx - same footer as the homepage
import { Link } from "react-router-dom";
import { HELLO, wa } from "../data/site";
import { getLang, HOME } from "../i18n";

export default function Footer() {
  return (
    <footer className="l-foot">
      <div className="l-wrap">
        <div className="push">
          <a href={HOME[getLang()]} aria-label="Ligpit homepage"><img src="/logo-reverse.png" alt="Ligpit" /></a>
          <p>Restore order. Reclaim calm.</p>
        </div>
        <div>
          <Link to="/services">Services</Link>
          <Link to="/pricing">Prices</Link>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/feedback">Client feedback</Link>
          <Link to="/about">Our story</Link>
          <Link to="/faq">Questions</Link>
          <Link to="/contact">Request a date</Link>
        </div>
        <div>
          <a href={wa(HELLO)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="mailto:hello@ligpit.com">hello@ligpit.com</a>
          <a href="https://www.instagram.com/ligpit.berlin" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div>
          <Link to="/legal/impressum">Impressum</Link>
          <Link to="/legal/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
