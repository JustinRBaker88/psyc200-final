import { Title, Anchor, Divider } from "@mantine/core";
import { REFERENCES } from "../data/references";
import "./ReferenceList.css";

function renderApaBody(ref) {
  switch (ref.type) {
    case "dictionary":
      return (
        <>
          {ref.author}. ({ref.displayYear}). {ref.entryTitle}. In{" "}
          <em>{ref.dictionaryName}</em>. Retrieved {ref.retrievedDate}, from
        </>
      );
    case "article":
      return (
        <>
          {ref.author} ({ref.displayYear}). {ref.title}. <em>{ref.journal}</em>
          {ref.volume && (
            <>
              , <em>{ref.volume}</em>
            </>
          )}
          {ref.issue && <>({ref.issue})</>}
          {ref.pagesRange && <>, {ref.pagesRange}</>}.
        </>
      );
    case "book":
    default:
      return (
        <>
          {ref.author} ({ref.displayDate || ref.displayYear}).{" "}
          <em>{ref.title}</em>
          {ref.descriptor && <> {ref.descriptor}</>}. {ref.source}.
        </>
      );
  }
}

export function ReferenceList({
  pageId = null,
  title = "References",
  showHeader = true,
  showDivider = true,
}) {
  const entries = REFERENCES.filter(
    (ref) => !pageId || ref.pages.includes(pageId),
  );

  if (entries.length === 0) {
    return pageId ? null : (
      <p className="reference-empty">No references added yet.</p>
    );
  }

  return (
    <section
      className={
        showDivider
          ? "reference-section"
          : "reference-section reference-section--standalone"
      }
    >
      {showDivider && <Divider mb="md" />}
      {showHeader && (
        <Title order={2} size="h3" mb="sm">
          {title}
        </Title>
      )}
      {entries.map((ref) => (
        <p key={ref.id} id={`ref-${ref.id}`} className="apa-entry">
          {renderApaBody(ref)}
          {ref.url && (
            <>
              {" "}
              <Anchor href={ref.url} target="_blank" rel="noreferrer">
                {ref.url}
              </Anchor>
            </>
          )}
        </p>
      ))}
    </section>
  );
}
