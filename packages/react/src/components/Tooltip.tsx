import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import "./Tooltip.css";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

/**
 * Figma: Tooltip (Placement=Top/Bottom/Left/Right, Label).
 * Short text that describes its trigger. The trigger is the only child: an Icon button or another focusable control.
 * Opens on hover and on keyboard focus, stays open while the pointer is over it, closes with Esc (WCAG 1.4.13).
 * The trigger gets aria-describedby pointing to the tooltip, so its accessible name stays its own label.
 * Text only: never put links, buttons or essential information in a tooltip.
 */
export function Tooltip({ label, placement = "top", defaultOpen = false, children }: { label: string; placement?: TooltipPlacement; defaultOpen?: boolean; children: ReactNode }) {
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(defaultOpen);

  // Link the trigger to the tooltip without changing the trigger component's API.
  useEffect(() => {
    const trigger = ref.current?.querySelector<HTMLElement>("button, a[href], input, select, textarea, [tabindex]");
    if (!trigger) return;
    const previous = trigger.getAttribute("aria-describedby");
    trigger.setAttribute("aria-describedby", previous ? `${previous} ${id}` : id);
    return () => { if (previous) trigger.setAttribute("aria-describedby", previous); else trigger.removeAttribute("aria-describedby"); };
  }, [id]);

  // Esc dismisses without moving focus or hover.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      ref={ref}
      className="ds-tooltip-anchor"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <span id={id} role="tooltip" className={`ds-tooltip ds-tooltip--${placement}`} hidden={!open}>{label}</span>
    </span>
  );
}
