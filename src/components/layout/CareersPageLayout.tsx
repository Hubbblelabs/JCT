"use client";

import type { MouseEvent } from "react";
import { ArrowRight, Check, LogIn } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EditableRegion } from "@/components/admin/EditableRegion";
import type { CareersPageValue } from "@/lib/validation";

/**
 * The shared /careers page: the site's standard navy hero, then one "Apply for
 * a job" card pointing at the careers portal, with the HR login at its foot.
 * Backed by the `careersPage` SiteConfig key. One component serves the public
 * route and the admin live preview (`/admin/careers`) — `editable` turns each
 * section into a click target that opens its inspector.
 */

export type CareersEditableSection = "hero" | "card" | "apply" | "hr";

export const CAREERS_SECTION_LABELS: Record<CareersEditableSection, string> = {
  hero: "Hero",
  card: "Job card",
  apply: "Apply button",
  hr: "HR login",
};

export const CAREERS_SECTION_ORDER: readonly CareersEditableSection[] = [
  "hero",
  "card",
  "apply",
  "hr",
];

export function CareersPageLayout({
  data,
  editable = false,
  onEditSection,
}: {
  data: CareersPageValue;
  editable?: boolean;
  onEditSection?: (section: CareersEditableSection) => void;
}) {
  // In the editor a click selects the section; it must not leave the page.
  const stopNav = editable
    ? (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault()
    : undefined;
  const steps = data.steps.filter((step) => step.trim() !== "");
  const region = {
    as: "div" as const,
    editable,
    onEditSection,
  };

  return (
    <main className="bg-surface text-foreground min-h-screen">
      {!editable && <Navbar forceSolidOnTop />}

      <EditableRegion {...region} section="hero" label="Hero">
        <PageHero
          title={data.title}
          subtitle={data.subtitle}
          breadcrumb={<Breadcrumb tone="dark" items={[{ label: "Careers" }]} />}
        />
      </EditableRegion>

      <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
        <article
          aria-labelledby="careers-apply-title"
          className="bg-navy noise-overlay relative mx-auto max-w-3xl overflow-hidden rounded-2xl p-6 text-white/80 shadow-[0_24px_48px_-28px_rgba(10,22,40,0.7)] md:p-9"
        >
          <div className="bg-gold/10 pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl" />

          <div className="relative">
            <EditableRegion {...region} section="card" label="Job card">
              <h2
                id="careers-apply-title"
                className="font-serif text-2xl font-bold text-white md:text-3xl"
              >
                {data.cardTitle}
              </h2>
              <div className="bg-gold mt-3 h-0.5 w-12 rounded-full" />
              {data.cardText.trim() && (
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  {data.cardText}
                </p>
              )}

              {steps.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {steps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm md:text-base"
                    >
                      <span className="border-gold/40 text-gold mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              )}
            </EditableRegion>

            {(data.applyHref.trim() || editable) && (
              <EditableRegion
                {...region}
                section="apply"
                label="Apply button"
                className="mt-7"
              >
                <a
                  href={data.applyHref || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={stopNav}
                  className="bg-gold text-navy hover:bg-gold-light focus-visible:outline-gold inline-flex w-full items-center justify-center gap-2 rounded-lg px-7 py-3 text-base font-bold shadow-lg shadow-black/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                >
                  {data.applyLabel.trim() || "Apply now"}
                  <ArrowRight size={16} />
                </a>
              </EditableRegion>
            )}

            {(data.hrHref.trim() || editable) && (
              <EditableRegion
                {...region}
                section="hr"
                label="HR login"
                className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm text-white/60">{data.hrNote}</p>
                <a
                  href={data.hrHref || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={stopNav}
                  className="border-gold/40 text-gold focus-visible:outline-gold inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <LogIn size={14} />
                  {data.hrLabel.trim() || "HR Login"}
                </a>
              </EditableRegion>
            )}
          </div>
        </article>
      </div>

      {!editable && <Footer />}
    </main>
  );
}
