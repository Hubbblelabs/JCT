import { revalidatePath } from "next/cache";
import { publicCacheClear } from "@/lib/public-cache";
import { CONTENT_PAGES } from "@/lib/content-pages";

export type RevalidateTarget =
  "home" | "engineering" | "arts-science" | "polytechnic" | "all-institutions";

// Per-institution page lists, composed into "all-institutions" below so a page
// added to one institution can't drift out of the site-wide target.
// NOTE: `/institutions/<inst>/programs` is NOT a route — only
// `programs/[slug]/` exists under it, and `revalidatePath` on a path with no
// page is a silent no-op. The page that actually lists programs is
// `/courses`, which is what these lists carry.
const ENGINEERING_PATHS = [
  "/institutions/engineering",
  "/institutions/engineering/courses",
  "/institutions/engineering/events",
  "/institutions/engineering/about",
  "/institutions/engineering/coe",
  "/institutions/engineering/placements",
  "/institutions/engineering/accreditations",
  "/institutions/engineering/research",
  "/institutions/engineering/clubs-and-cells",
  "/institutions/engineering/committees",
  "/institutions/engineering/documents",
  "/institutions/engineering/naac",
  // Block-based content pages (Library, NIRF, Timeline, …) — sourced from the
  // registry so a page added there can't drift out of the institution target.
  ...CONTENT_PAGES.filter((p) => p.institution === "engineering").map(
    (p) => p.path,
  ),
];

const ARTS_SCIENCE_PATHS = [
  "/institutions/arts-science",
  "/institutions/arts-science/courses",
  "/institutions/arts-science/events",
  "/institutions/arts-science/about",
  "/institutions/arts-science/placements",
  "/institutions/arts-science/accreditations",
];

const POLYTECHNIC_PATHS = [
  "/institutions/polytechnic",
  "/institutions/polytechnic/courses",
  "/institutions/polytechnic/events",
  "/institutions/polytechnic/about",
  "/institutions/polytechnic/placements",
  "/institutions/polytechnic/accreditations",
  "/institutions/polytechnic/committees",
  "/institutions/polytechnic/clubs-and-cells",
  // An ISR redirect whose target depends on whether the Fine Arts Club is
  // listed on Clubs & Cells.
  "/institutions/polytechnic/fine-arts-club",
  ...CONTENT_PAGES.filter((p) => p.institution === "polytechnic").map(
    (p) => p.path,
  ),
];

// /sitemap.xml reads live data (published program/page/event slugs), so every
// content write refreshes it — otherwise it stays frozen at whatever
// `next build` captured until the next image rebuild, and new URLs go
// unindexed for however long that is. (/robots.txt is static, so it isn't
// listed here.)
const FEED_PATHS = ["/sitemap.xml"];

// Institution-agnostic routes served from the site root. Sourced from the
// registry for the same reason the college lists are: a footer page added
// there can't drift out of the "home" target.
const MAIN_CONTENT_PATHS = CONTENT_PAGES.filter(
  (p) => p.institution === "main" && !p.host,
).map((p) => p.path);

const TARGET_PATHS: Record<RevalidateTarget, string[]> = {
  home: [
    "/",
    "/campus-life",
    "/about-us",
    "/accreditations",
    "/events",
    // Institution-agnostic like /events: every college's posts list here.
    "/blogs",
    // Its own layout (careersPage), not a registry content page.
    "/careers",
    ...MAIN_CONTENT_PATHS,
  ],
  engineering: ENGINEERING_PATHS,
  "arts-science": ARTS_SCIENCE_PATHS,
  polytechnic: POLYTECHNIC_PATHS,
  "all-institutions": [
    "/",
    ...ENGINEERING_PATHS,
    ...ARTS_SCIENCE_PATHS,
    ...POLYTECHNIC_PATHS,
  ],
};

