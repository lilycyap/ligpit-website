// src/pages/HomeRedirect.jsx
// The homepage is a separate page (homepage/en.html and homepage/de.html).
// When someone clicks "Home" inside the app, this loads that page.
import { useEffect } from "react";

export default function HomeRedirect() {
  useEffect(() => {
    if (!import.meta.env.DEV) window.location.reload();
  }, []);

  return (
    <p className="p-10 text-center">
      {import.meta.env.DEV ? "The homepage is in homepage/en.html and de.html" : ""}
    </p>
  );
}
