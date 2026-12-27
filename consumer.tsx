import "@unownone/destiny/style.css";
import { Button, Input, MetricReadout, RecordList } from "@unownone/destiny";
import type { ComponentProps } from "react";

const action: ComponentProps<typeof Button> = {
  variant: "outline",
  size: "sm",
};
<Button {...action}>Apply</Button>;
<Input onChange={(event) => event.currentTarget.value.trim()} />;
<RecordList
  label="Roles"
  records={[]}
  selected="1"
  onSelect={(id) => id.toUpperCase()}
/>;

// @ts-expect-error Unsupported variants must fail at compile time.
<Button variant="unknown" />;
// @ts-expect-error Record ids are strings.
<RecordList label="Roles" records={[]} selected={1} onSelect={() => {}} />;

import {
  Checkbox,
  MultiSelect,
  DataTable,
  DatePicker,
  EditorialShowcase,
  ProductIcon,
  BrandIcon,
  GitHubIcon,
} from "@unownone/destiny";
import type { BrandIconName, ProductIconName } from "@unownone/destiny";
<Checkbox onCheckedChange={(value) => value === "indeterminate"} />;
<MultiSelect
  label="City"
  options={["Paris"]}
  value={[]}
  onChange={(items) => items.map((item) => item.trim())}
/>;
<DatePicker label="Date" onChange={(value) => value?.getDate()} />;
<DataTable
  label="Results"
  rows={[{ id: "one" }]}
  rowKey={(row) => row.id}
  columns={[{ label: "Name", render: (row) => row.id }]}
/>;
const product: ProductIconName = "jobos";
const brand: BrandIconName = "github";
<ProductIcon name={product} />;
<BrandIcon name={brand} />;
<GitHubIcon size={16} />;
<EditorialShowcase
  eyebrow="Products"
  title="Explore products"
  subtitle="Shared editorial cards."
  label="Products"
  items={[]}
/>;
// @ts-expect-error Unknown product icon names must fail.
<ProductIcon name="unknown" />;
// @ts-expect-error Unknown brand icon names must fail.
<BrandIcon name="unknown" />;

import {
  StatusPill,
  Reveal,
  AnimatedCounter,
  Bento,
  BentoItem,
  LoopStrip,
  FlowPipeline,
  SieveStack,
  QueueLease,
  LeaseTimer,
  StageBoard,
} from "@unownone/destiny";
<StatusPill tone="claim" pulse>
  Claimed · 04:12
</StatusPill>;
<Reveal>Ready</Reveal>;
<AnimatedCounter value={5} label="MCP clients" />;
<Bento>
  <BentoItem span={2}>Bring any agent</BentoItem>
</Bento>;
<LoopStrip label="Loop" steps={[{ id: "find", label: "Find" }]} />;
<FlowPipeline
  label="Pipeline"
  sources={[{ id: "claude", label: "Claude" }]}
  hub={{ id: "hub", label: "Hub" }}
  lanes={[{ id: "apply", label: "Apply" }]}
/>;
<SieveStack
  label="Sieve"
  items={[]}
  gates={[{ id: "profile", label: "Profile" }]}
/>;
<LeaseTimer remainingMs={252000} totalMs={300000} />;
<QueueLease label="Queue" workers={[]} items={[]} log={[]} />;
<StageBoard label="Stages" stages={[]} cards={[]} />;
// @ts-expect-error Unknown status pill tones must fail.
<StatusPill tone="unknown">nope</StatusPill>;

import {
  CompactField,
  SelectionToolbar,
  BlockActionMenu,
  FontPicker,
  ResponsiveInspector,
  EditorSaveButton,
  type EditorAction,
} from "@unownone/destiny";
const editActions: EditorAction[] = [
  { id: "bold", label: "Bold", icon: <span>B</span>, onAction() {} },
];
<CompactField label="Name" htmlFor="name">
  <Input id="name" />
</CompactField>;
<SelectionToolbar context="Selected text" actions={editActions} />;
<BlockActionMenu actions={editActions} />;
<FontPicker families={["Inter"]} onChange={(name) => name?.trim()} />;
<ResponsiveInspector
  open={false}
  onOpenChange={() => {}}
  title="Text style"
  description="Block"