const SITE_CONFIG_KEY_TARGETS: Record<string, RevalidateTarget[]> = {
  // Every block-based content page revalidates its own institution. The
  // institution-agnostic ones ("main" — the footer pages under /disclaimer,
  // /privacy, /terms, /faq) are not a RevalidateTarget of their own; their routes
  // are carried by "home" via MAIN_CONTENT_PATHS above.
  ...Object.fromEntries(
    CONTENT_PAGES.map(
      (p) =>
        [p.configKey, [p.institution === "main" ? "home" : p.institution]] as [
          string,
          RevalidateTarget[],
        ],
    ),
  ),
  careersPage: ["home"],
  contact: ["all-institutions"],
  social: ["all-institutions"],
  address: ["all-institutions"],
  stats: ["home"],
  accreditations: ["all-institutions"],
  header: ["all-institutions"],
  mainHeader: ["home"],
  engineeringHeader: ["engineering"],
  artsScienceHeader: ["arts-science"],
  polytechnicHeader: ["polytechnic"],
  mainNavbar: ["home"],
  engineeringNavbar: ["engineering"],
  artsScienceNavbar: ["arts-science"],
  polytechnicNavbar: ["polytechnic"],
  footer: ["all-institutions"],
  home: ["home"],
  homeStats: ["home"],
  homeStatistics: ["home"],
  homeProspectus: ["home"],
  homePamphlet: ["home"],
  homeAdmissions: ["home"],
  whyChooseJct: ["home"],
  mainPlacementHighlights: ["home"],
  engineeringPlacementHighlights: ["engineering"],
  artsSciencePlacementHighlights: ["arts-science"],
  polytechnicPlacementHighlights: ["polytechnic"],
  engineeringPlacementInfo: ["engineering"],
  artsSciencePlacementInfo: ["arts-science"],
  polytechnicPlacementInfo: ["polytechnic"],
  lifeAtJct: ["home"],
  // The strip is server-rendered into the chrome of every public page, so
  // these are also in SITE_WIDE_CONFIG_KEYS, and that set wins. Kept here so
  // the keys still have a mapping if they ever leave it.
  engineeringAnnouncement: ["engineering", "home"],
  artsScienceAnnouncement: ["arts-science", "home"],
  polytechnicAnnouncement: ["polytechnic", "home"],
  engineeringHero: ["engineering"],
  engineeringMetrics: ["engineering"],
  engineeringFacilities: ["engineering"],
  engineeringResearchHighlights: ["engineering"],
  engineeringAdmissions: ["engineering"],
  engineeringLifeAtJct: ["engineering"],
  engineeringUpcomingEvents: ["engineering"],
  artsScienceUpcomingEvents: ["arts-science"],
  polytechnicUpcomingEvents: ["polytechnic"],
  artsScienceHero: ["arts-science"],
  artsScienceAddOnPrograms: ["arts-science"],
  artsScienceCareerCentre: ["arts-science"],
  artsScienceHeroStats: ["arts-science"],
  artsScienceLifeAtJct: ["arts-science"],
  artsScienceAdmissions: ["arts-science"],
  polytechnicHero: ["polytechnic"],
  polytechnicLifeAtJct: ["polytechnic"],
  polytechnicAdmissions: ["polytechnic"],
  mainAbout: ["home"],
  engineeringAbout: ["engineering"],
  artsScienceAbout: ["arts-science"],
  polytechnicAbout: ["polytechnic"],
  engineeringCoe: ["engineering"],
  engineeringResearch: ["engineering"],
  engineeringClubs: ["engineering"],
  engineeringCommittees: ["engineering"],
  engineeringDocuments: ["engineering"],
  polytechnicCommittees: ["polytechnic"],
  polytechnicClubs: ["polytechnic"],
  // Legacy: no editor writes it any more, but the Clubs & Cells page still
  // starts from it until `polytechnicClubs` is saved (see polytechnic-clubs.ts).
  polytechnicFineArtsClub: ["polytechnic"],
  campusLifePage: ["home"],
  mainAccreditations: ["home"],
  engineeringAccreditations: ["engineering"],
  engineeringNaac: ["engineering"],
  artsScienceAccreditations: ["arts-science"],
  polytechnicAccreditations: ["polytechnic"],
  // Meta tags are read inside generateMetadata, so every page in the scope
  // has to be re-rendered for a title/description change to take effect.
  mainSeo: ["home"],
  engineeringSeo: ["engineering"],
  artsScienceSeo: ["arts-science"],
  polytechnicSeo: ["polytechnic"],
  // Rendered in the root layout, so it affects every public page — which is
  // why it is also in SITE_WIDE_CONFIG_KEYS, and that set wins. Kept here so
  // the key still has a mapping if it ever leaves that set.
  floatingElements: ["home", "all-institutions"],
};

/**
 * Dynamic detail routes. `revalidatePath` needs the route *pattern* plus the
 * "page" type for these — passing a concrete URL only clears that one entry,
 * which would leave every other slug stale after an edit.
 */
