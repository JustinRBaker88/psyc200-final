import { HoverCard } from '@mantine/core';
import { GLOSSARY } from '../data/glossary';
import { Cite } from './Cite';
import './GlossaryTerm.css';

export function GlossaryTerm({ id, children }) {
  const entry = GLOSSARY.find((item) => item.id === id);

  if (!entry) {
    return (
      <span className="glossary-term-trigger glossary-term-trigger--missing">
        {children || id}
      </span>
    );
  }

  return (
    <HoverCard width={340} shadow="md" withBorder openDelay={150} closeDelay={100}>
      <HoverCard.Target>
        <span className="glossary-term-trigger" tabIndex={0}>
          {children || entry.term}
        </span>
      </HoverCard.Target>

      <HoverCard.Dropdown>
        <p className="glossary-popover__title">{entry.term}</p>
        <p className="glossary-popover__definition">
          {entry.definition}
          {entry.citations?.map((cite, idx) => (
            <span key={idx}>
              {' '}
              <Cite id={cite.id} locator={cite.locator} />
            </span>
          ))}
        </p>
      </HoverCard.Dropdown>
    </HoverCard>
  );
}