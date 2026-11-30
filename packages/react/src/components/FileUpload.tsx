import { useId, useRef, useState, type DragEvent } from "react";
import { Button } from "./Button";
import { ErrorMessage } from "./ErrorMessage";
import "./FileUpload.css";

export interface FileUploadProps {
  /** Figma: Label (always visible) */
  label: string;
  /** Figma: Hint. Figma "Show hint" = a hint is given. */
  hint?: string;
  /** Figma: State=Error with the Error message above the drop zone */
  error?: string;
  /** Figma: State=Disabled */
  disabled?: boolean;
  /** File types the picker offers, as in the native input (".pdf,.jpg,.png") */
  accept?: string;
  /** Name sent with the form */
  name?: string;
  /** Figma: File name. The selected file (controlled). Leave undefined to let the component keep it. */
  file?: File | null;
  /** Called with the chosen or dropped file, or null after Remove */
  onFileChange?: (file: File | null) => void;
  id?: string;
  className?: string;
}

/** Material Symbols Outlined, upload_file 20 px (Figma: icon/material/upload_file). */
function UploadFileIcon() {
  return (
    <svg className="ds-file-upload__icon" viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M444-240h72v-150l57 57 51-51-144-144-144 144 51 51 57-57v150ZM263.72-96Q234-96 213-117.15T192-168v-624q0-29.7 21.15-50.85Q234.3-864 264-864h312l192 192v504q0 29.7-21.16 50.85Q725.68-96 695.96-96H263.72ZM528-624v-168H264v624h432v-456H528ZM264-792v189-189 624-624Z" />
    </svg>
  );
}

/** Material Symbols Outlined, description 20 px (Figma: icon/material/description). */
function DescriptionIcon() {
  return (
    <svg className="ds-file-upload__icon" viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M336-240h288v-72H336v72Zm0-144h288v-72H336v72ZM263.72-96Q234-96 213-117.15T192-168v-624q0-29.7 21.15-50.85Q234.3-864 264-864h312l192 192v504q0 29.7-21.16 50.85Q725.68-96 695.96-96H263.72ZM528-624v-168H264v624h432v-456H528ZM264-792v189-189 624-624Z" />
    </svg>
  );
}

/**
 * Figma: File upload. One file, chosen with the "Choose file" button or dropped on the drop zone.
 * Figma State maps to props and interaction: Default; Drag over (a file is dragged over the zone);
 * Error (`error`); Disabled (`disabled`); File selected (a file is chosen: name and Remove).
 * Focus is on the nested Button; after a file is chosen focus moves to Remove, and after Remove back to Choose file.
 */
export function FileUpload({ label, hint, error, disabled, accept, name, file, onFileChange, id, className }: FileUploadProps) {
  const auto = useId();
  const baseId = id ?? auto;
  const labelId = `${baseId}-label`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const [own, setOwn] = useState<File | null>(null);
  const current = file === undefined ? own : file;
  const [dragOver, setDragOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const removeRef = useRef<HTMLButtonElement>(null);
  const focusNext = useRef<"remove" | "choose" | null>(null);

  const set = (next: File | null) => {
    focusNext.current = next ? "remove" : "choose";
    if (file === undefined) setOwn(next);
    onFileChange?.(next);
    // Focus the control that replaced the one the user just used.
    requestAnimationFrame(() => {
      if (focusNext.current === "remove") removeRef.current?.focus();
      if (focusNext.current === "choose") zoneRef.current?.querySelector("button")?.focus();
      focusNext.current = null;
    });
  };

  const onDrag = (e: DragEvent<HTMLDivElement>, over: boolean) => {
    if (disabled) return;
    e.preventDefault();
    // dragleave also fires when the pointer moves onto a child; ignore it while still inside the zone.
    if (!over && e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setDragOver(over);
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) set(dropped);
  };

  const zoneClass = ["ds-file-upload__dropzone", dragOver && "ds-file-upload__dropzone--drag-over", error && "ds-file-upload__dropzone--error", disabled && "ds-file-upload__dropzone--disabled"].filter(Boolean).join(" ");

  return (
    <div className={["ds-file-upload", className].filter(Boolean).join(" ")} role="group" aria-labelledby={labelId}>
      <p id={labelId} className="ds-file-upload__label">{label}</p>
      {hint && <p id={hintId} className="ds-file-upload__hint">{hint}</p>}
      {error && <ErrorMessage id={errorId!}>{error}</ErrorMessage>}
      <input
        ref={input}
        type="file"
        id={baseId}
        name={name}
        accept={accept}
        disabled={disabled}
        hidden
        onChange={(e) => { const f = e.target.files?.[0]; if (f) set(f); e.target.value = ""; }}
      />
      {current ? (
        <div className="ds-file-upload__file">
          <DescriptionIcon />
          <p className="ds-file-upload__file-name">{current.name}</p>
          <button ref={removeRef} type="button" className="ds-file-upload__remove" onClick={() => set(null)} disabled={disabled}>
            Remove<span className="ds-visually-hidden"> {current.name}</span>
          </button>
        </div>
      ) : (
        <div
          ref={zoneRef}
          className={zoneClass}
          onDragEnter={(e) => onDrag(e, true)}
          onDragOver={(e) => onDrag(e, true)}
          onDragLeave={(e) => onDrag(e, false)}
          onDrop={onDrop}
        >
          <UploadFileIcon />
          <Button variant="secondary" disabled={disabled} aria-describedby={describedBy} onClick={() => input.current?.click()}>
            Choose file<span className="ds-visually-hidden">: {label}</span>
          </Button>
          <p className="ds-file-upload__drop-text">or drop a file here</p>
        </div>
      )}
    </div>
  );
}
