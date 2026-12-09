import './PageLink.css';

export function PageLink({ page, section = null, onSelectPage, children }) {
  const href = section ? `?page=${page}&section=${section}` : `?page=${page}`;

  return (
    <a
      href={href}
      className="page-link"
      onClick={(e) => {
        e.preventDefault();
        onSelectPage(page, section);
      }}
    >
      {children}
    </a>
  );
}