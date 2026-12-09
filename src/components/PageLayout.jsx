import { useEffect } from "react";
import { Title, Group, Button, Divider } from "@mantine/core";
import { SectionNav } from "./SectionNav";
import { PAGES } from "../data/pages";
import { ReferenceList } from "./ReferenceList";
import "./PageLayout.css";

export function PageLayout({
  pageId,
  onSelectPage,
  onRegisterSections,
  sections = [],
  showReferences = true,
  children,
}) {
  const currentIndex = PAGES.findIndex((p) => p.id === pageId);
  const currentPage = PAGES[currentIndex];
  const prevPage = currentIndex > 0 ? PAGES[currentIndex - 1] : null;
  const nextPage =
    currentIndex < PAGES.length - 1 ? PAGES[currentIndex + 1] : null;

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const url = new URL(window.location.href);
    url.searchParams.set("section", sectionId);
    window.history.pushState({}, "", url);
  };

  // Register this page's subsections with the drawer menu
  useEffect(() => {
    if (onRegisterSections) {
      onRegisterSections(sections);
      return () => onRegisterSections([]);
    }
  }, [pageId, sections, onRegisterSections]);

  // Auto-scroll if opened via ?page=...&section=...
  useEffect(() => {
    const sectionParam = new URLSearchParams(window.location.search).get(
      "section",
    );
    if (sectionParam) {
      const timer = setTimeout(() => {
        const el = document.getElementById(sectionParam);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [pageId]);

  return (
    <article>
      {currentPage && (
        <Title order={1} className="page-layout__title">
          {currentPage.title}
        </Title>
      )}

      <SectionNav
        pageId={pageId}
        sections={sections}
        onSelectSection={scrollToSection}
      />

      <div>{children}</div>

      {showReferences && <ReferenceList pageId={pageId} />}

      <footer className="page-layout__footer">
        <Divider className="page-layout__divider" />
        <Group justify="space-between">
          {prevPage ? (
            <Button variant="default" onClick={() => onSelectPage(prevPage.id)}>
              ← {prevPage.title}
            </Button>
          ) : (
            <div />
          )}

          {nextPage ? (
            <Button variant="default" onClick={() => onSelectPage(nextPage.id)}>
              {nextPage.title} →
            </Button>
          ) : (
            <div />
          )}
        </Group>
      </footer>
    </article>
  );
}
