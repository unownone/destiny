import React, { useState } from "react";
import {
  ArrowDownToLine,
  ChevronDown,
  ExternalLink,
  FileText,
  Folder,
  FolderTree,
  Palette,
  Share2,
  Type,
} from "lucide-react";
import * as D from "./ui";

export function WorkspaceControlsDemo() {
  const [size, setSize] = useState(10),
    [font, setFont] = useState("Inter"),
    [open, setOpen] = useState(false),
    [peek, setPeek] = useState(false),
    [choice, setChoice] = useState("pdf"),
    [filename, setFilename] = useState("Resume"),
    [rev, setRev] = useState("15"),
    [dirty, setDirty] = useState(false),
    [files, setFiles] = useState<File[]>([]),
    [empty, setEmpty] = useState(false),
    [note, setNote] = useState(""),
    [reviewOpen, setReviewOpen] = useState(false),
    [importName, setImportName] = useState("Example resume"),
    [reviewError, setReviewError] = useState(false);
  const changeSize = (v: number) => {
    setSize(v);
    setDirty(true);
  };
  const btn = (label: string, icon: React.ReactNode, handler: () => void) => (
    <D.Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      onClick={handler}
    >
      {icon}
    </D.Button>
  );
  return (
    <div data-slot="workspace-demo" className="workspace-demo">
      <D.DocumentToolbar
        leading={
          <D.SidebarPeek
            title="Workspace"
            open={peek}
            onOpenChange={setPeek}
            trigger={
              <D.Button
                variant="ghost"
                size="icon-sm"
                aria-label="Peek folders"
              >
                <FolderTree aria-hidden />
              </D.Button>
            }
          >
            {["Main", "Applications", "Archive"].map((x) => (
              <D.Button
                variant="ghost"
                key={x}
                onClick={() => {
                  setPeek(false);
                  setNote(x);
                }}
              >
                <Folder aria-hidden />
                {x}
              </D.Button>
            ))}
          </D.SidebarPeek>
        }
        title={
          <D.DropdownMenu>
            <D.DropdownMenuTrigger asChild>
              <D.Button variant="ghost" size="sm">
                Base resume <ChevronDown aria-hidden />
              </D.Button>
            </D.DropdownMenuTrigger>
            <D.DropdownMenuContent>
              <D.DropdownMenuItem onSelect={() => setNote("Rename selected")}>
                Rename
              </D.DropdownMenuItem>
              <D.DropdownMenuItem
                onSelect={() => setNote("Duplicate selected")}
              >
                Duplicate
              </D.DropdownMenuItem>
            </D.DropdownMenuContent>
          </D.DropdownMenu>
        }
        status={dirty ? "Unsaved changes" : "All changes saved"}
      >
        {dirty && (
          <D.EditorSaveButton status="dirty" onSave={() => setDirty(false)} />
        )}
        <D.Button
          variant="ghost"
          size="icon-sm"
          aria-label="Share resume"
          onClick={() => setNote("Share selected")}
        >
          <Share2 aria-hidden />
        </D.Button>
        <D.ResponsiveActionDialog
          open={open}
          onOpenChange={setOpen}
          title="Export resume"
          description="Revision 15"
          trigger={
            <D.Button size="sm" variant={dirty ? "outline" : "default"}>
              <ArrowDownToLine aria-hidden />
              Export
            </D.Button>
          }
          footer={
            <>
              <D.Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </D.Button>
              <D.Button
                onClick={() => {
                  setNote("Export " + choice);
                  setOpen(false);
                }}
              >
                Download
              </D.Button>
            </>
          }
        >
          <D.ChoiceCards
            label="Export format"
            value={choice}
            onValueChange={setChoice}
            choices={[
              {
                value: "pdf",
                label: "PDF",
                description: ".pdf",
                icon: <FileText />,
              },
              {
                value: "word",
                label: "Word",
                description: ".docx",
                icon: <FileText />,
              },
              {
                value: "tex",
                label: "LaTeX",
                description: ".zip",
                icon: <FileText />,
              },
            ]}
          />
          <D.CompactField label="Export filename" htmlFor="workspace-filename">
            <D.Input
              id="workspace-filename"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
            />
          </D.CompactField>
        </D.ResponsiveActionDialog>
      </D.DocumentToolbar>
      <div className="workspace-demo-grid">
        <div>
          <h3>Design</h3>
          <D.Accordion type="multiple" defaultValue={["typography"]}>
            <D.SettingsSection
              value="typography"
              title="Typography"
              summary={font + " · " + size + " pt"}
              icon={<Type />}
            >
              <D.FontInventoryRow
                family={font}
                detail="Document default"
                action={<D.Badge variant="secondary">In use</D.Badge>}
              />
              <D.PropertyRow label="Body size">
                <D.NumericStepper
                  label="Body size"
                  value={size}
                  min={8}
                  max={24}
                  step={0.5}
                  unit="pt"
                  onChange={changeSize}
                />
              </D.PropertyRow>
              <D.Collapsible>
                <D.CollapsibleTrigger asChild>
                  <D.Button variant="ghost" size="sm">
                    Text styles <ChevronDown aria-hidden />
                  </D.Button>
                </D.CollapsibleTrigger>
                <D.CollapsibleContent animated>
                  <D.PropertyRow label="Heading weight">
                    <D.Badge variant="outline">Bold</D.Badge>
                  </D.PropertyRow>
                </D.CollapsibleContent>
              </D.Collapsible>
              <D.FontPicker
                families={["Inter", "Noto Sans", "Space Grotesk"]}
                label="Document font"
                allowInherit={false}
                value={font}
                onChange={(v) => {
                  if (v) {
                    setFont(v);
                    setDirty(true);
                  }
                }}
              />
            </D.SettingsSection>
            <D.SettingsSection
              value="page"
              title="Page & spacing"
              summary="A4 · 12 mm margins"
            >
              <D.PropertyRow label="Page size">
                <D.Badge variant="outline">A4</D.Badge>
              </D.PropertyRow>
            </D.SettingsSection>
            <D.SettingsSection
              value="appearance"
              title="Appearance"
              summary="Left headings"
              icon={<Palette />}
            >
              <D.PropertyRow label="Heading alignment">
                <D.Badge variant="outline">Left</D.Badge>
              </D.PropertyRow>
            </D.SettingsSection>
          </D.Accordion>
        </div>
        <div>
          <h3>History</h3>
          <D.RevisionTimeline
            selected={rev}
            onSelect={setRev}
            groups={[
              {
                label: "Today",
                entries: [
                  {
                    id: "15",
                    title: "v15",
                    time: "10:42 AM",
                    status: "Current",
                    tone: "current",
                    description: "Updated experience",
                  },
                  {
                    id: "14",
                    title: "v14",
                    time: "9:18 AM",
                    status: "Published",
                    tone: "positive",
                    description: "Refined summary",
                    actions: (
                      <>
                        {btn(
                          "Open revision 14",
                          <ExternalLink aria-hidden />,
                          () => setNote("Open v14"),
                        )}
                        {btn(
                          "Download revision 14",
                          <ArrowDownToLine aria-hidden />,
                          () => setNote("Download v14"),
                        )}
                      </>
                    ),
                  },
                ],
              },
              {
                label: "Yesterday",
                entries: [
                  {
                    id: "13",
                    title: "v13",
                    time: "6:24 PM",
                    description: "Initial draft",
                  },
                ],
              },
            ]}
          />
          <D.Badge variant="secondary">Reviewing v{rev}</D.Badge>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <D.Button variant="ghost" size="sm" onClick={() => setEmpty((v) => !v)}>
          {empty ? "Show compact import" : "Show empty-state import"}
        </D.Button>
        <D.SplitReviewDialog
          open={reviewOpen}
          onOpenChange={setReviewOpen}
          title="Import resume"
          headerExtra={
            <D.StepProgress
              label="Import progress"
              steps={["Choose file", "Read", "Review"]}
              current={2}
            />
          }
          trigger={
            <D.Button variant="outline" size="sm">
              Review import
            </D.Button>
          }
          preview={
            <div className="rounded border bg-background p-4 text-sm">
              <strong>{importName || "Untitled resume"}</strong>
              <p className="mt-2 text-muted-foreground">
                Preview pane scrolls independently from review controls.
              </p>
            </div>
          }
          banner={
            reviewError ? (
              <D.Alert variant="destructive">
                <D.AlertTitle>Revision conflict</D.AlertTitle>
                <D.AlertDescription>
                  Your edits are still here. Retry or save as a new resume.
                </D.AlertDescription>
              </D.Alert>
            ) : undefined
          }
          footer={
            <>
              <D.Button
                variant="ghost"
                onClick={() => setReviewError((v) => !v)}
              >
                {reviewError ? "Clear conflict" : "Simulate conflict"}
              </D.Button>
              <D.Button
                onClick={() => {
                  setNote("Imported " + importName);
                  setReviewOpen(false);
                }}
              >
                Create imported resume
              </D.Button>
            </>
          }
        >
          <D.Alert variant="warning">
            <D.AlertTitle>Link needs confirmation</D.AlertTitle>
            <D.AlertDescription>
              Verify the destination URL before importing.
            </D.AlertDescription>
          </D.Alert>
          <D.KeyValueList
            label="Detected summary"
            items={[
              { label: "Structure", value: "3 sections · 6 bullets" },
              { label: "Paper", value: "Letter" },
              { label: "Font", value: "Inter" },
              { label: "Links", value: "2 preserved" },
            ]}
          />
          <D.CompactField label="Imported name" htmlFor="review-import-name">
            <D.Input
              id="review-import-name"
              value={importName}
              onChange={(e) => setImportName(e.target.value)}
            />
          </D.CompactField>
          <D.DisclosureRow label="Source notes" detail="2 notes">
            <p className="text-sm text-muted-foreground">
              Decorative rules stay local. Original font matched to Inter.
            </p>
          </D.DisclosureRow>
        </D.SplitReviewDialog>
      </div>
      <D.FileDropRegion
        accept=".pdf,.docx,.tex,.zip"
        onFiles={setFiles}
        overlay="Drop to import"
      >
        <D.FileDropZone
          title={empty ? "Drop your resume here" : "Drag & drop a resume"}
          description="PDF, Word, LaTeX"
          variant={empty ? "large" : "compact"}
        />
        {files.length > 0 && (
          <D.Badge variant="secondary">
            {files[0].name} · Ready for review
          </D.Badge>
        )}
      </D.FileDropRegion>
      <div role="status">{note}</div>
    </div>
  );
}
