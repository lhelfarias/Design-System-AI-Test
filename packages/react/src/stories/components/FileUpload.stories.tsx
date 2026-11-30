// Docs text comes from ai-context/components.md and the Figma guides: when one changes, update the other.
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileUpload } from "../..";

const meta: Meta<typeof FileUpload> = {
  title: "Components/File upload",
  component: FileUpload, args: { label: "Upload a file", hint: "PDF, JPG or PNG, up to 10 MB", accept: ".pdf,.jpg,.jpeg,.png" },
  parameters: { docs: { description: { component: "Lets the user choose one file, with the Choose file button or by dropping it on the drop zone. Follows Textarea: label, hint and Error message above the field.\n\n**When to use**\n\n- One file the service needs (proof of income, an ID)\n\n**When not to use**\n\n- Several files at once: not designed yet\n\n**Accessibility**\n\n- Visible label; the group is named by it, and the Choose file button adds it as hidden text (\"Choose file: Upload a file\")\n- Hint and error linked to the button with aria-describedby\n- Error and Drag over use a 2 px border, not only color\n- After a file is chosen focus moves to Remove (\"Remove report.pdf\"); after Remove it returns to Choose file\n- Remove is a button styled as the Link: it acts on the page\n\n**Tokens used**\n\n`--typography-label`, `--typography-body-sm`, `--typography-body`, `--color-text-default`, `--color-text-muted`, `--color-text-disabled`, `--color-text-link`, `--color-surface-default`, `--color-surface-brand-subtle`, `--color-border-control`, `--color-border-focus`, `--color-border-error`, `--color-action-disabled-*`, `--border-width-default`, `--border-width-strong`, `--radius-control`, `--space-inset-xl`, `--space-inset-lg`, `--space-inset-sm`, `--space-stack-xs`, `--space-stack-sm`, `--space-inline-sm`, `--size-indicator`, `--size-target-min`\n\n**Figma** [Open in Figma](https://www.figma.com/design/M0pBcAnDr1iLJXpcyZ2Epa/UI-Kit-AI-Test?node-id=180-320) · **Code** [FileUpload.tsx](https://github.com/lhelfarias/Design-System-AI-Test/blob/main/packages/react/src/components/FileUpload.tsx)" } } },
};
export default meta;
type S = StoryObj<typeof FileUpload>;
export const Default: S = {};
export const WithError: S = { args: { error: "Select a file to upload" } };
export const Disabled: S = { args: { disabled: true } };
export const FileSelected: S = { args: { file: new File(["%PDF"], "report.pdf", { type: "application/pdf" }) } };