const DYNAMIC_PAGE_PATTERNS: Partial<Record<RevalidateTarget, string[]>> = {
  engineering: [
    "/institutions/engineering/committees/[slug]",
    "/institutions/engineering/clubs-and-cells/[slug]",
  ],
  polytechnic: [
    "/institutions/polytechnic/committees/[slug]",
    "/institutions/polytechnic/clubs-and-cells/[slug]",
  ],
};
DYNAMIC_PAGE_PATTERNS["all-institutions"] = [
  ...(DYNAMIC_PAGE_PATTERNS.engineering ?? []),
  ...(DYNAMIC_PAGE_PATTERNS.polytechnic ?? []),
];

export function revalidateTargets(...targets: RevalidateTarget[]): void {
  publicCacheClear();
  const paths = new Set<string>();
  const patterns = new Set<string>();
  for (const t of targets) {
    for (const p of TARGET_PATHS[t] ?? []) paths.add(p);
    for (const p of DYNAMIC_PAGE_PATTERNS[t] ?? []) patterns.add(p);
  }
  for (const p of FEED_PATHS) paths.add(p);
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      /* non-fatal */
    }
  }
  for (const pattern of patterns) {
    try {
      revalidatePath(pattern, "page");
    } catch {
      /* non-fatal */
    }
  }
}

/**
 * Every News & Events detail page. Each one lists the latest entries beside
 * the article, so adding, editing or hiding any event changes all of them.
 */
export function revalidateEventDetailPages(): void {
  try {
    revalidatePath("/events/[slug]", "page");
  } catch {
    /* non-fatal */
  }
}

/**
 * Every blog post page. Each one lists related posts beside the article, so
 * adding, editing, hiding or deleting any post changes the others too.
 */
export function revalidateBlogDetailPages(): void {
  try {
    revalidatePath("/blogs/[slug]", "page");
  } catch {
    /* non-fatal */
  }
}

export function revalidatePaths(...paths: string[]): void {
  publicCacheClear();
  for (const path of [...paths, ...FEED_PATHS]) {
    try {
      revalidatePath(path);
    } catch {
      /* non-fatal */
    }
  }
}

/**
 * Drop every cache the app owns: the in-memory public API cache and the whole
 * ISR/data cache tree.
 *
 * The targeted helpers above are the right tool after a single write — they
 * know which pages a change can possibly affect. This is for writes too broad
 * to enumerate (restore, reset, the site chrome) and for the operator's Clear
 * cache button, which covers what no route can see: a document edited directly
 * in the database. `revalidatePath("/", "layout")` invalidates the root layout
 * and therefore every page beneath it, which is every public route including
 * the dynamic detail pages the path lists don't enumerate.
 *
 * Nothing is re-rendered here. Route handlers only *mark* paths stale, so the
 * cost lands on the next visitor to each page rather than on this request.
 */
export function revalidateEverything(): void {
  publicCacheClear();
  revalidatePath("/", "layout");
}

/**
 * Keys rendered by the site chrome, which now comes from a layout above every
 * public route (see `SiteChrome`). A menu edit therefore changes pages the
 * per-institution path lists don't enumerate — program detail pages, `/p/[slug]`,
 * `/events/[slug]`, the footer's content pages — so these invalidate the whole
 * tree rather than a target list that would leave the old menu baked into every
 * detail page until its own ISR window expired.
 */
const SITE_WIDE_CONFIG_KEYS = new Set([
  "header",
  "mainHeader",
  "engineeringHeader",
  "artsScienceHeader",
  "polytechnicHeader",
  "mainNavbar",
  "engineeringNavbar",
  "artsScienceNavbar",
  "polytechnicNavbar",
  "footer",
  // The announcement strip is part of the same chrome (SITE_CHROME_CONFIG_KEYS
  // in site-config-server.ts). Targeting the college and "home" lists alone
  // left it stale on every program, CMS-page, event and blog detail page — a
  // full day on program pages — after an urgent notice was published.
  "engineeringAnnouncement",
  "artsScienceAnnouncement",
  "polytechnicAnnouncement",
  // Server-rendered in the root layout (GlobalConfig), so it is baked into
  // every public page, detail routes included.
  "floatingElements",
]);

export function revalidateForConfigKey(key: string): void {
  // Clear the in-memory public API cache so client-side fetches get fresh
  // data (the /api/public/* routes are dynamic — revalidatePath can't
  // invalidate them).
  publicCacheClear();
  if (SITE_WIDE_CONFIG_KEYS.has(key)) {
    revalidateEverything();
    return;
  }
  const targets = SITE_CONFIG_KEY_TARGETS[key];
  if (targets?.length) revalidateTargets(...targets);
}
