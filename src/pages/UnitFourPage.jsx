import { PageLayout } from "../components/PageLayout";
import { PageSection } from "../components/PageSection";
import { Cite } from "../components/Cite";

export const SECTIONS = [
  { id: "parenting", title: "Parenting" },
  { id: "divorce", title: "Divorce" },
  { id: "sibling-relationships", title: "Sibling Relationships" },
];

export function UnitFourPage({ onSelectPage, onRegisterSections }) {
  return (
    <PageLayout
      pageId="unit-4"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      sections={SECTIONS}
      showReferences={true}
    >
      <PageSection id="parenting" title="Parenting">
        <p></p>
      </PageSection>

      <PageSection id="divorce" title="Divorce">
        <p></p>
      </PageSection>

      <PageSection id="sibling-relationships" title="Sibling Relationships">
        <p>
          Sibling relationships are often the longest relationships across a
          person's lifespan and offer a unique developmental context distinct
          from interactions with parents or same-age peers{" "}
          <Cite id="hdtlg-2026" locator="Parenting" />. Through cooperative play
          and everyday disagreements, siblings help shape social skills such as
          empathy, sharing, negotiation, and conflict resolution{" "}
          <Cite id="hdtlg-2026" locator="Parenting" />.
        </p>

        <p>
          Research indicates that the nature of sibling conflict shifts with
          age, moving from disputes over property rights in early childhood
          toward disagreements over social control, games, and rules in middle
          childhood <Cite id="hdtlg-2026" locator="Parenting" />. Furthermore,
          the overall quality of sibling relationships is closely tied to
          parent-child communication and broader family adjustment, while
          positive sibling interactions often carry over into healthier peer
          relationships <Cite id="hdtlg-2026" locator="Parenting" />.
        </p>

        <h3>Personal Reflection</h3>
        <p>
          I never got along well with my brother. As an infant and toddler, I
          was largely well behaved, yet as I grew older I developed a temper and
          became more withdrawn. While I cannot point to a single definitive
          cause for this shift, I have always felt it was connected to my
          younger brother reaching a stage in his development where he would
          lash out at me out of jealousy over my position as the eldest and my
          stronger academic performance.
        </p>
        <p>
          This dynamic reflects how sibling conflict evolves beyond early
          disputes over possessions toward broader comparisons of competence,
          social control, and legitimacy between older and younger siblings{" "}
          <Cite id="hdtlg-2026" locator="Parenting" />. Because I
          was the older brother, the expectation was placed on me to stay calm
          and not react. Over time, withdrawing and bottling up my frustration
          became my primary coping mechanism.
        </p>
      </PageSection>
    </PageLayout>
  );
}
