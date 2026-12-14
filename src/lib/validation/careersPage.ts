import { z } from "zod";
import { zUrl } from "./_primitives";

// ──────────────────────────────────────────────────────────────────────────
// /careers — one shared page for all three colleges (hiring runs through one
// HR office), backed by the `careersPage` SiteConfig key and edited at
// /admin/careers. A navy hero, then one "Apply for a job" card linking to the
// careers portal, with the HR login at its foot.
//
// The key used to hold a block-based content page (hero/breadcrumb/intro/
// blocks). None of those names is reused below, so a value stored in the old
// shape parses to the defaults rather than leaking stale copy into this page.
//
// Defaults are the page's launch copy: an unsaved key still renders a whole
// page, and the editor opens on exactly what the site is showing.
// ──────────────────────────────────────────────────────────────────────────

export const CAREERS_PAGE_LIMITS = {
  stepsMax: 10,
} as const;

const s = (max: number, fallback: string) =>
  z.string().max(max).default(fallback);

export const CareersPageSchema = z.object({
  title: s(160, "Work with JCT Institutions"),
  subtitle: s(
    400,
    "Teach, research and work with us at our Engineering, Arts & Science and Polytechnic colleges in Coimbatore.",
  ),
  cardTitle: s(120, "Apply for a job"),
  cardText: s(
    600,
    "See the open teaching and non-teaching posts and send your application online.",
  ),
  steps: z
    .array(z.string().max(200))
    .max(CAREERS_PAGE_LIMITS.stepsMax)
    .default(() => [
      "Choose the post and college",
      "Upload your CV (PDF, up to 10 MB)",
      "Track your application with your application number",
    ]),
  applyLabel: s(40, "Apply now"),
  applyHref: zUrl.default("https://careers.jct.ac.in/apply/"),
  hrNote: s(120, "JCT HR staff"),
  hrLabel: s(40, "HR Login"),
  hrHref: zUrl.default("https://careers.jct.ac.in/hr/"),
});

export type CareersPageValue = z.infer<typeof CareersPageSchema>;
