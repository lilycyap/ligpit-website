// src/pages/FAQ.jsx

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { faqs, faqCategories } from "../data/faqs";

const WHATSAPP_URL = "https://wa.me/4915158845018";

function FaqItem({ item, showCategory = false }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-olive/15 py-4 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="w-full flex items-start justify-between text-left gap-4"
        aria-expanded={open}
      >
        <div>
          {showCategory && (
            <p className="text-[11px] uppercase tracking-[0.14em] text-gold font-medium mb-1">
              {item.category}
            </p>
          )}

          <span className="font-medium text-charcoal leading-relaxed">
            {item.question}
          </span>
        </div>

        <span
          className={`text-olive text-xl flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {open && (
        <p className="mt-3 pr-7 text-sm text-charcoal/70 leading-relaxed">
          {item.answer}
        </p>
      )}
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(faqCategories[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedSearch) {
      return [];
    }

    return faqs.filter((item) => {
      const searchableText = [
        item.question,
        item.answer,
        item.category,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });
  }, [normalizedSearch]);

  const itemsForCategory = useMemo(
    () =>
      faqs.filter(
        (item) => item.category === activeCategory
      ),
    [activeCategory]
  );

  const isSearching = normalizedSearch.length > 0;

  return (
    <div>
      {/* ===================================================================
          INTRO
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-gold font-medium mb-3">
            Questions &amp; answers
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Frequently Asked Questions
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base text-charcoal/70 leading-relaxed">
            Find quick answers about booking, services, estimates, invoices,
            office cleaning, privacy, and practical requirements.
          </p>
        </div>
      </section>

      {/* ===================================================================
          FAQ SEARCH + CATEGORIES
          =================================================================== */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14">
          {/* Search */}
          <div className="max-w-3xl mx-auto">
            <label
              htmlFor="faq-search"
              className="block text-sm font-medium text-charcoal mb-2"
            >
              What would you like to know?
            </label>

            <div className="relative">
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Try: invoice, tax, windows, elevator..."
                className="w-full rounded-2xl border border-olive/20 bg-cream/40 px-5 py-4 pr-12 text-sm text-charcoal placeholder:text-charcoal/40 outline-none focus:border-olive transition-colors"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/45 hover:text-charcoal text-lg"
                  aria-label="Clear FAQ search"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Search results */}
          {isSearching ? (
            <div className="max-w-4xl mx-auto mt-8">
              <div className="mb-5">
                <p className="text-sm text-charcoal/60">
                  {searchResults.length === 0
                    ? "No matching answer found."
                    : `${searchResults.length} ${
                        searchResults.length === 1
                          ? "answer"
                          : "answers"
                      } found`}
                </p>
              </div>

              {searchResults.length > 0 ? (
                <div className="rounded-2xl border border-olive/15 bg-cream/30 px-5 sm:px-7">
                  {searchResults.map((item) => (
                    <FaqItem
                      key={`${item.category}-${item.question}`}
                      item={item}
                      showCategory
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-cream border border-olive/15 p-6 sm:p-8 text-center">
                  <h2 className="font-serif text-2xl text-charcoal">
                    Still not seeing your question?
                  </h2>

                  <p className="mt-2 text-sm text-charcoal/65">
                    You can send Ligpit a message and ask directly.
                  </p>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-olive text-cream px-6 py-3 text-sm font-medium hover:bg-charcoal transition-colors"
                  >
                    <Icon
                      name="whatsapp"
                      className="h-4 w-4"
                    />
                    Message Ligpit
                  </a>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Categories */}
              <nav
                aria-label="FAQ categories"
                className="mt-9"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 max-w-5xl mx-auto">
                  {faqCategories.map((category) => {
                    const isActive =
                      category === activeCategory;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() =>
                          setActiveCategory(category)
                        }
                        className={`w-full text-center text-sm font-medium px-4 py-2.5 rounded-xl border transition-colors ${
                          isActive
                            ? "bg-olive text-cream border-olive"
                            : "bg-white text-charcoal/70 border-olive/15 hover:border-olive/50"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* Active category */}
              <div className="max-w-4xl mx-auto mt-8">
                <div className="rounded-2xl bg-cream/30 border border-olive/15 p-5 sm:p-7">
                  <div className="mb-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-medium">
                      FAQ topic
                    </p>

                    <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-charcoal">
                      {activeCategory}
                    </h2>
                  </div>

                  <div>
                    {itemsForCategory.map((item) => (
                      <FaqItem
                        key={item.question}
                        item={item}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ===================================================================
          QUICK GUIDANCE
          =================================================================== */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border border-olive/15 p-5 text-center">
              <p className="font-serif text-xl text-charcoal">
                Need service details?
              </p>

              <Link
                to="/services"
                className="inline-flex items-center mt-3 text-sm font-medium text-olive hover:text-charcoal transition-colors"
              >
                Explore services →
              </Link>
            </div>

            <div className="rounded-2xl bg-white border border-olive/15 p-5 text-center">
              <p className="font-serif text-xl text-charcoal">
                Wondering about cost?
              </p>

              <Link
                to="/pricing"
                className="inline-flex items-center mt-3 text-sm font-medium text-olive hover:text-charcoal transition-colors"
              >
                Pricing &amp; estimates →
              </Link>
            </div>

            <div className="rounded-2xl bg-white border border-olive/15 p-5 text-center">
              <p className="font-serif text-xl text-charcoal">
                Ready to ask directly?
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center mt-3 text-sm font-medium text-olive hover:text-charcoal transition-colors"
              >
                Send an inquiry →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          FINAL CTA
          =================================================================== */}
      <section className="bg-olive">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-cream/70 font-medium mb-2">
            Still have a question?
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-cream">
            Ask Ligpit directly.
          </h2>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-cream/75 leading-relaxed">
            If your situation is not covered here, send a message or tell
            Ligpit about your space through the inquiry form.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-cream text-charcoal px-8 py-3 text-sm font-medium hover:bg-gold transition-colors"
            >
              Request Availability
              <span
                className="ml-2"
                aria-hidden="true"
              >
                →
              </span>
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-cream/60 text-cream px-7 py-3 text-sm font-medium hover:bg-cream hover:text-charcoal transition-colors"
            >
              <Icon
                name="whatsapp"
                className="h-4 w-4"
              />
              Message Ligpit
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}