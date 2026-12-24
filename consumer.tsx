import "@unownone/destiny/style.css";
import { Button, Input, RecordList } from "@unownone/destiny";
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
