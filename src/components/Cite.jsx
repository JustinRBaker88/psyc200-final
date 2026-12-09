import { REFERENCES } from '../data/references';
import './Cite.css';

export function Cite({ id, locator = null }) {
  const ref = REFERENCES.find((item) => item.id === id);

  if (!ref) {
    return <span className="inline-cite inline-cite--missing">(Missing Citation)</span>;
  }

  const name = ref.inTextAuthor || ref.author.split(',')[0].trim();
  const text = locator
    ? `${name}, ${ref.displayYear}, ${locator}`
    : `${name}, ${ref.displayYear}`;

  const scrollToRef = () => {
    const el = document.getElementById(`ref-${ref.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <span className="inline-cite">
      (
      <a
        href={`#ref-${ref.id}`}
        className="inline-cite__link"
        onClick={(e) => {
          e.preventDefault();
          scrollToRef();
        }}
      >
        {text}
      </a>
      )
    </span>
  );
}