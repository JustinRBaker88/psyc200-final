import { PageLayout } from "../components/PageLayout";
import { PageLink } from "../components/PageLink";
import { PageSection } from "../components/PageSection";
import { ContentImage } from "../components/ContentImage";
import santaPictureImg from "../assets/about-me/santa-picture.jpg";
import thirdGradeImg from "../assets/about-me/third-grade.jpg";
import highschoolGradImg from "../assets/about-me/highschool-graduation.jpg";
import collegeGradImg from "../assets/about-me/college-graduation.jpg";
import marriedImg from "../assets/about-me/married.jpg";
import metalClubImg from "../assets/about-me/metal-club.jpg";

const ABOUT_ME_IMAGES = [
  {
    src: santaPictureImg,
    alt: "Childhood Santa picture",
    caption: "Santa picture with my brother, 1991.",
  },
  {
    src: thirdGradeImg,
    alt: "Third grade class picture",
    caption: "Middle row, fourth from the left",
  },
  {
    src: highschoolGradImg,
    alt: "High school graduation",
    caption: "High school graduation.",
  },
  {
    src: metalClubImg,
    alt: "UW Metal Club",
    caption: "I used to have hair, I still listen to metal.",
  },
  {
    src: marriedImg,
    alt: "Wedding photo",
    caption: "Wedding day.",
  },
  {
    src: collegeGradImg,
    alt: "College graduation",
    caption: "College graduation.",
  },
];

export const SECTIONS = [
  { id: "introduction", title: "Project Introduction" },
  { id: "about-me", title: "About Me" },
  { id: "overview", title: "Site Overview" },
];

export function HomePage({ onSelectPage, onRegisterSections }) {
  return (
    <PageLayout
      pageId="home"
      onSelectPage={onSelectPage}
      onRegisterSections={onRegisterSections}
      sections={SECTIONS}
      showReferences={false}
    >
      <PageSection id="introduction" title="Project Introduction">
        <p>
          Hello, my name is Justin Baker and this is my final project for
          PSYC&amp;200 Lifespan Psychology. This project serves the purpose of
          taking my personal experiences throughout my life and applying the
          lifespan perspective of development psychology to demonstrate an
          understanding of theories, models, frameworks, and key developmental
          concepts presented through the course. I will be presenting these
          experiences and content through a scientific lens and academic
          citations throughout.
        </p>

        <p>
          In keeping with the goal of presenting the content of the course
          through the lens of my own experiences and through a creative medium
          I'm using my background as a software developer to build a website for
          the project and to present the content in an interactive and dynamic
          manner.
        </p>
      </PageSection>

      <PageSection id="about-me" title="About Me">
        <p>
          I don't really like talking about myself and given that I intend to
          host this online I don't want to go into too many personal details.
          However, as mentioned before my name is Justin Baker. I was born in
          1988 in Seattle and have lived in the greater Seattle area all of my
          life. I graduated high school in West Seattle, attended and graduated
          from the University of Washington. I have a Bachelor of Science in
          Computer Science and worked as a software developer for over five
          years. I'm currently returning to school with the hopes of potentially
          becoming a teacher. I've been married to my wife nearly 8 years.
        </p>
        <p>
          Outside work I enjoy playing video games, listening to metal music,
          watching anime, going on hikes, walking my dog, swimming, and reading.
        </p>

        <ContentImage align="center" images={ABOUT_ME_IMAGES} />
        <p>
          I will be tying some of these personal details back into concepts
          covered in the course as appropriate in pages dedicated to each unit.
          So look forward to seeing some of these pictures again when I cover topics 
          like identity development. I don't consider myself to very visually creative, 
          so I will try to use creativity in the way the content is structured and interactive 
          functionality.
        </p>
      </PageSection>

      <PageSection id="overview" title="Site Overview">
        <p>
          Use the top navigation bar or the{" "}
          <PageLink page="toc" onSelectPage={onSelectPage}>
            Table of Contents
          </PageLink>{" "}
          page to go through the contents of the project.
        </p>
        <p>
          Each page contains a footer for navigating to the previous and next
          section.
        </p>
        <p>
          Pages with citations will feature dynamic reference lists as the last
          section on the page as well as be collated into the dedicated master{" "}
          <PageLink page="references" onSelectPage={onSelectPage}>
            reference page.
          </PageLink> There will also be inline glossary terms for viewing indivdual terms
          that are collated in the <PageLink page="glossary" onSelectPage={onSelectPage}>glossary.</PageLink>
        </p>
      </PageSection>
    </PageLayout>
  );
}
