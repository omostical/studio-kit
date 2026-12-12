import * as React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FileUpload, FileUploadItem, formatFileSize } from "./FileUpload";

const meta: Meta<typeof FileUpload> = {
  title: "Components/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
  args: { label: "Receipts", helperText: "PDF, PNG or JPG, up to 10 MB each.", type: "button" },
  argTypes: { type: { control: "inline-radio", options: ["button", "dropzone"], description: "Figma: Type" } },
  decorators: [(Story) => <div className="max-w-md">{Story()}</div>],
};
export default meta;
type Story = StoryObj<typeof FileUpload>;

/** Figma Type=Button with one file uploading. */
export const Default: Story = {
  render: (args) => (
    <FileUpload {...args}>
      <FileUploadItem name="document.png" size="1.2 MB" status="uploading" description="2 seconds left" onCancel={() => {}} />
    </FileUpload>
  ),
};

/** Figma Type=Dropzone: the whole area opens the file picker, and highlights while a file is dragged over it. */
export const Dropzone: Story = { args: { type: "dropzone", label: "Attachments" } };

/** Every File state, with and without the container. */
export const FileStates: Story = {
  render: () => (
    <div className="flex flex-col gap-gap-11">
      {[true, false].map((container) => (
        <ul key={String(container)} className="m-0 flex list-none flex-col gap-gap-5 p-0">
          <FileUploadItem container={container} name="document.png" size="1.2 MB" status="uploading" description="2 seconds left" onCancel={() => {}} />
          <FileUploadItem container={container} name="Q4 report.pdf" size="840 KB" status="success" onRemove={() => {}} />
          <FileUploadItem
            container={container}
            name="photo-from-site.png"
            size="14 MB"
            status="danger"
            error="File exceeds size limit"
            errorDescription="Upload a file of 10 MB or less."
            onRetry={() => {}}
            onRemove={() => {}}
          />
        </ul>
      ))}
    </div>
  ),
};

/** A working field: choose or drop files and watch them upload (pretend uploads, 2 seconds each). */
export const Interactive: Story = {
  render: function Render() {
    type F = { id: number; name: string; size: number; done: boolean };
    const [files, setFiles] = React.useState<F[]>([]);
    const id = React.useRef(0);
    return (
      <FileUpload
        type="dropzone"
        label="Attachments"
        helperText="Any file, up to 10 MB each."
        onFilesSelected={(picked) => {
          const added = picked.map((f) => ({ id: ++id.current, name: f.name, size: f.size, done: false }));
          setFiles((list) => [...list, ...added]);
          added.forEach((a) =>
            setTimeout(() => setFiles((list) => list.map((f) => (f.id === a.id ? { ...f, done: true } : f))), 2000)
          );
        }}
      >
        {files.map((f) => (
          <FileUploadItem
            key={f.id}
            name={f.name}
            size={formatFileSize(f.size)}
            status={f.size > 10 * 1024 * 1024 ? "danger" : f.done ? "success" : "uploading"}
            error="File exceeds size limit"
            errorDescription="Upload a file of 10 MB or less."
            onCancel={() => setFiles((list) => list.filter((x) => x.id !== f.id))}
            onRemove={() => setFiles((list) => list.filter((x) => x.id !== f.id))}
          />
        ))}
      </FileUpload>
    );
  },
};
