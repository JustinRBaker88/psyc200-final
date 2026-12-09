import { PageLayout } from '../components/PageLayout';
import { ReferenceList } from '../components/ReferenceList';

export function ReferencePage({ onSelectPage, onRegisterSections }) {
  return (
    <PageLayout
      pageId="references"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      showReferences={false}
    >
      <ReferenceList showHeader={false} showDivider={false} />
    </PageLayout>
  );
}