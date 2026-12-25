// src/components/Navbar.jsx
// Same menu as the homepage (homepage/en.html).
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { getLang, HOME, plain } from "../i18n";

const links = [
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Prices" },
  { to: "/feedback", label: "Client feedback" },
  { to: "/about", label: "Our story" },
  { to: "/faq", label: "Questions" },
];

function Language() {
  const { pathname } = useLocation();
  const page = plain(pathname);
  const lang = getLang();
  const box = "grid h-9 min-w-[38px] place-items-center rounded-full sm:min-w-[42px]";
  return (
    <div className="flex items-center rounded-full border border-[#bdb7ab] p-[3px] text-[13px] font-semibold" role="group" aria-label="Language">
      {[["en", "EN", "English"], ["de", "DE", "Deutsch"]].map(([l, short, name]) =>
        l === lang ? (
          <span key={l} aria-current="true" className={`${box} bg-charcoal text-white`}>{short}</span>
        ) : (
          <Link key={l} to={{ pathname: (l === "de" ? "/de" : "") + page }} hrefLang={l} lang={l} aria-label={name} className={`${box} text-charcoal/75`}>{short}</Link>
        )
      )}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const style = ({ isActive }) =>
    `text-sm font-medium text-charcoal whitespace-nowrap underline-offset-[5px] hover:underline ${isActive ? "underline" : ""}`;

  return (
    <header className="sticky top-0 z-50 bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-10">
        <div className="flex h-[72px] items-center gap-3 min-[1180px]:gap-7">
          <a href={HOME[getLang()]} aria-label="Ligpit homepage">
            <img src="/logo.png" alt="Ligpit" className="h-8 w-auto sm:h-[42px]" />
          </a>
          <nav className="ml-auto hidden items-center gap-7 min-[1180px]:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={style}>{l.label}</NavLink>
            ))}
          </nav>
          <div className="ml-auto min-[1180px]:ml-0"><Language /></div>
          <Link to="/contact" onClick={close} className="hidden min-h-[50px] items-center whitespace-nowrap rounded-full bg-teal px-[27px] text-[15px] font-semibold text-white hover:bg-tealdark sm:inline-flex">
            Request a date
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="grid h-11 w-11 place-items-center text-charcoal min-[1180px]:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 pb-5 min-[1180px]:hidden">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={close} className={(s) => `py-2.5 ${style(s)}`}>{l.label}</NavLink>
            ))}
            <Link to="/contact" onClick={close} className="mt-2 inline-flex min-h-[50px] items-center justify-center rounded-full bg-teal px-6 font-semibold text-white">
              Request a date
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
