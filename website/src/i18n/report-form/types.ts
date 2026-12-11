import type { ReportFormCopy } from "./en";

export type ReportField = {
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
  placeholder?: string;
} & (
  | { kind: "text" }
  | { kind: "select"; options: Record<string, string> }
  | { kind: "checkboxes"; options: string[]; required?: never }
  | { kind: "textarea"; rows?: number; dir?: "auto"; monospace?: boolean }
  | {
      kind: "attachments";
      accept: string;
      limits: string;
      previewLabel: string;
      feedback: ReportFormCopy["attachments"]["feedback"];
    }
);

export interface ReportGroup {
  legend: string;
  grid?: boolean;
  fields: ReportField[];
}
