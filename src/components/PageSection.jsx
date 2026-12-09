import { Title } from '@mantine/core';
import './PageSection.css';

export function PageSection({ id, title, children }) {
  return (
    <section id={id} className="page-section">
      <Title order={2} size="h3" className="page-section__title">
        {title}
      </Title>
      {children}
    </section>
  );
}
