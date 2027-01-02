// src/App.jsx
import { Fragment } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeRedirect from "./pages/HomeRedirect";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Pricing from "./pages/Pricing";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
import FAQ from "./pages/FAQ";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import Impressum from "./pages/legal/Impressum";
import Privacy from "./pages/legal/Privacy";
import { langOf, setLang } from "./i18n";

const pages = [
  ["/", HomeRedirect],
  ["/services", Services],
  ["/services/:serviceId", ServiceDetail],
  ["/pricing", Pricing],
  ["/how-it-works", HowItWorks],
  ["/about", About],
  ["/feedback", Feedback],
  ["/faq", FAQ],
  ["/contact", Contact],
  ["/legal/impressum", Impressum],
  ["/legal/privacy", Privacy],
  ["/*", NotFound],
];

export function Site() {
  // Pages that start with /de are German, all others English
  const lang = langOf(useLocation().pathname);
  setLang(lang);

  return (
    <div key={lang} className="flex flex-col min-h-screen">
      <SEO />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          {pages.map(([path, Page]) => (
            <Fragment key={path}>
              <Route path={path} element={<Page />} />
              <Route path={`/de${path}`} element={<Page />} />
            </Fragment>
          ))}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
