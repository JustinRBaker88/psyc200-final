import { PageLayout } from '../components/PageLayout';
import { PAGES } from '../data/pages';
import './TableOfContentsPage.css';

export function TableOfContentsPage({ onSelectPage, onRegisterSections }) {
  const listedPages = PAGES.filter((page) => page.id !== 'toc');

  return (
    <PageLayout
      pageId="toc"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      showReferences={false}
    >
      <ul className="toc-page__list">
        {listedPages.map((page) => (
          <li key={page.id} className="toc-page__item">
            <div className="toc-page__page-header">
              <span className="toc-page__badge">{page.badge}</span>
              <a
                href={`?page=${page.id}`}
                className="toc-page__page-link"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPage(page.id);
                }}
              >
                {page.title}
              </a>
            </div>

            {page.sections?.length > 0 && (
              <ul className="toc-page__sublist">
                {page.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`?page=${page.id}&section=${section.id}`}
                      className="toc-page__sublink"
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPage(page.id, section.id);
                      }}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
