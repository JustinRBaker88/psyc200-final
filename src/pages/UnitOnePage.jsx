import { PageLayout } from "../components/PageLayout";
import { PageSection } from "../components/PageSection";
import { ContentImage } from "../components/ContentImage";
import { ContentTable } from "../components/ContentTable";
import { GlossaryTerm } from "../components/GlossaryTerm";
import { Cite } from "../components/Cite";
import bronfenbrennerImg from "../assets/personal-Bronfenbrenner-ecological-systems.png";

export const SECTIONS = [
  { id: "what-is-dev-psych", title: "What is Developmental Psychology?" },
  { id: "metatheories", title: "Metatheories in Developmental Psychology" },
  { id: "application", title: "Application to Me" },
  { id: "ecological-systems", title: "Ecological Systems Applied" },
];

const GENERATIONS_HEADERS = ["Generation", "Born between..."];

const GENERATIONS_ROWS = [
  ["Silent Generation", "1928 and 1945"],
  ["Baby Boomers", "1946 and 1964"],
  ["Generation X", "1965 and 1980"],
  ["Millennials", "1982 and 1996"],
  ["Generation Z", "1997 and 2009"],
  ["Generation Alpha", "2010 and 2024"],
];

const AGE_PERIODS_HEADERS = ["Age Period", "Description"];

const AGE_PERIODS_ROWS = [
  [
    "Prenatal",
    "Starts at conception, continues through implantation in the uterine wall by the embryo, and ends at birth.",
  ],
  [
    "Infancy and Toddlerhood",
    "Starts at birth and continues to two years of age.",
  ],
  ["Early Childhood", "Starts at two years of age until six years of age."],
  [
    "Middle and Late Childhood",
    "Starts at six years of age and continues until the onset of puberty.",
  ],
  ["Adolescence", "Starts at the onset of puberty until 18."],
  ["Emerging Adulthood", "Starts at 18 until 25."],
  ["Early Adulthood", "Starts at 25 until 40-45."],
  ["Middle Adulthood", "Starts at 40-45 until 65."],
  ["Late Adulthood", "Starts at 65 onward."],
];

