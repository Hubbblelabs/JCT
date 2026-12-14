"use client";

import { LivePageEditor } from "@/components/admin/LivePageEditor";
import {
  CareersPageLayout,
  CAREERS_SECTION_LABELS,
  CAREERS_SECTION_ORDER,
  type CareersEditableSection,
} from "@/components/layout/CareersPageLayout";
import { CareersSectionInspector } from "@/components/admin/CareersSectionInspector";
import { CareersPageSchema } from "@/lib/validation";
import type { CareersPageValue } from "@/lib/validation";

export default function CareersEditorPage() {
  return (
    <LivePageEditor<CareersPageValue>
      configKey="careersPage"
      publicPath="/careers"
      title="Careers"
      subtitle="Click any part of the page to edit it. Save draft keeps changes private; Publish puts them on the live site."
      sectionHelp={{
        hero: "The banner at the top of the page: title and subtitle.",
        card: "The “Apply for a job” card: its title, text and ticked checklist.",
        apply:
          "The main button in the card, linking to the job application form.",
        hr: "The row at the foot of the card linking HR staff to their login.",
      }}
      emptyValue={() => CareersPageSchema.parse({})}
      sectionOrder={CAREERS_SECTION_ORDER}
      sectionLabels={CAREERS_SECTION_LABELS}
      initialSection="hero"
      renderPreview={({ data, onEditSection }) => (
        <CareersPageLayout
          data={data}
          editable
          onEditSection={onEditSection as (s: CareersEditableSection) => void}
        />
      )}
      renderInspector={({ section, data, onChange }) => (
        <CareersSectionInspector
          section={section}
          data={data}
          onChange={onChange}
        />
      )}
    />
  );
}
