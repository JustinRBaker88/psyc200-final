import { HomePage, SECTIONS as homeSections } from "../pages/HomePage";
import { TableOfContentsPage } from "../pages/TableOfContentsPage";
import { UnitOnePage, SECTIONS as unitOneSections } from "../pages/UnitOnePage";
import {
  UnitThreePage,
  SECTIONS as unitThreeSections,
} from "../pages/UnitThreePage";
import { UnitFourPage, SECTIONS as unitFourSections } from "../pages/UnitFourPage";
import { GlossaryPage } from "../pages/GlossaryPage";
import { ReferencePage } from "../pages/ReferencePage";

export const PAGES = [
  {
    id: "home",
    title: "Autobiography Through a Lifespan Perspective ",
    badge: "H",
    component: HomePage,
    sections: homeSections,
  },
  {
    id: "toc",
    title: "Table of Contents",
    badge: "TOC",
    component: TableOfContentsPage,
    sections: [],
  },
  {
    id: "unit-1",
    title: "Unit 1: Metatheories",
    badge: "U1",
    component: UnitOnePage,
    sections: unitOneSections,
  },
  {
    id: "unit-3",
    title: "Unit 3: Infancy",
    badge: "U3",
    component: UnitThreePage,
    sections: unitThreeSections,
  },
  {
    id: "unit-4",
    title: "Unit 4: Family",
    badge: "U4",
    component: UnitFourPage,
    sections: unitFourSections,
  },
  {
    id: "glossary",
    title: "Glossary",
    badge: "G",
    component: GlossaryPage,
    sections: [],
  },
  {
    id: "references",
    title: "References",
    badge: "Ref",
    component: ReferencePage,
    sections: [],
  },
];
