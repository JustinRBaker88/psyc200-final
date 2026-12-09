const RAW_REFERENCES = [
  {
    id: "apa-metatheory",
    type: "dictionary",
    pages: ["unit-1", "glossary"],
    sortKey: "American Psychological Association. (n.d.). Metatheory",
    author: "American Psychological Association",
    inTextAuthor: "American Psychological Association",
    year: "n.d.",
    entryTitle: "Metatheory",
    dictionaryName: "APA dictionary of psychology",
    retrievedDate: "December 8, 2026",
    url: "https://dictionary.apa.org/metatheory",
  },
  {
    id: "hdtlg-2026",
    type: "book",
    pages: [
      "unit-1",
      "unit-3",
      "unit-4",
      "unit-5",
      "unit-6",
      "unit-7",
      "unit-8",
      "unit-9",
      "unit-10",
      "glossary",
    ],
    sortKey: "Human Development Teaching & Learning Group. (2026)",
    author: "The Human Development Teaching & Learning Group",
    inTextAuthor: "The Human Development Teaching & Learning Group",
    year: "2026",
    title: "Human development",
    source: "Portland State University",
    url: "https://pdx.pressbooks.pub/humandevelopment/",
  },
  {
    id: "guy-evans-2024",
    type: "book",
    pages: ["unit-1"],
    sortKey: "Guy-Evans, O. (2024)",
    author: "Guy-Evans, O.",
    inTextAuthor: "Guy-Evans",
    year: "2024",
    displayDate: "2024, September",
    title: "Bronfenbrenner's chronosystem theory",
    source: "Simply Psychology. ResearchGate",
    url: "https://www.researchgate.net/publication/383937281_Bronfenbrenner's_Chronosystem_Theory",
  },
  {
    id: "pew-milestones-2023",
    type: "book",
    pages: ["unit-1"],
    sortKey: "Fry, R. (2023)",
    author: "Fry, R.",
    inTextAuthor: "Fry",
    year: "2023",
    displayDate: "2023, May 23",
    title:
      "Young adults in the U.S. are reaching key life milestones later than in the past",
    source: "Pew Research Center",
    url: "https://www.pewresearch.org/short-reads/2023/05/23/young-adults-in-the-u-s-are-reaching-key-life-milestones-later-than-in-the-past/",
  },
  {
    id: "pew-financial-2026",
    type: "book",
    pages: ["unit-1"],
    sortKey: "Braga, D. (2026)",
    author: "Braga, D.",
    inTextAuthor: "Braga",
    year: "2026",
    displayDate: "2026, July 17",
    title:
      "Majorities of Americans say key financial milestones are harder for today's young adults to reach",
    source: "Pew Research Center",
    url: "https://www.pewresearch.org/short-reads/2026/07/17/majorities-of-americans-say-key-financial-milestones-are-harder-for-todays-young-adults-to-reach/",
  },
  {
    id: "whatisepigenetics-2019",
    type: "book",
    pages: ["unit-3", "glossary"],
    sortKey: "WhatIsEpigenetics. (2019)",
    author: "WhatIsEpigenetics.",
    inTextAuthor: "WhatIsEpigenetics",
    year: "2019",
    displayDate: "2019, September 1",
    title:
      "A super brief and basic explanation of epigenetics for total beginners",
    source: "What Is Epigenetics?",
    url: "https://www.whatisepigenetics.com/what-is-epigenetics/",
  },
  {
    id: "rendon-freire-2026",
    type: "book",
    pages: ["unit-3"],
    sortKey: "Rendon, L. (2026). Freire's Levels of Consciousness",
    author: "Rendon, L.",
    inTextAuthor: "Rendon",
    year: "2026",
    title: "Freire's Levels of Consciousness",
    descriptor: "[Handout]",
    source: "Canvas",
    url: "",
  },
  {
    id: "diaz-freire-nd",
    type: "dictionary",
    pages: ["unit-3"],
    sortKey: "Diaz, K. (n.d.). Paulo Freire",
    author: "Díaz, K.",
    inTextAuthor: "Díaz",
    year: "n.d.",
    entryTitle: "Paulo Freire (1921-1997)",
    dictionaryName: "Internet encyclopedia of philosophy",
    retrievedDate: "December 8, 2026",
    url: "https://iep.utm.edu/freire/",
  },
  {
    id: "cdc-smoking-2023",
    type: "book",
    pages: ["unit-3"],
    sortKey: "Martin, J. A., & Osterman, M. J. K. (2023)",
    author: "Martin, J. A., & Osterman, M. J. K.",
    inTextAuthor: "Martin & Osterman",
    year: "2023",
    title:
      "Declines in cigarette smoking during pregnancy in the United States, 2016-2021",
    source: "National Center for Health Statistics",
    url: "https://www.cdc.gov/nchs/products/databriefs/db458.htm",
  },
  {
  id: 'ebrahim-2000',
  type: 'article',
  pages: ['unit-3'],
  sortKey: 'Ebrahim, S. H., Floyd, R. L., & Merritt, R. K., II (2000)',
  author: 'Ebrahim, S. H., Floyd, R. L., & Merritt, R. K., II.',
  inTextAuthor: 'Ebrahim et al.',
  year: '2000',
  title: 'Trends in pregnancy-related smoking rates in the United States, 1987–1996',
  journal: 'JAMA',
  url: 'https://jamanetwork.com/journals/jama/fullarticle/192306',
},
];

// Automatically sort alphabetically and assign 'a', 'b', 'c' when author + year collide
function buildReferences(items) {
  const sorted = [...items].sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  const counts = {};
  sorted.forEach((item) => {
    const key = `${item.inTextAuthor}|${item.year}`;
    counts[key] = (counts[key] || 0) + 1;
  });

  const seen = {};
  return sorted.map((item) => {
    const key = `${item.inTextAuthor}|${item.year}`;
    if (counts[key] > 1) {
      const index = seen[key] || 0;
      seen[key] = index + 1;
      const suffix = String.fromCharCode(97 + index); // 0 -> 'a', 1 -> 'b'
      const displayYear =
        item.year === "n.d." ? `n.d.-${suffix}` : `${item.year}${suffix}`;
      return { ...item, displayYear };
    }
    return { ...item, displayYear: item.year };
  });
}

export const REFERENCES = buildReferences(RAW_REFERENCES);
