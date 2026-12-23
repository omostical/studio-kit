"use client";

import * as React from "react";
import { CircleAlert, Upload, Plus, RotateCcw, Trash2, X } from "@/icons";
import { cn } from "@/lib/utils";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Spinner } from "../Spinner/Spinner";
import { Thumbnail, type ThumbnailType } from "../Thumbnail/Thumbnail";
import { Tooltip } from "../Tooltip/Tooltip";

/**
 * FileUpload — Figma: StudioKIT 2.0 › File Upload (5157:3056), with Dropzone (5155:3828) and File (557:88402).
 *
 * A labelled field for attaching files: an Upload button (Type Button) or a dashed drop area (Type Dropzone), with
 * the files below it as `FileUploadItem`s. A real file input sits behind both, so the field works without drag and
 * drop; the drop area is a button too (Enter or Space opens the file picker).
 *
 * FileUpload hands the chosen or dropped files to `onFilesSelected` and keeps no list itself: you keep the files in
 * state, check type and size, upload them, and render one `FileUploadItem` per file with its status.
 *
 * Dropzone (Area): 1px dashed border/control, Container/md corners, 40px padding, a 24px upload icon and Label/Small
 * text/body. Hover or a file dragged over it: bg/fill/ghost-hover and border/control-hover; pressed:
 * ghost-pressed and border/control-pressed; disabled: border/control-disabled and text/secondary.
 * File: Container/md corners, 12px padding (16px on the left) on bg/fill/tertiary-subtle (bg/fill/danger-subtle
 * for an error); name Label/Strong/Small, size and progress Label/Small text/secondary.
 */

export interface FileUploadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Field label ("Attachments"). Required: it names the upload button for screen readers. */
  label: React.ReactNode;
  /** Say which files are accepted and how big they may be, before people choose ("PDF or PNG, up to 10 MB"). */
  helperText?: React.ReactNode;
  /** An error about the field as a whole ("Add at least one receipt."). Errors about one file go on its `FileUploadItem`. */
  error?: React.ReactNode;
  /** Mark the field as optional. */
  optional?: boolean;
  /** Figma "Type": `button` (an Upload button, default) or `dropzone` (a dashed area to click or drop files on). */
  type?: "button" | "dropzone";
  /** File types the picker offers, as for `<input accept>`: ".pdf,image/*". Dropped files aren't filtered: check them in `onFilesSelected`. */
  accept?: string;
  /** Allow several files at once. Default true. */
  multiple?: boolean;
  /** Called with the files people chose or dropped. */
  onFilesSelected?: (files: File[]) => void;
  /** Text of the Upload button. Default "Upload". */
  buttonLabel?: string;
  /** Text in the drop area. Default "Click or drop files to upload". */
  dropzoneLabel?: string;
  disabled?: boolean;
  /** The files: one `FileUploadItem` each. */
  children?: React.ReactNode;
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      label,
      helperText,
      error,
      optional,
      type = "button",
      accept,
      multiple = true,
      onFilesSelected,
      buttonLabel = "Upload",
      dropzoneLabel = "Click or drop files to upload",
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const id = React.useId();
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = React.useState(false);
    const labelId = `${id}-label`;
    const textId = `${id}-text`;
    const message = error ?? helperText;
    const messageId = message != null ? `${id}-message` : undefined;
    const hasFiles = React.Children.toArray(children).length > 0;

    const pick = () => inputRef.current?.click();
    const hand = (list: FileList | null) => {
      const files = Array.from(list ?? []);
      if (files.length) onFilesSelected?.(multiple ? files : files.slice(0, 1));
    };
    const control = {
      type: "button" as const,
      disabled,
      onClick: pick,
      "aria-labelledby": `${labelId} ${textId}`,
      "aria-describedby": messageId,
      "aria-invalid": error != null ? true : undefined,
    };

    return (
      <div ref={ref} className={cn("flex w-full min-w-0 flex-col gap-gap-7", className)} {...props}>
        <div className="flex flex-col gap-gap-4">
          <span className="flex items-baseline gap-gap-3">
            <span id={labelId} className={cn("type-label-strong-small", disabled ? "text-control-disabled" : "text-primary")}>
              {label}
            </span>
            {optional && <span className="type-label-small text-secondary">Optional</span>}
          </span>

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only"
            onChange={(event) => {
              hand(event.target.files);
              event.target.value = "";
            }}
          />

          {type === "button" ? (
            <div>
              <Button {...control} variant="secondary" appearance="border" size="small" prefixIcon={<Plus />}>
                <span id={textId}>{buttonLabel}</span>
              </Button>
            </div>
          ) : (
            <button
              {...control}
              data-dragging={dragging || undefined}
              onDragOver={(event) => {
                if (disabled) return;
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                if (!disabled) hand(event.dataTransfer.files);
              }}
              className={cn(
                "flex w-full flex-col items-center gap-gap-5 rounded-container-md border border-dashed border-control bg-transparent p-gap-16 text-center outline-none transition-colors",
                "hover:border-control-hover hover:bg-fill-ghost-hover data-[dragging]:border-control-hover data-[dragging]:bg-fill-ghost-hover",
                "active:border-control-pressed active:bg-fill-ghost-pressed focus-visible:shadow-focus-base",
                "disabled:pointer-events-none disabled:border-control-disabled",
                error != null && "border-status-danger"
              )}
            >
              <Upload aria-hidden="true" className={cn("size-size-12", disabled ? "text-secondary" : "text-primary")} />
              <span id={textId} className={cn("type-label-small", disabled ? "text-secondary" : "text-body")}>
                {dropzoneLabel}
              </span>
            </button>
          )}

          {message != null && (
            <p id={messageId} className={cn("m-0 type-body-small", error != null ? "text-status-danger" : "text-secondary")}>
              {message}
            </p>
          )}
        </div>

        {hasFiles && (
          <ul aria-label="Files" className="m-0 flex list-none flex-col gap-gap-5 p-0">
            {children}
          </ul>
        )}
      </div>
    );
  }
);
FileUpload.displayName = "FileUpload";