export function UnitOnePage({ onSelectPage, onRegisterSections }) {
  return (
    <PageLayout
      pageId="unit-1"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      sections={SECTIONS}
      showReferences={true}
    >
      <PageSection
        id="what-is-dev-psych"
        title="What is Developmental Psychology?"
      >
        <p>
          <GlossaryTerm id="lifespan-development">
            Lifespan development
          </GlossaryTerm>{" "}
          studies how people grow, adapt, and maintain stability across multiple
          psychological domains through a person's entire lifespan.{" "}
          <Cite id="hdtlg-2026" locator="What is Development?" />.
        </p>
        <p>
          Unlike older perspectives on viewing development with fixed stages and
          focusing on infants and children, the lifespan approach considers a
          multitude of factors such as{" "}
          <GlossaryTerm id="culture">culture</GlossaryTerm> and{" "}
          <GlossaryTerm id="socioeconomic-status">
            socioeconomic status
          </GlossaryTerm>{" "}
          and domains like physical, cognitive, and psychosocial{" "}
          <Cite id="hdtlg-2026" locator="What is Development?" />.
        </p>
        <p>This perspective is guided by seven core principles:</p>
        <ul>
          <li>Development is lifelong.</li>
          <li>Development is multidirectional and multidimensional.</li>
          <li>Development includes both gains and losses.</li>
          <li>Development is characterized by plasticity.</li>
          <li>Development is embedded in historical and cultural contexts.</li>
          <li>Development is multiply determined.</li>
          <li>Development is multidisciplinary.</li>
        </ul>
        <Cite id="hdtlg-2026" locator="What is Development?" />
      </PageSection>

      <PageSection
        id="metatheories"
        title="Metatheories in Developmental Psychology"
      >
        <p>
          A <GlossaryTerm id="metatheory" /> acts as a lens or a worldview that
          shapes how a researcher evaluate various frameworks and theroies{" "}
          <Cite id="apa-metatheory" />. In developmental psychology, major
          metatheoretical perspectives include maturation, mechanistic,
          organismic, , and contextual meta-theories{" "}
          <Cite id="hdtlg-2026" locator="What is Development?" />.
        </p>
        <p>
          The metatheories that are used have changed over time and tend to
          build on top of the work of previous researchers and change in
          response to advances in understanding, scientific research, cultural
          changes <Cite id="hdtlg-2026" locator="What is Development?" />.
        </p>
      </PageSection>

      <PageSection id="application-to-me" title="Application to Me">
        <p>
          As laid out in this chapter understanding development requires
          accounting for a multitude of different factors. I want to focus on my
          position as part of the millenial generation and and current period of
          development of being in early adulthood.
        </p>

        <ContentTable headers={GENERATIONS_HEADERS} rows={GENERATIONS_ROWS}>
          Table 1. Generational cohorts by birth year{" "}
          <Cite id="hdtlg-2026" locator="What is Development?" />.
        </ContentTable>

        <ContentTable headers={AGE_PERIODS_HEADERS} rows={AGE_PERIODS_ROWS}>
          Table 2. Periods of human development across the lifespan{" "}
          <Cite id="hdtlg-2026" locator="What is Development?" />.
        </ContentTable>

        <h3>Cohort and Stage Context</h3>
        <p>
          I was born right in the middle of the millenial generation (1982-1996)
          and that leaves me in the later portion of Early Adulthood (ages 25 to
          40-45) <Cite id="hdtlg-2026" locator="What is Development?" />.
          Research shows that Millennials and recent young adults have
          frequently experienced delayed or non-linear transitions through
          traditional adult milestones compared to earlier generations, with
          only 22% married by age 25 compared to 63% in 1980{" "}
          <Cite id="pew-milestones-2023" />. Compared to my parents I was not
          married or a home owner until more than a decade after they had
          accomplished the same despite having a college degree where they did
          not. Similary Just 17% of 25-year-olds in 2021 had a child, compared
          with 39% in 1980 <Cite id="pew-milestones-2023" />. This is case where
          I'm even further behind and due to lays of with me and my wife may
          never reach. Research also shows that most Americans that financial
          milestones like buying a home (87%), paying for college (82%), and
          navigating the job market (64%) are harder today than for their
          parents' generation <Cite id="pew-financial-2026" />. I was fortunate
          enough to be able to buy a home a few years ago, but issues with
          navigating the job market has made keeping that home difficult and
          further relates to struggles a lot of people in my cohort are facing.
        </p>
      </PageSection>

      <PageSection id="ecological-systems" title="Ecological Systems Applied">
        <p>
          Urie Bronfenbrenner's ecological systems model provides a framework
          for understanding the intersection of many many contextual influences
          on human development and builds on the history of previous models to
          incorporate the multitude of frameworks and the complexity of elements
          that come together to influence our development{" "}
          <Cite id="hdtlg-2026" locator="Contextual Perspectives" />.
        </p>

        <ContentImage
          src={bronfenbrennerImg}
          size="lg"
          alt="Application of Bronfenbrenner's Ecological Systems Theory to my life"
          align="center"
        >
          My application of Bronfenbrenner's Ecological System Theory
          highlighting aspects of my personal history, experiences, values, and
          beliefs that I feel were central to development. Click to expand.
        </ContentImage>

        <h3>Microsystem</h3>
        <p>
          Microsystems encompass local face-to-face interactions and the people
          interacting directly with the developing person, such as parents,
          friends, and teachers{" "}
          <Cite id="hdtlg-2026" locator="Contextual Perspectives" />. As an
          individual with parents, teachers, friends, and numerous other people
          that I interacted with directly as I developed, the microsystem
          applies directly to my day-to-day growth.
        </p>

        <h3>Mesosystem</h3>
        <p>
          Mesosystems encompass interactions between different microsystems,
          such as homework, school sports, and family counseling{" "}
          <Cite id="hdtlg-2026" locator="Contextual Perspectives" />. Growing
          up, my mom worked nights as a bartender. Due to this schedule, she was
          able to volunteer as a chaperone during school trips and participate
          in kindergarten and preschool-linked parent co-op childcare. These
          interactions connected multiple microsystems and facilitated my mom
          being more involved across both my family and school microsystems than
          many other working-class parents.
        </p>

        <h3>Exosystem</h3>
        <p>
          Exosystems encompass settings that the developing person does not
          directly interact with, but that nevertheless impact their
          development, such as a parent's workplace, a local government board,
          or the school district{" "}
          <Cite id="hdtlg-2026" locator="Contextual Perspectives" />. Because of
          my mom's night shifts as a bartender, I spent a lot of evenings on my
          own or with babysitters and had to figure out how to cook for myself
          relatively early. I view this as being directly impacted by the
          exosystem of her workplace without actually being there.
        </p>

        <h3>Macrosystem</h3>
        <p>
          Macrosystems encompass larger organizational structures and cultural
          institutions, such as capitalism, liberal democracy, and the criminal
          justice system{" "}
          <Cite id="hdtlg-2026" locator="Contextual Perspectives" />. As a
          person living in modern society, macrosystems apply directly to my own
          and everyone else's development. Specifically, living under the
          American variant of capitalism. This requires those who do not own
          capital to sell their labor in exchange for wages. I think this
          directly influence how I was raised feeling ashamed of being poor and
          absorbing the anxiety my mom carried regarding household expenses.
        </p>

        <h3>Chronosystem</h3>
        <p>
          Chronosystems encompass the dimension of time and relate to personal
          or societal events, like parental divorce, COVID-19, or 9/11—that
          happen during a person's life and affect their development{" "}
          <Cite id="guy-evans-2024" />. A major chronosystem event in my
          personal development was the great recession. This happened right as I
          was reaching adolescence. It was a difficult time for myself and other
          millenials to try to find work after graduating and as someone who
          struggled a lot with employment in this period it had longstanding
          repercussion on lifetime earning potential and ability to reach life
          landmarks like moving out and being able to afford to start a family.
        </p>
      </PageSection>
    </PageLayout>
  );
}
