import { PageLayout } from "../components/PageLayout";
import { PageSection } from "../components/PageSection";
import { Cite } from "../components/Cite";
import { ContentImage } from "../components/ContentImage";
import { GlossaryTerm } from "../components/GlossaryTerm";
import smokingChartImg from "../assets/cigarette-smoking-during-pregnancy.gif";

export const SECTIONS = [
  { id: "biological-beginnings", title: "Biological Beginnings" },
  { id: "freire", title: "Freire's Levels of Consciousness" },
  { id: "teratogens", title: "Teratogens and Prenatal Risks" },
];

export function UnitThreePage({ onSelectPage, onRegisterSections }) {
  return (
    <PageLayout
      pageId="unit-3"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      sections={SECTIONS}
      showReferences={true}
    >
      <PageSection id="biological-beginnings" title="Biological Beginnings">
        <p>
          Human development begins at conception, when a sperm cell fertilizes
          an egg to form a zygote containing combined genetic material from both
          parents <Cite id="hdtlg-2026" locator="Prenatal Development" />. While
          our DNA provides the foundational blueprint,{" "}
          <GlossaryTerm id="epigenetics">epigenetics</GlossaryTerm> regulates
          how those genes are expressed—switching genes on or off in response to
          both biological specialization and environmental influences{" "}
          <Cite id="whatisepigenetics-2019" />.
        </p>

        <p>
          Following conception, the organism progresses through the germinal,
          embryonic, and fetal periods as cells divide, organs and neural
          networks form, and the body prepares for birth{" "}
          <Cite id="hdtlg-2026" locator="Prenatal Development" />.
        </p>

        <p>
          As I am not a parent and I can't remember my infancy it is hard to
          reflect on this period of development and reflect it on my personal
          development. I was born a healthy baby (9 pounds 6 ounces), I believe
          I demonstrated secure attachment, and was a relatively easy baby.
          Something that does stick out is that even though I exhibited secure
          attachment and was easy going, I later developed to be very shy and
          anxious. However, as noted temperament is only one contributing factor
          toward our later{" "}
          <GlossaryTerm id="personality">personality</GlossaryTerm>{" "}
          <Cite id="hdtlg-2026" locator="Temperament" />.
        </p>
      </PageSection>

      <PageSection
        id="freire-consciousness"
        title="Freire's Levels of Consciousness"
      >
        <p>
          Brazilian educator and philosopher Paulo Freire proposed a model of
          three levels of consciousness to explain how people perceive and
          respond to social inequity <Cite id="rendon-freire-2026" />:
        </p>

        <ul>
          <li>
            <strong>Magical Consciousness:</strong> Viewing inequity as the
            result of luck, fate, chance, or divine will, leading individuals to
            adopt an ahistorical outlook and resign themselves to conditions
            they believe are beyond their control{" "}
            <Cite id="rendon-freire-2026" />.
          </li>
          <li>
            <strong>Naive Consciousness:</strong> Individualizing inequity
            through an ahistorical, deficit-oriented lens that blames the
            victim, their family, or their culture, often resulting in
            pessimism, assimilation, or reliance on strong leaders rather than
            collective action <Cite id="rendon-freire-2026" />.
          </li>
          <li>
            <strong>Critical Consciousness:</strong> Analyzing the underlying
            institutions and social structures that produce inequity while
            recognizing one's own agency to challenge and change those systems{" "}
            <Cite id="rendon-freire-2026" />.
          </li>
        </ul>

        <p>
          Critical consciousness is further characterized by four core qualities{" "}
          <Cite id="rendon-freire-2026" />:
        </p>

        <ul>
          <li>
            <strong>Power Awareness:</strong> Knowing who holds power in society{" "}
            <Cite id="rendon-freire-2026" />.
          </li>
          <li>
            <strong>Critical Literacy:</strong> Having an analytic style of
            speaking, writing, thinking, reading, and discussing to understand
            deeper social meaning <Cite id="rendon-freire-2026" />.
          </li>
          <li>
            <strong>De-socialization:</strong> Recognizing and challenging
            stereotypes around wealth and class, racism, sexism, and other
            social inequities <Cite id="rendon-freire-2026" />.
          </li>
          <li>
            <strong>Self-Organization / Self-Education:</strong> Taking
            initiative to make changes in an undemocratic society and overcoming
            the anti-intellectualism of mass education{" "}
            <Cite id="rendon-freire-2026" />.
          </li>
        </ul>

        <h3>Personal Connection</h3>
        <p>
          When given the material on Freire's Levels of Consciousness it was one
          of the first bits of content that personally resonated with me. In
          particular the four qualities of critical consciousness immediately
          screamed leftist and socialist political theory. I felt this matched a
          lot of my political values, particularly the aspects of class
          consciousness and working-class solidarity. This made me look into
          Freire's background and I discovered that he was heavily influenced by
          Marx & Gramsci <Cite id="diaz-freire-nd" />. I was also drawn to his
          work on Pedagogy as it corresponded with my interest in becoming a
          teacher.
        </p>
      </PageSection>

      <PageSection id="teratogens" title="Teratogens and Prenatal Risks">
        <p>
          Growing up some of my earliest memories was the prevalence of smoking.
          I remember restaurants having smoking sections. I remember my mom
          smoking until when I was first grade was hospitalized with pneumonia
          (I had also been at a birthday party at an ice-rink the previous day
          to not put too much blame on my mom). Because of these memories the
          material on <GlossaryTerm id="teratogen">teratogens</GlossaryTerm>{" "}
          stood out for me and made me want to look into how changes in rates of
          smoking have changed with smoking being a major source of teratogens.
        </p>
        <p>
          Good prenatal care is essential for healthy development. An important
          step in supporting a health pregangancy is to reduce exposure to{" "}
          <GlossaryTerm id="teratogen">teratogens</GlossaryTerm>{" "}
          <Cite
            id="hdtlg-2026"
            locator="Beginnings: Conception and Prenatal Development "
          />
          . The severity of teratogenic harm depends on multiple factors,
          including the timing of exposure during critical developmental
          periods, the dosage or amount of exposure, exposure to multiple
          substances, genetic susceptibility, and biological sex{" "}
          <Cite
            id="hdtlg-2026"
            locator="Beginnings: Conception and Prenatal Development "
          />
          .
        </p>

        <h3>Alcohol and Tobacco Exposure</h3>
        <p>
          Alcohol is one of the most common teratogens and remains the leading
          preventable cause of intellectual disabilities in the United States{" "}
          <Cite
            id="hdtlg-2026"
            locator="Beginnings: Conception and Prenatal Development "
          />
          . Similarly, prenatal exposure to tobacco—including firsthand,
          secondhand, and thirdhand smoke—reduces fetal oxygen supply and
          increases risks for preterm delivery, low birth weight, altered lung
          functioning, and Sudden Infant Death Syndrome (SIDS){" "}
          <Cite
            id="hdtlg-2026"
            locator="Beginnings: Conception and Prenatal Development "
          />
          .
        </p>

        <h3>Generational Trends and Reflection</h3>
        <ContentImage
          src={smokingChartImg}
          alt="Chart showing declines in cigarette smoking during pregnancy in the United States from 2016 to 2021"
          align="center"
        >
          Number and percentage of mothers who smoked cigarettes during
          pregnancy: United States, 2016-2021. Data from{" "}
          <Cite id="cdc-smoking-2023" />. Click to enlarge.
        </ContentImage>
        <p>
          Public awareness on the harm and usage of tobacco has shifted
          drastically since the late 1980s. During my infancy and early
          childhood between 1987 and 1996, smoking during pregnancy declined
          moderately from 16.3% to 11.8% <Cite id="ebrahim-2000" />. By
          comparison, more recent national data shows maternal cigarette smoking
          during pregnancy started much lower and declined even further from
          7.2% in 2016 to 4.6% in 2021 <Cite id="cdc-smoking-2023" />. Looking
          back at when I was born in 1988, smoking and drinking during or around
          pregnancy were far more normalized than they are today, demonstrating
          how changing public health norms across historical time directly shape
          prenatal developmental.
        </p>
      </PageSection>
    </PageLayout>
  );
}
