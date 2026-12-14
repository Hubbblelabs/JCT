"use client";

import {
  FormGrid,
  StringList,
  TextArea,
  TextInput,
} from "@/components/admin/inputs";
import type { CareersPageValue } from "@/lib/validation";

export function CareersSectionInspector({
  section,
  data,
  onChange,
}: {
  section: string;
  data: CareersPageValue;
  onChange: (next: CareersPageValue) => void;
}) {
  const patch = (p: Partial<CareersPageValue>) => onChange({ ...data, ...p });

  switch (section) {
    case "hero":
      return (
        <FormGrid>
          <TextInput
            label="Title"
            span={5}
            value={data.title}
            placeholder="Work with JCT Institutions"
            onChange={(e) => patch({ title: e.target.value })}
          />
          <TextArea
            label="Subtitle"
            span={7}
            rows={3}
            value={data.subtitle}
            onChange={(e) => patch({ subtitle: e.target.value })}
          />
        </FormGrid>
      );

    case "card":
      return (
        <FormGrid>
          <TextInput
            label="Card title"
            span="full"
            value={data.cardTitle}
            placeholder="Apply for a job"
            onChange={(e) => patch({ cardTitle: e.target.value })}
          />
          <TextArea
            label="Card text"
            span="full"
            rows={3}
            value={data.cardText}
            onChange={(e) => patch({ cardText: e.target.value })}
          />
          <StringList
            label="Checklist"
            span="full"
            hint="The ticked points under the card text. Empty lines are not shown."
            values={data.steps}
            placeholder="Upload your CV (PDF, up to 10 MB)"
            onChange={(steps) => patch({ steps })}
          />
        </FormGrid>
      );

    case "apply":
      return (
        <FormGrid>
          <TextInput
            label="Button label"
            span={4}
            value={data.applyLabel}
            placeholder="Apply now"
            onChange={(e) => patch({ applyLabel: e.target.value })}
          />
          <TextInput
            label="Link"
            span={8}
            inline={false}
            value={data.applyHref}
            placeholder="https://careers.jct.ac.in/apply/"
            hint="Where applicants fill in the job application. Leave empty to hide the button."
            onChange={(e) => patch({ applyHref: e.target.value })}
          />
        </FormGrid>
      );

    case "hr":
      return (
        <FormGrid>
          <TextInput
            label="Note"
            span={4}
            value={data.hrNote}
            placeholder="JCT HR staff"
            onChange={(e) => patch({ hrNote: e.target.value })}
          />
          <TextInput
            label="Button label"
            span={4}
            value={data.hrLabel}
            placeholder="HR Login"
            onChange={(e) => patch({ hrLabel: e.target.value })}
          />
          <TextInput
            label="Link"
            span="full"
            inline={false}
            value={data.hrHref}
            placeholder="https://careers.jct.ac.in/hr/"
            hint="The HR staff sign-in on the careers portal. Leave empty to hide the row."
            onChange={(e) => patch({ hrHref: e.target.value })}
          />
        </FormGrid>
      );

    default:
      return null;
  }
}
