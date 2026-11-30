// Docs text comes from ai-context/components.md and the Figma guides: when one changes, update the other.
import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton, Tooltip } from "../..";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: { label: "Ranked by streams in the selected period", placement: "right", defaultOpen: true, children: <IconButton icon="info" label="About top tracks" /> },
  decorators: [(Story) => <div style={{ padding: "var(--space-inset-2xl)", display: "flex", justifyContent: "center" }}><Story /></div>],
  parameters: { docs: { description: { component: "Short text that describes an icon-only control or adds a brief hint. Opens on hover and on keyboard focus, stays open while the pointer is over it, and closes with Esc.\n\n**When to use**\n\n- Naming an icon-only control (the trigger keeps its own label).\n- A one-line hint that is useful but not essential.\n\n**When not to use**\n\n- Essential information, errors or instructions: put them in visible text (hint, Notification banner).\n- Links, buttons or any interactive content: use Dialog.\n\n**Accessibility**\n\n- role=\"tooltip\"; the trigger gets aria-describedby, so its accessible name stays its own label.\n- Hover and focus open it; it stays while hovered and Esc closes it (WCAG 1.4.13).\n- On touch screens it opens when the trigger gets focus.\n\n**Tokens used**\n\n`--color-surface-inverse`, `--color-text-inverse`, `--layout-margin-compact`, `--radius-control`, `--size-dot`, `--space-inset-sm`, `--space-inset-xs`, `--typography-body-sm`\n\n**Figma** [Open in Figma](https://www.figma.com/design/M0pBcAnDr1iLJXpcyZ2Epa/UI-Kit-AI-Test?node-id=177-221) · **Code** [Tooltip.tsx](https://github.com/lhelfarias/Design-System-AI-Test/blob/main/packages/react/src/components/Tooltip.tsx)" } } },
};
export default meta;
type S = StoryObj<typeof Tooltip>;
export const Right: S = {};
export const Top: S = { args: { placement: "top" } };
export const Bottom: S = { args: { placement: "bottom" } };
export const Left: S = { args: { placement: "left" } };
export const ClosedUntilHoverOrFocus: S = { args: { defaultOpen: false } };
