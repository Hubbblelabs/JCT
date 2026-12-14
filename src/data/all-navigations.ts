export type NavChild = {
  name: string;
  href: string;
  desc?: string;
  className?: string;
  /** Set when `href` resolves to an uploaded PDF — the link opens in a new tab. */
  isFile?: boolean;
};

export type NavItem = {
  name: string;
  href: string;
  className?: string;
  /** Set when `href` resolves to an uploaded PDF — the link opens in a new tab. */
  isFile?: boolean;
  children?: NavChild[];
};

/**
 * One shared page for all three colleges — hiring runs through a single HR
 * office. Appended to the end of each college's "More" menu.
 */
const CAREERS_LINK: NavChild = {
  name: "Careers",
  href: "/careers",
  desc: "Teaching and non-teaching openings — apply online",
};

export const mainNavigation: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "Institutions",
    href: "#",
    children: [
      {
        name: "Engineering (Autonomous)",
        href: "/institutions/engineering",
        desc: "B.E, B.Tech, M.E, Ph.D programs",
      },
      {
        name: "Arts & Science",
        href: "/institutions/arts-science",
        desc: "B.Sc, B.Com, BBA programs",
      },
      {
        name: "Polytechnic",
        href: "/institutions/polytechnic",
        desc: "Mech, Agri, PetriChemical, CT programs",
      },
      {
        name: "JCT Institutions",
        href: "/",
        desc: "Explore the Excellence",
      },
    ],
  },
  { name: "About Us", href: "/about-us" },
  { name: "Accreditations", href: "/accreditations" },
  { name: "Admissions", href: "/#admissions" },
  { name: "Placements", href: "/#placements" },
  { name: "Life @ JCT", href: "/#campus-life" },
  { name: "Career", href: "/careers" },
];

export const engineeringNavigation: NavItem[] = [
  { name: "Home", href: "/institutions/engineering#top" },
  {
    name: "Institutions",
    href: "#",
    children: [
      {
        name: "Engineering (Autonomous)",
        href: "/institutions/engineering",
        desc: "B.E, B.Tech, M.E, Ph.D programs",
      },
      {
        name: "Arts & Science",
        href: "/institutions/arts-science",
        desc: "B.Sc, B.Com, BBA programs",
      },
      {
        name: "Polytechnic",
        href: "/institutions/polytechnic",
        desc: "Mech, Agri, PetriChemical, CT programs",
      },
      {
        name: "JCT Institutions",
        href: "/",
        desc: "Explore the Excellence",
      },
    ],
  },
  {
    name: "About Us",
    href: "/institutions/engineering/about",
  },
  {
    name: "Admissions",
    href: "/institutions/engineering#admissions",
  },
  {
    name: "Programs",
    href: "/institutions/engineering#programs",
  },
  {
    name: "Placements",
    href: "/institutions/engineering#placements",
  },
  {
    name: "COE",
    href: "/institutions/engineering/coe",
  },
  // The long tail of institutional pages. The first three entries are fixed by
  // how often visitors ask for them — accreditation status, then NAAC, then
  // research; everything else follows in whatever order the CMS holds.
  {
    name: "More",
    href: "#",
    children: [
      {
        name: "Affiliation & Accreditation",
        href: "/institutions/engineering/accreditations",
        desc: "Affiliation, approvals and accreditation status",
      },
      {
        name: "NAAC",
        href: "/institutions/engineering/naac",
        desc: "Appeal tables and supporting documents",
      },
      {
        name: "Research",
        href: "/institutions/engineering/research",
        desc: "Research centres, focus areas and publications",
      },
      {
        name: "Clubs & Cells",
        href: "/institutions/engineering/clubs-and-cells",
        desc: "Technical, cultural and social student bodies",
      },
      {
        name: "Committees",
        href: "/institutions/engineering/committees",
        desc: "Statutory and institutional committees",
      },
      {
        name: "Reports & Downloads",
        href: "/institutions/engineering/documents",
        desc: "Reports, disclosures, forms and downloads",
      },
      CAREERS_LINK,
    ],
  },
];

export const artsNavigation: NavItem[] = [
  { name: "Home", href: "/institutions/arts-science#top" },
  {
    name: "Institutions",
    href: "#",
    children: [
      {
        name: "Engineering (Autonomous)",
        href: "/institutions/engineering",
        desc: "B.E, B.Tech, M.E, Ph.D programs",
      },
      {
        name: "Arts & Science",
        href: "/institutions/arts-science",
        desc: "B.Sc, B.Com, BBA programs",
      },
      {
        name: "Polytechnic",
        href: "/institutions/polytechnic",
        desc: "Mech, Agri, PetriChemical, CT programs",
      },
      {
        name: "JCT Institutions",
        href: "/",
        desc: "Explore the Excellence",
      },
    ],
  },
  {
    name: "About Us",
    href: "/institutions/arts-science/about",
  },
  {
    name: "Accreditations",
    href: "/institutions/arts-science/accreditations",
  },
  {
    name: "Admissions",
    href: "/institutions/arts-science#admissions",
  },
  {
    name: "Programs",
    href: "/institutions/arts-science#programs",
  },
  {
    name: "Placements",
    href: "/institutions/arts-science#placements",
  },
  {
    name: "More",
    href: "#",
    children: [CAREERS_LINK],
  },
];

export const polytechnicNavigation: NavItem[] = [
  { name: "Home",
     href: "/institutions/polytechnic#top" },
  {
    name: "Institutions",
    href: "#",
    children: [
      {
        name: "Engineering (Autonomous)",
        href: "/institutions/engineering",
        desc: "B.E, B.Tech, M.E, Ph.D programs",
      },
      {
        name: "Arts & Science",
        href: "/institutions/arts-science",
        desc: "B.Sc, B.Com, BBA programs",
      },
      {
        name: "Polytechnic",
        href: "/institutions/polytechnic",
        desc: "Mech, Agri, PetriChemical, CT programs",
      },
      {
        name: "JCT Institutions",
        href: "/",
        desc: "Explore the Excellence",
      },
    ],
  },
  {
    name: "About Us",
    href: "/institutions/polytechnic/about",
  },
  {
    name: "Admissions",
    href: "/institutions/polytechnic#admissions",
  },
  {
    name: "Programs",
    href: "/institutions/polytechnic#programs",
  },
  {
    name: "Placements",
    href: "/institutions/polytechnic#placements",
  },
  // Same fixed head as the engineering "More" menu: affiliation first, then
  // the committee and club pages.
  {
    name: "More",
    href: "#",
    children: [
      {
        name: "Affiliation & Accreditation",
        href: "/institutions/polytechnic/accreditations",
        desc: "Affiliation, approvals and accreditation status",
      },
      {
        name: "Committees & Cells",
        href: "/institutions/polytechnic/committees",
        desc: "Committees and cells across the college",
      },
      {
        name: "Clubs & Cells",
        href: "/institutions/polytechnic/clubs-and-cells",
        desc: "Fine arts and the other student clubs",
      },
      CAREERS_LINK,
    ],
  },
];
