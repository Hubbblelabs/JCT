import type { Metadata } from "next";
import { CareersPageLayout } from "@/components/layout/CareersPageLayout";
import { getPublishedConfigValue } from "@/lib/site-config-server";
import { seoMetadata } from "@/lib/seo";
import { CareersPageSchema } from "@/lib/validation";

export const revalidate = 3600;

export default async function Page() {
  const value = await getPublishedConfigValue("careersPage");
  // Validate rather than cast: a hand-edited or restored value that fails the
  // schema renders the defaults instead of 500ing the page.
  const parsed = CareersPageSchema.safeParse(value ?? {});
  if (!parsed.success) {
    console.error(
      "[careers] stored value failed validation:",
      parsed.error.issues.slice(0, 5),
    );
  }
  const data = parsed.success ? parsed.data : CareersPageSchema.parse({});
  return <CareersPageLayout data={data} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    scope: "main",
    path: "/careers",
    fallbackTitle: "Careers | JCT Institutions",
    fallbackDescription:
      "Careers at JCT Institutions, Coimbatore — apply online for teaching and non-teaching positions at the Engineering, Arts & Science and Polytechnic colleges.",
  });
}
