// src/components/Footer.jsx

import { Link } from "react-router-dom";
import Icon from "./Icon";

const WHATSAPP_URL = "https://wa.me/4915158845018";

function scrollHomeToTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* ===============================================================
              BRAND
              =============================================================== */}
          <div>
            <Link
              to="/"
              onClick={scrollHomeToTop}
              aria-label="Ligpit — Back to homepage"
              className="inline-block group"
            >
              <img
                src="/logo-reverse.png"
                alt="Ligpit"
                className="h-10 sm:h-11 w-auto object-contain transition-transform group-hover:-translate-y-0.5"
              />
            </Link>

            <p className="mt-3 text-sm text-cream/70 leading-relaxed max-w-sm">
              <span className="text-cream font-medium">
                Restore Order. Reclaim Calm.
              </span>
              <br />
              Thoughtful home and office cleaning in Berlin, with light
              organizing for calmer, more manageable spaces.
            </p>
          </div>

          {/* ===============================================================
              EXPLORE
              =============================================================== */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-3">
              Explore
            </h4>

            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <Link
                  to="/services"
                  className="hover:text-gold transition-colors"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/pricing"
                  className="hover:text-gold transition-colors"
                >
                  Pricing &amp; Estimates
                </Link>
              </li>

              <li>
                <Link
                  to="/how-it-works"
                  className="hover:text-gold transition-colors"
                >
                  How It Works
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-gold transition-colors"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/faq"
                  className="hover:text-gold transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* ===============================================================
              CONTACT
              =============================================================== */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-3">
              Contact
            </h4>

            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Icon
                    name="whatsapp"
                    className="h-4 w-4"
                  />
                  Message Ligpit on WhatsApp
                </a>
              </li>

              <li>
                <a
                  href="mailto:hello@ligpit.com"
                  className="hover:text-gold transition-colors"
                >
                  hello@ligpit.com
                </a>
              </li>

              <li>
                Berlin, Germany
              </li>
            </ul>

            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://www.instagram.com/ligpit.berlin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ligpit on Instagram"
                className="text-cream/70 hover:text-gold transition-colors"
              >
                <Icon
                  name="instagram"
                  className="h-5 w-5"
                />
              </a>

              <a
                href="https://www.facebook.com/ligpit.berlin/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ligpit on Facebook"
                className="text-cream/70 hover:text-gold transition-colors"
              >
                <Icon
                  name="facebook"
                  className="h-5 w-5"
                />
              </a>
            </div>

            <ul className="space-y-2 text-sm text-cream/80 mt-5">
              <li>
                <Link
                  to="/legal/impressum"
                  className="hover:text-gold transition-colors"
                >
                  Impressum
                </Link>
              </li>

              <li>
                <Link
                  to="/legal/privacy"
                  className="hover:text-gold transition-colors"
                >
                  Datenschutz / Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ===============================================================
            BOTTOM BAR
            =============================================================== */}
        <div className="mt-9 pt-5 border-t border-cream/10 text-xs text-cream/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>
            &copy; {new Date().getFullYear()} Ligpit. All rights reserved.
          </span>

          <button
            type="button"
            onClick={scrollHomeToTop}
            className="text-left sm:text-right hover:text-gold transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}