/** The Thumbnail type for a file name, from its extension. */
export function fileThumbnailType(name: string): ThumbnailType {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (["xls", "xlsx", "csv", "numbers", "ods"].includes(ext)) return "spreadsheet";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg", "heic", "avif"].includes(ext)) return "picture";
  if (["mp4", "mov", "webm", "avi", "mkv"].includes(ext)) return "video";
  return "document";
}

/** A byte count as people read it: "820 KB", "1.2 MB". */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  const mb = bytes / (1024 * 1024);
  return mb < 1024 ? `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB` : `${(mb / 1024).toFixed(1)} GB`;
}

export interface FileUploadItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  /** File name, shown in full where it fits ("document.png"). Also names the item's buttons ("Remove document.png"). */
  name: string;
  /** Size as text ("1.2 MB"); `formatFileSize(file.size)` makes one. */
  size?: string;
  /** Figma "Type": `uploading` (a spinner), `success` (uploaded, default) or `danger` (failed; Figma "Error"). */
  status?: "uploading" | "success" | "danger";
  /** Extra text after the size: time left or progress while uploading ("2 seconds left", "45%"). */
  description?: React.ReactNode;
  /** For `status="danger"`: what went wrong, in a few words ("File exceeds size limit"). */
  error?: React.ReactNode;
  /** For `status="danger"`: how to fix it ("Upload a file of 500 KB or less."). */
  errorDescription?: React.ReactNode;
  /** Figma "Container": a tinted box around the file (default), or none for a quieter list. */
  container?: boolean;
  /** Figma "Entity": the thumbnail on the left. Default: by file type, from the name. A node replaces it; `false` hides it. */
  thumbnail?: React.ReactNode | false;
  /** Shows a remove button (bin) when uploaded or failed. */
  onRemove?: () => void;
  /** Shows a cancel button (×) while uploading. */
  onCancel?: () => void;
  /** Shows a retry button when the upload failed. */
  onRetry?: () => void;
}

/** One file in a FileUpload: its name, size, upload status and actions. Figma "File". */
const FileUploadItem = React.forwardRef<HTMLLIElement, FileUploadItemProps>(
  (
    {
      name,
      size,
      status = "success",
      description,
      error,
      errorDescription,
      container = true,
      thumbnail,
      onRemove,
      onCancel,
      onRetry,
      className,
      ...props
    },
    ref
  ) => {
    // Names the file, so with several uploads people hear which one changed.
    const spoken =
      status === "uploading"
        ? `${name} uploading`
        : status === "danger"
          ? `${name} upload failed${typeof error === "string" ? `: ${error}` : ""}`
          : `${name} uploaded`;
    const action = (tip: string, icon: React.ReactNode, onClick: () => void) => (
      <Tooltip content={tip}>
        <IconButton aria-label={`${tip} ${name}`} icon={icon} size="small" onClick={onClick} />
      </Tooltip>
    );

    return (
      <li
        ref={ref}
        className={cn(
          "flex min-w-0 flex-col gap-gap-7 rounded-container-md",
          container && "py-gap-7 pl-gap-9 pr-gap-7",
          container && (status === "danger" ? "bg-fill-danger-subtle" : "bg-fill-tertiary-subtle"),
          className
        )}
        {...props}
      >
        <div className="flex min-w-0 items-center gap-gap-7">
          {thumbnail !== false &&
            (thumbnail ?? <Thumbnail type={fileThumbnailType(name)} size="large" className="shrink-0" />)}
          <div className="flex min-w-0 flex-1 flex-col gap-gap-2">
            <span className="truncate type-label-strong-small text-primary">{name}</span>
            {(size != null || description != null) && (
              <span className="flex min-w-0 items-center gap-gap-5 type-label-small text-secondary">
                {size != null && <span className="shrink-0">{size}</span>}
                {size != null && description != null && <span aria-hidden="true" className="h-size-9 w-px shrink-0 bg-border-default" />}
                {description != null && <span className="truncate">{description}</span>}
              </span>
            )}
            <span className="sr-only" role="status">
              {spoken}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-gap-3">
            {status === "uploading" && (
              <span className="flex size-size-14 items-center justify-center">
                <Spinner size="small" decorative className="text-secondary" />
              </span>
            )}
            {status === "uploading" && onCancel && action("Cancel upload of", <X />, onCancel)}
            {status === "danger" && <CircleAlert aria-hidden="true" className="size-size-11 text-status-danger" />}
            {status === "danger" && onRetry && action("Retry", <RotateCcw />, onRetry)}
            {status !== "uploading" && onRemove && action("Remove", <Trash2 />, onRemove)}
          </div>
        </div>
        {status === "danger" && (error != null || errorDescription != null) && (
          <div className="flex flex-col gap-gap-3">
            {error != null && <p className="m-0 type-label-strong-small text-status-danger">{error}</p>}
            {errorDescription != null && <p className="m-0 type-body-medium text-body">{errorDescription}</p>}
          </div>
        )}
      </li>
    );
  }
);
FileUploadItem.displayName = "FileUploadItem";

export { FileUpload, FileUploadItem };
