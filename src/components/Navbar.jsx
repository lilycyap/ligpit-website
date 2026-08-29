// src/components/Navbar.jsx

import { useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

const navLinks = [
  {
    to: "/",
    label: "Home",
  },
  {
    to: "/services",
    label: "Services",
  },
  {
    to: "/pricing",
    label: "Pricing & Estimates",
  },
  {
    to: "/how-it-works",
    label: "How It Works",
  },
  {
    to: "/about",
    label: "About",
  },
  {
    to: "/#feedback",
    label: "Feedback",
    anchor: true,
  },
  {
    to: "/faq",
    label: "FAQ",
  },
  {
    to: "/contact",
    label: "Contact",
  },
];

export default function Navbar() {
  const [open, setOpen] =
    useState(false);

  const location =
    useLocation();

  const isFeedbackActive =
    location.pathname === "/" &&
    location.hash === "#feedback";

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-olive/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* =========================================================
              BRAND
              ========================================================= */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Ligpit — Back to homepage"
            className="flex items-center gap-3"
          >
            <img
              src="/logo.png"
              alt="Ligpit"
              className="h-9 sm:h-10 w-auto object-contain"
            />

            <span className="hidden sm:inline text-xs uppercase tracking-[0.18em] text-olive">
              Berlin
            </span>
          </Link>

          {/* =========================================================
              DESKTOP NAV
              ========================================================= */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(
              (link) =>
                link.anchor ? (
                  <Link
                    key={
                      link.to
                    }
                    to={
                      link.to
                    }
                    className={`text-sm font-medium transition-colors ${
                      isFeedbackActive
                        ? "text-olive"
                        : "text-charcoal/80 hover:text-olive"
                    }`}
                  >
                    {
                      link.label
                    }
                  </Link>
                ) : (
                  <NavLink
                    key={
                      link.to
                    }
                    to={
                      link.to
                    }
                    end
                    className={({
                      isActive,
                    }) =>
                      `text-sm font-medium transition-colors ${
                        isActive &&
                        !(
                          link.to ===
                            "/" &&
                          isFeedbackActive
                        )
                          ? "text-olive"
                          : "text-charcoal/80 hover:text-olive"
                      }`
                    }
                  >
                    {
                      link.label
                    }
                  </NavLink>
                )
            )}
          </nav>

          {/* =========================================================
              DESKTOP WHATSAPP CTA
              ========================================================= */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/4915158845018"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-olive text-cream px-5 py-2 text-sm font-medium hover:bg-charcoal transition-colors"
            >
              Request via
              WhatsApp
            </a>
          </div>

          {/* =========================================================
              MOBILE MENU BUTTON
              ========================================================= */}
          <button
            type="button"
            className="md:hidden text-charcoal"
            onClick={() =>
              setOpen(
                (
                  current
                ) =>
                  !current
              )
            }
            aria-label="Toggle menu"
            aria-expanded={
              open
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={
                    2
                  }
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={
                    2
                  }
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* ===========================================================
            MOBILE NAV
            =========================================================== */}
        {open && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            {navLinks.map(
              (link) =>
                link.anchor ? (
                  <Link
                    key={
                      link.to
                    }
                    to={
                      link.to
                    }
                    onClick={
                      closeMenu
                    }
                    className={`text-sm font-medium ${
                      isFeedbackActive
                        ? "text-olive"
                        : "text-charcoal/80"
                    }`}
                  >
                    {
                      link.label
                    }
                  </Link>
                ) : (
                  <NavLink
                    key={
                      link.to
                    }
                    to={
                      link.to
                    }
                    end
                    onClick={
                      closeMenu
                    }
                    className={({
                      isActive,
                    }) =>
                      `text-sm font-medium ${
                        isActive &&
                        !(
                          link.to ===
                            "/" &&
                          isFeedbackActive
                        )
                          ? "text-olive"
                          : "text-charcoal/80"
                      }`
                    }
                  >
                    {
                      link.label
                    }
                  </NavLink>
                )
            )}

            <a
              href="https://wa.me/4915158845018"
              target="_blank"
              rel="noopener noreferrer"
              onClick={
                closeMenu
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-olive text-cream px-5 py-2 text-sm font-medium mt-2"
            >
              Request via
              WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}