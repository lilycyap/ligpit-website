// src/components/SeasonBanner.jsx
//
// Christmas 2026 announcement bar, shown above the navbar on every page.
// It hides itself automatically after LAST_DAY, so nothing needs to be
// done on the day.
//
// To remove it completely in January:
//   1. Delete this file.
//   2. In src/App.jsx, delete the line  import SeasonBanner ...
//      and the line  <SeasonBanner />
//
// IMPORTANT: the link is a normal <a href>, not a React Router <Link>.
// /christmas/ is a separate static page (public/christmas/index.html),
// so the browser must load it as a new page.

const LAST_DAY = "2026-12-23";

const CHRISTMAS_URL =
  "/christmas/?utm_source=website&utm_campaign=xmas26";

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${now.getFullYear()}-${month}-${day}`;
}

export default function SeasonBanner() {
  if (todayISO() > LAST_DAY) {
    return null;
  }

  return (
    <div className="bg-olive text-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm">
        <span>
          Christmas cleaning in Berlin: €22/hour, December dates until
          23 December.
        </span>

        <a
          href={CHRISTMAS_URL}
          className="font-semibold underline underline-offset-4 hover:text-white whitespace-nowrap"
        >
          Check your date →
        </a>
      </div>
    </div>
  );
}