>
  <Input />
</ResponsiveInspector>;
<EditorSaveButton status="dirty" onSave={() => {}} />;

import {
  Accordion,
  SettingsSection,
  PropertyRow,
  NumericStepper,
  FontInventoryRow,
  ChoiceCards,
  ResponsiveActionDialog,
  DocumentToolbar,
  SidebarPeek,
  RevisionTimeline,
  FileDropRegion,
  FileDropZone,
} from "@unownone/destiny";
<Accordion type="multiple">
  <SettingsSection
    value="typography"
    title="Typography"
    summary="Inter · 10 pt"
  >
    <PropertyRow label="Body size">
      <NumericStepper
        label="Body size"
        min={8}
        max={24}
        value={10}
        step={0.5}
        unit="pt"
        onChange={(v) => v.toFixed(1)}
      />
    </PropertyRow>
    <FontInventoryRow family="Inter" />
    <FontPicker
      families={["Inter"]}
      value="Inter"
      allowInherit={false}
      onChange={(family) => family?.trim()}
    />
  </SettingsSection>
</Accordion>;
<ChoiceCards
  label="Format"
  choices={[{ value: "pdf", label: "PDF" }]}
  value="pdf"
  onValueChange={(v) => v.trim()}
/>;
<ResponsiveActionDialog
  open={false}
  onOpenChange={() => {}}
  title="Export"
  footer={<Button>Download</Button>}
>
  <Input />
</ResponsiveActionDialog>;
<DocumentToolbar title="Document" status="Saved">
  <Button>Export</Button>
</DocumentToolbar>;
<SidebarPeek
  open={false}
  onOpenChange={() => {}}
  trigger={<Button>Folders</Button>}
  title="Folders"
>
  <Button>Main</Button>
</SidebarPeek>;
<RevisionTimeline
  groups={[
    {
      label: "Today",
      entries: [{ id: "v1", title: "v1", time: "9:00", tone: "current" }],
    },
  ]}
  selected="v1"
  onSelect={(id) => id.trim()}
/>;
<FileDropRegion accept=".pdf" onFiles={(files) => files.map((f) => f.name)}>
  <FileDropZone title="Import" variant="large" />
</FileDropRegion>;

import {DocumentScene, BranchScene} from "@unownone/destiny";
<DocumentScene label="Example" steps={[{id:"one",label:"Start",description:"A draft",scene:<p>Example</p>}]} onValueChange={(index) => index.toFixed()} />;
<BranchScene label="Variations" source={{id:"a",label:"Original"}} branches={[{id:"b",label:"Copy"}]} />;

import {
  Alert,
  AlertTitle,
  AlertDescription,
  StepProgress,
  KeyValueList,
  DisclosureRow,
  SplitReviewDialog,
} from "@unownone/destiny";
<Alert variant="warning">
  <AlertTitle>Check link</AlertTitle>
  <AlertDescription>Verify before importing.</AlertDescription>
</Alert>;
<StepProgress steps={["Choose file", { label: "Read", status: "error" }, "Review"]} current={1} />;
<KeyValueList items={[{ label: "Paper", value: "Letter" }]} columns="auto" />;
<DisclosureRow label="Source notes" detail="2 notes">
  <p>Note</p>
</DisclosureRow>;
<SplitReviewDialog
  open={false}
  onOpenChange={() => {}}
  title="Import resume"
  headerExtra={<StepProgress steps={["Choose", "Review"]} current={1} />}
  preview={<p>Preview</p>}
  banner={<Alert variant="destructive"><AlertDescription>Conflict</AlertDescription></Alert>}
  footer={<Button>Import</Button>}
>
  <Input />
</SplitReviewDialog>;

<MetricReadout label="Count" value={0} max={10} />;
<MetricReadout label="Count" state="pending" status="Loading" />;
// @ts-expect-error An unavailable result cannot present a numeric value.
<MetricReadout label="Count" state="unavailable" status="Missing" value={0} />;
