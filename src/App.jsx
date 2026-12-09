import { useState, useEffect } from "react";
import { PAGES } from "./data/pages";
import { NavigationShell } from "./components/NavigationShell";

function getPageFromUrl() {
  const pageParam = new URLSearchParams(window.location.search).get("page");
  return PAGES.some((p) => p.id === pageParam) ? pageParam : "home";
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromUrl);
  const [pageSections, setPageSections] = useState([]);

  const handleSelectPage = (pageId, sectionId = null) => {
    setActivePage(pageId);
    const url = new URL(window.location.href);
    url.searchParams.set("page", pageId);

    if (sectionId) {
      url.searchParams.set("section", sectionId);
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      url.searchParams.delete("section");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.history.pushState({}, "", url);
  };

  useEffect(() => {
    const handlePopState = () => setActivePage(getPageFromUrl());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const currentPage = PAGES.find((p) => p.id === activePage) || PAGES;
  const ActivePageComponent = currentPage.component;

  return (
    <NavigationShell
      activePage={activePage}
      pageSections={pageSections}
      onSelectPage={handleSelectPage}
    >
      <ActivePageComponent
        onSelectPage={handleSelectPage}
        onRegisterSections={setPageSections}
      />
    </NavigationShell>
  );
}
