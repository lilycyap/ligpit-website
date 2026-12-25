// src/pages/NotFound.jsx - shown when a web address does not exist
import { Link } from "react-router-dom";
import { Ask, Hero } from "../components/Design";

export default function NotFound() {
  return (
    <>
      <Hero corner="empty" loc="Page not found" title="This page doesn't exist." sub="The link may be old or have a typing error. These pages may help.">
        <Link className="l-btn l-light" to="/services">Services</Link>
        <Link className="l-btn l-line" to="/pricing">Prices</Link>
      </Hero>
      <Ask />
    </>
  );
}
