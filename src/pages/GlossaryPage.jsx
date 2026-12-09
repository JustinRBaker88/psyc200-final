import { PageLayout } from '../components/PageLayout';
import { Cite } from '../components/Cite';
import { GLOSSARY } from '../data/glossary';
import './GlossaryPage.css';

export function GlossaryPage({ onSelectPage, onRegisterSections }) {
  const sortedTerms = [...GLOSSARY].sort((a, b) =>
    a.term.localeCompare(b.term)
  );

  return (
    <PageLayout
      pageId="glossary"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      showReferences={true}
    >
      <p className="glossary-page__intro">
        Key psychology terms and definitions covered throughout the course that I felt were applicable to my experiences.
      </p>

      <div className="glossary-list">
        {sortedTerms.map((entry) => {
          const citations = entry.citations?.map((cite, idx) => (
            <span key={idx}>
              {' '}
              <Cite id={cite.id} locator={cite.locator} />
            </span>
          ));

          return (
            <div key={entry.id} id={entry.id} className="glossary-item">
              <h3 className="glossary-item__term">{entry.term}</h3>

              {entry.blockQuote ? (
                <blockquote className="glossary-item__blockquote">
                  {entry.definition}
                  {citations}
                </blockquote>
              ) : (
                <p className="glossary-item__definition">
                  {entry.definition}
                  {citations}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </PageLayout>
  );
}