import './SectionNav.css';

export function SectionNav({ pageId, sections = [], label = 'Sections', onSelectSection }) {
  if (sections.length === 0) return null;

  return (
    <nav className="section-nav" aria-label={label}>
      {label && <p className="section-nav__label">{label}</p>}
      <ul className="section-nav__list">
        {sections.map((section) => (
          <li key={section.id} className="section-nav__item">
            <a
              href={`?page=${pageId}&section=${section.id}`}
              className="section-nav__link"
              onClick={(e) => {
                e.preventDefault();
                onSelectSection(section.id);
              }}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
