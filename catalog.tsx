import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import * as D from "./ui";
import { Search, Plus, ArrowUpRight, Paperclip, Star } from "lucide-react";

const cities = ["Berlin", "London", "Melbourne", "Tokyo"];
const roles = [
  { name: "Design", value: 18 },
  { name: "Research", value: 7 },
  { name: "Product", value: 12 },
];
function SampleForm() {
  const form = useForm({ defaultValues: { name: "" } });
  return (
    <D.Form {...form}>
      <form onSubmit={form.handleSubmit(() => D.toast.success("Name saved"))}>
        <D.FormField
          control={form.control}
          name="name"
          rules={{ required: "Enter a name" }}
          render={({ field }) => (
            <D.FormItem>
              <D.FormLabel>Display name</D.FormLabel>
              <D.FormControl>
                <D.Input {...field} />
              </D.FormControl>
              <D.FormMessage />
            </D.FormItem>
          )}
        />
        <D.Button size="sm">Submit</D.Button>
      </form>
    </D.Form>
  );
}
function Meeting() {
  const [date, set] = useState<Date>();
  return <D.DatePicker label="Interview date" value={date} onChange={set} />;
}
function Multiple() {
  const [list, set] = useState(["Berlin"]);
  return (
    <>
      <D.MultiSelect
        label="Locations"
        options={cities}
        value={list}
        onChange={set}
      />
      <output>{list.join(", ") || "Any location"}</output>
    </>
  );
}
function Upload() {
  const [files, set] = useState<File[]>([]);
  return (
    <>
      <D.FileDropzone label="Choose or drop files" multiple onFiles={set} />
      <output>{files.map((f) => f.name).join(", ")}</output>
    </>
  );
}
function Pages() {
  const [current, set] = useState(1);
  return (
    <D.Pagination>
      <D.PaginationContent>
        {[1, 2, 3].map((n) => (
          <D.PaginationItem key={n}>
            <D.PaginationLink
              href="#Components"
              aria-label={"Page " + n}
              isActive={current === n}
              onClick={(e) => {
                e.preventDefault();
                set(n);
              }}
            >
              {n}
            </D.PaginationLink>
          </D.PaginationItem>
        ))}
      </D.PaginationContent>
    </D.Pagination>
  );
}
function Directory() {
  const [id, set] = useState("Berlin");
  return (
    <D.RecordList
      label="Offices"
      selected={id}
      onSelect={set}
      records={cities
        .slice(0, 2)
        .map((id) => ({ id, title: id, meta: "Office", status: "" }))}
    />
  );
}
function Dates() {
  const [value, set] = useState<Date>();
  return <D.Calendar mode="single" selected={value} onSelect={set} />;
}
const notify = (label: string) => () => D.toast(label);
function cover(label: string, from: string, to: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 432"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="432" fill="url(#g)"/><text x="36" y="392" fill="#fff" font-size="42" font-family="sans-serif">${label}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
const showcaseItems: D.EditorialItem[] = [
  {
    id: "jobos",
    href: "#JobOS",
    image: cover("jobOS", "#102f2a", "#006653"),
    imageAlt: "jobOS board preview",
    category: "Job search",
    title: "jobOS",
    description:
      "Keep applications, follow-ups and next steps in one shared record.",
    meta: "jobs.ikr.one",
    icon: <D.JobOSIcon size={18} />,
  },
  {
    id: "resume-ai",
    href: "#Resume%20AI",
    image: cover("Resume AI", "#184de7", "#8faeff"),
    imageAlt: "Resume AI editor preview",
    category: "Resume builder",
    title: "Resume AI",
    description:
      "Write, tailor and publish a résumé from one workspace.",
    meta: "resumes.ikr.one",
    icon: <D.ResumeAIIcon size={18} />,
  },
  {
    id: "prosume",
    href: "#Foundations",
    image: cover("Prosume", "#802b72", "#ffa980"),
    imageAlt: "Prosume review preview",
    category: "Résumé review",
    title: "Prosume",
    description:
      "See résumé feedback on the page, next to the sentence that prompted it.",
    meta: "resume.ikr.one",
    icon: <D.ProsumeIcon size={18} />,
  },
  {
    id: "hire-a-cat",
    href: "#Portfolio",
    image: cover("Hire a Cat", "#0E0E10", "#FF6B00"),
    imageAlt: "Hire a Cat marketplace preview",
    category: "Marketplace",
    title: "Hire a Cat",
    description:
      "Find a cat for the jobs that need knocking a glass off the table.",
    meta: "hire-a-cat.com",
    icon: <D.HireACatIcon size={18} />,
  },
];
function MotionDemo() {
  return (
    <div className="destiny-motion-demo">
      <div className="destiny-motion-swatch destiny-motion-hover destiny-motion-press">
        Hover / press
      </div>
      <div className="destiny-editorial-media" style={{ minHeight: 88 }}>
        <img
          className="destiny-editorial-cover destiny-motion-thumb"
          src={cover("Zoom", "#321d37", "#802b72")}
          alt=""
        />
        <span className="destiny-editorial-go destiny-motion-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </div>
  );
}
function IconGallery() {
  return (
    <div className="destiny-icon-grid">
      {D.productIconNames.map((name) => (
        <div className="destiny-icon-chip" key={name}>
          <D.ProductIcon name={name} size={28} />
          {name}
        </div>
      ))}
      {D.brandIconNames.map((name) => (
        <div className="destiny-icon-chip" key={name}>
          <D.BrandIcon name={name} size={28} />
          {name}
        </div>
      ))}
    </div>
  );
}
type Demo = [string, string, ReactNode];
const groups: Record<string, Demo[]> = {
  Actions: [
    [
      "Button",
      "Primary, secondary, outline, ghost, link and destructive actions.",
      <>
        <div className="row">
          {(
            [
              "default",
              "secondary",
              "outline",
              "ghost",
              "link",
              "destructive",
            ] as const
          ).map((variant) => (
            <D.Button key={variant} variant={variant} onClick={notify(variant)}>
              {variant}
            </D.Button>
          ))}
        </div>
        <div className="row">
          {(["xs", "sm", "default", "lg"] as const).map((size) => (
            <D.Button key={size} size={size} onClick={notify(size)}>
              {size}
            </D.Button>
          ))}
          <D.Button disabled>Disabled</D.Button>
        </div>
        <div className="row">
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
            <D.Button
              variant="outline"
              key={size}
              aria-label={"Add " + size}
              size={size}
              onClick={notify(size)}
            >
              <Plus />
            </D.Button>
          ))}
        </div>
      </>,
    ],
    [
      "ButtonGroup",
      "Keep related actions together.",
      <D.ButtonGroup>
        <D.Button variant="outline" onClick={notify("Draft saved")}>
          Save
        </D.Button>
        <D.Button variant="outline" onClick={notify("Draft exported")}>
          Export
        </D.Button>
      </D.ButtonGroup>,
    ],
    [
      "Toggle",
      "Press again to clear the state.",
      <D.Toggle variant="outline">
        <Star />
        Favorite
      </D.Toggle>,
    ],
    [
      "ToggleGroup",
      "Single or multiple selection. Arrow keys move between options.",
      <D.ToggleGroup
        aria-label="Density"
        type="single"
        variant="outline"
        defaultValue="compact"
      >
        <D.ToggleGroupItem value="compact">Compact</D.ToggleGroupItem>
        <D.ToggleGroupItem value="roomy">Roomy</D.ToggleGroupItem>
      </D.ToggleGroup>,
    ],
    [
      "Kbd",
      "Show a keyboard shortcut.",
      <D.KbdGroup>
        <D.Kbd>⌘</D.Kbd>
        <D.Kbd>K</D.Kbd>
      </D.KbdGroup>,
    ],
  ],
  Fields: [
    [
      "Input",
      "Native text, email, number, URL, telephone, search and file types.",
      <>
        <D.Input
          aria-label="Email"
          type="email"
          placeholder="name@example.com"
        />
        <D.Input aria-label="Fixed code" readOnly value="Read only" />
        <D.Input disabled aria-label="Disabled field" placeholder="Disabled" />
      </>,
    ],
    [
      "Textarea",
      "Multiline text with content sizing.",
      <D.Textarea aria-label="Notes" placeholder="Write a note…" />,
    ],
    [
      "PasswordInput",
      "Reveal or hide sensitive text.",
      <D.PasswordInput aria-label="Password" autoComplete="new-password" />,
    ],
    [
      "InputGroup",
      "Pair a control with a prefix or action.",
      <D.InputGroup>
        <D.InputGroupInput aria-label="Find roles" placeholder="Find roles" />
        <D.InputGroupAddon>
          <Search />
        </D.InputGroupAddon>
      </D.InputGroup>,
    ],
    [
      "InputOTP",
      "Paste or type a numeric verification code.",
      <D.InputOTP
        maxLength={4}
        pattern="^[0-9]*$"
        aria-label="Verification code"
      >
        <D.InputOTPGroup>
          {[0, 1, 2, 3].map((index) => (
            <D.InputOTPSlot index={index} key={index} />
          ))}
        </D.InputOTPGroup>
      </D.InputOTP>,
    ],
    [
      "Label",
      "Activate a field from its visible label.",
      <>
        <D.Label htmlFor="city">City</D.Label>
        <D.Input id="city" placeholder="Tokyo" />
      </>,
    ],
    [
      "Field",
      "Connect validation messages to the control.",
      <D.Field data-invalid>
        <D.FieldLabel htmlFor="web">Portfolio URL</D.FieldLabel>
        <D.Input
          id="web"
          aria-invalid
          aria-describedby="web-error"
          defaultValue="example"
        />
        <D.FieldError id="web-error">
          Include https:// in the address.
        </D.FieldError>
      </D.Field>,
    ],
    [
      "Form",
      "Submit an empty field to test React Hook Form validation.",
      <SampleForm />,
    ],
    [
      "FileDropzone",
      "Select multiple local files. Nothing is uploaded.",
      <Upload />,
    ],
  ],
  Selection: [
    [
      "Checkbox",
      "Independent choices with checked, mixed and disabled states.",
      <div className="row">
        <D.Checkbox aria-label="Alerts" defaultChecked />
        <D.Checkbox
          aria-label="Mixed selection"
          checked="indeterminate"
          disabled
        />
        <D.Checkbox aria-label="Optional alerts" />
      </div>,
    ],
    [
      "RadioGroup",
      "Choose one value. Use arrow keys to change it.",
      <D.RadioGroup defaultValue="remote" aria-label="Workplace">
        {["remote", "hybrid"].map((value) => (
          <D.Label key={value}>
            <D.RadioGroupItem value={value} />
            {value}
          </D.Label>
        ))}
      </D.RadioGroup>,
    ],
    [
      "Switch",
      "Apply a setting immediately.",
      <D.Label>
        <D.Switch defaultChecked />
        Weekly digest
      </D.Label>,
    ],
    [
      "Slider",
      "Drag or use the keyboard to adjust a value.",
      <D.Slider defaultValue={[42]} aria-label="Intensity" />,
    ],
    [
      "NativeSelect",
      "Use the platform picker.",
      <D.NativeSelect aria-label="Office">
        {cities.map((x) => (
          <D.NativeSelectOption key={x}>{x}</D.NativeSelectOption>
        ))}
      </D.NativeSelect>,
    ],
    [
      "Select",
      "Choose one option from a styled list.",
      <D.Select defaultValue="Berlin">
        <D.SelectTrigger aria-label="Preferred city">
          <D.SelectValue />
        </D.SelectTrigger>
        <D.SelectContent>
          {cities.map((x) => (
            <D.SelectItem value={x} key={x}>
              {x}
            </D.SelectItem>
          ))}
        </D.SelectContent>
      </D.Select>,
    ],
    [
      "Combobox",
      "Type to filter, then press Enter.",
      <D.Combobox items={cities}>
        <D.ComboboxInput aria-label="Filter cities" placeholder="Type a city" />
        <D.ComboboxContent>
          <D.ComboboxEmpty>No cities found</D.ComboboxEmpty>
          <D.ComboboxList>
            {(x: string) => (
              <D.ComboboxItem value={x} key={x}>
                {x}
              </D.ComboboxItem>
            )}
          </D.ComboboxList>
        </D.ComboboxContent>
      </D.Combobox>,
    ],
    [
      "MultiSelect",
      "Check several options without closing the list.",
      <Multiple />,
    ],
    ["DatePicker", "Choose a date in a popover.", <Meeting />],
    ["Calendar", "Browse months and select a day.", <Dates />],
  ],
  Overlays: [
    [
      "Sheet",
      "Inspect details from any edge.",
      <D.Sheet>
        <D.SheetTrigger asChild>
          <D.Button variant="outline">
            View details <ArrowUpRight />
          </D.Button>
        </D.SheetTrigger>
        <D.SheetContent>
          <D.SheetTitle>Detail sheet</D.SheetTitle>
          <D.SheetDescription>Press Escape to return.</D.SheetDescription>
        </D.SheetContent>
      </D.Sheet>,
    ],
    [
      "Dialog",
      "Keep attention on one task.",
      <D.Dialog>
        <D.DialogTrigger asChild>
          <D.Button>Open dialog</D.Button>
        </D.DialogTrigger>
        <D.DialogContent>
          <D.DialogTitle>Preview</D.DialogTitle>
          <D.DialogDescription>
            Review the draft before sharing.
          </D.DialogDescription>
        </D.DialogContent>
      </D.Dialog>,
    ],
    [
      "AlertDialog",
      "Confirm a destructive action.",
      <D.AlertDialog>
        <D.AlertDialogTrigger asChild>
          <D.Button variant="outline">Discard draft</D.Button>
        </D.AlertDialogTrigger>
        <D.AlertDialogContent>
          <D.AlertDialogTitle>Discard this draft?</D.AlertDialogTitle>
          <D.AlertDialogDescription>
            Unsaved changes will be lost.
          </D.AlertDialogDescription>
          <D.AlertDialogFooter>
            <D.AlertDialogCancel>Cancel</D.AlertDialogCancel>
            <D.AlertDialogAction onClick={notify("Draft discarded")}>
              Discard
            </D.AlertDialogAction>
          </D.AlertDialogFooter>
        </D.AlertDialogContent>
      </D.AlertDialog>,
    ],
    [
      "Drawer",
      "Drag to dismiss on touch devices.",
      <D.Drawer>
        <D.DrawerTrigger asChild>
          <D.Button variant="outline">Open drawer</D.Button>
        </D.DrawerTrigger>
        <D.DrawerContent>
          <D.DrawerHeader>
            <D.DrawerTitle>Filters</D.DrawerTitle>
            <D.DrawerDescription>
              Choose how to narrow the list.
            </D.DrawerDescription>
          </D.DrawerHeader>
          <D.DrawerClose>Close</D.DrawerClose>
        </D.DrawerContent>
      </D.Drawer>,
    ],
    [
      "Popover",
      "Reveal contextual controls.",
      <D.Popover>
        <D.PopoverTrigger asChild>
          <D.Button variant="outline">Preferences</D.Button>
        </D.PopoverTrigger>
        <D.PopoverContent>
          <D.Label>
            <D.Switch />
            Compact mode
          </D.Label>
        </D.PopoverContent>
      </D.Popover>,
    ],
    [
      "Tooltip",
      "Hover or focus for a hint.",
      <D.TooltipProvider>
        <D.Tooltip>
          <D.TooltipTrigger asChild>
            <D.Button variant="outline">Shortcut</D.Button>
          </D.TooltipTrigger>
          <D.TooltipContent>Press ⌘ K</D.TooltipContent>
        </D.Tooltip>
      </D.TooltipProvider>,
    ],
    [
      "HoverCard",
      "Preview a link on hover.",
      <D.HoverCard>
        <D.HoverCardTrigger href="#Foundations">Destiny</D.HoverCardTrigger>
        <D.HoverCardContent>Explore color and type.</D.HoverCardContent>
      </D.HoverCard>,
    ],
    [
      "DropdownMenu",
      "Choose an action.",
      <D.DropdownMenu>
        <D.DropdownMenuTrigger asChild>
          <D.Button variant="outline">Actions menu</D.Button>
        </D.DropdownMenuTrigger>
        <D.DropdownMenuContent>
          <D.DropdownMenuItem onSelect={notify("Archived")}>
            Archive
          </D.DropdownMenuItem>
        </D.DropdownMenuContent>
      </D.DropdownMenu>,
    ],
    [
      "ContextMenu",
      "Right-click or long-press the target.",
      <D.ContextMenu>
        <D.ContextMenuTrigger className="target">
          Open context menu
        </D.ContextMenuTrigger>
        <D.ContextMenuContent>
          <D.ContextMenuItem onSelect={notify("Duplicated")}>
            Duplicate
          </D.ContextMenuItem>
        </D.ContextMenuContent>
      </D.ContextMenu>,
    ],
    [
      "Command",
      "Search actions and select with Enter.",
      <D.Dialog>
        <D.DialogTrigger asChild>
          <D.Button variant="outline">Search commands</D.Button>
        </D.DialogTrigger>
        <D.DialogContent>
          <D.DialogTitle>Commands</D.DialogTitle>
          <D.DialogDescription>Find a draft action.</D.DialogDescription>
          <D.Command label="Commands">
            <D.CommandInput placeholder="Search actions" />
            <D.CommandList>
              <D.CommandEmpty>No actions</D.CommandEmpty>
              {["New draft", "Open history"].map((x) => (
                <D.CommandItem key={x} onSelect={notify(x)}>
                  {x}
                </D.CommandItem>
              ))}
            </D.CommandList>
          </D.Command>
        </D.DialogContent>
      </D.Dialog>,
    ],
  ],
  Navigation: [
    [
      "Tabs",
      "Switch peer views with arrow keys.",
      <D.Tabs defaultValue="summary">
        <D.TabsList aria-label="Record">
          <D.TabsTrigger value="summary">Summary</D.TabsTrigger>
          <D.TabsTrigger value="history">History</D.TabsTrigger>
        </D.TabsList>
        <D.TabsContent value="summary">Draft</D.TabsContent>
        <D.TabsContent value="history">Version 1 saved</D.TabsContent>
      </D.Tabs>,
    ],
    [
      "Breadcrumb",
      "Link to parent pages.",
      <D.Breadcrumb>
        <D.BreadcrumbList>
          <D.BreadcrumbItem>
            <D.BreadcrumbLink href="#Foundations">Destiny</D.BreadcrumbLink>
          </D.BreadcrumbItem>
          <D.BreadcrumbSeparator />
          <D.BreadcrumbItem>
            <D.BreadcrumbPage>Library</D.BreadcrumbPage>
          </D.BreadcrumbItem>
        </D.BreadcrumbList>
      </D.Breadcrumb>,
    ],
    ["Pagination", "Select a numbered page.", <Pages />],
    [
      "NavigationMenu",
      "Link to product areas.",
      <D.NavigationMenu aria-label="Examples">
        <D.NavigationMenuList>
          <D.NavigationMenuItem>
            <D.NavigationMenuLink href="#JobOS">Board</D.NavigationMenuLink>
          </D.NavigationMenuItem>
          <D.NavigationMenuItem>
            <D.NavigationMenuLink href="#Resume%20AI">
              Editor
            </D.NavigationMenuLink>
          </D.NavigationMenuItem>
        </D.NavigationMenuList>
      </D.NavigationMenu>,
    ],
    [
      "Menubar",
      "Group application commands.",
      <D.Menubar>
        <D.MenubarMenu>
          <D.MenubarTrigger>File</D.MenubarTrigger>
          <D.MenubarContent>
            <D.MenubarItem onSelect={notify("Saved")}>Save</D.MenubarItem>
          </D.MenubarContent>
        </D.MenubarMenu>
      </D.Menubar>,
    ],
    [
      "Sidebar",
      "Static sidebar sample. Also supports offcanvas and icon modes.",
      <D.SidebarProvider>
        <D.Sidebar collapsible="none">
          <D.SidebarMenu>
            {["Inbox", "Saved"].map((x) => (
              <D.SidebarMenuItem key={x}>
                <D.SidebarMenuButton onClick={notify(x)}>
                  {x}
                </D.SidebarMenuButton>
              </D.SidebarMenuItem>
            ))}
          </D.SidebarMenu>
        </D.Sidebar>
      </D.SidebarProvider>,
    ],
    [
      "Accordion",
      "Expand one answer at a time.",
      <D.Accordion type="single" collapsible>
        <D.AccordionItem value="a">
          <D.AccordionTrigger>Where is my draft?</D.AccordionTrigger>
          <D.AccordionContent>In this browser session.</D.AccordionContent>
        </D.AccordionItem>
      </D.Accordion>,
    ],
    [
      "Collapsible",
      "Show optional details.",
      <D.Collapsible>
        <D.CollapsibleTrigger asChild>
          <D.Button variant="outline">Toggle details</D.Button>
        </D.CollapsibleTrigger>
        <D.CollapsibleContent>Created yesterday</D.CollapsibleContent>
      </D.Collapsible>,
    ],
  ],
  Feedback: [
    [
      "Badge",
      "Compact labels for persistent state.",
      <div className="row">
        {(
          [
            "default",
            "outline",
            "secondary",
            "ghost",
            "link",
            "destructive",
          ] as const
        ).map((v) => (
          <D.Badge variant={v} key={v}>
            {v}
          </D.Badge>
        ))}
      </div>,
    ],
    [
      "Alert",
      "Use destructive for errors.",
      <D.Alert>
        <D.AlertTitle>Review complete</D.AlertTitle>
        <D.AlertDescription>Two suggestions available.</D.AlertDescription>
      </D.Alert>,
    ],
    [
      "Toaster",
      "Transient confirmation via Sonner.",
      <D.Button onClick={() => D.toast.success("Changes saved")}>
        Show toast
      </D.Button>,
    ],
    ["Spinner", "Indeterminate activity.", <D.Spinner aria-label="Checking" />],
    [
      "Skeleton",
      "Preserve layout while loading.",
      <D.Skeleton style={{ height: 40 }} />,
    ],
    [
      "Progress",
      "Determinate completion.",
      <D.Progress aria-label="Completion" value={65} />,
    ],
    [
      "Empty",
      "Explain why there are no results.",
      <D.Empty>
        <D.EmptyTitle>No saved roles</D.EmptyTitle>
        <D.EmptyDescription>Star a role to save it.</D.EmptyDescription>
      </D.Empty>,
    ],
  ],
  Data: [
    [
      "Table",
      "Semantic rows and headers.",
      <D.Table aria-label="Teams">
        <D.TableHeader>
          <D.TableRow>
            <D.TableHead>Team</D.TableHead>
            <D.TableHead>Roles</D.TableHead>
          </D.TableRow>
        </D.TableHeader>
        <D.TableBody>
          {roles.map((r) => (
            <D.TableRow key={r.name}>
              <D.TableCell>{r.name}</D.TableCell>
              <D.TableCell>{r.value}</D.TableCell>
            </D.TableRow>
          ))}
        </D.TableBody>
      </D.Table>,
    ],
    [
      "DataTable",
      "Sort by clicking a column header.",
      <D.DataTable
        label="Team positions"
        rows={roles}
        rowKey={(r) => r.name}
        columns={[
          {
            label: "Team",
            render: (r) => r.name,
            compare: (a, b) => a.name.localeCompare(b.name),
          },
          {
            label: "Roles",
            render: (r) => r.value,
            compare: (a, b) => a.value - b.value,
          },
        ]}
      />,
    ],
    [
      "BarChart",
      "Compare magnitudes alongside their numbers.",
      <D.BarChart label="Open roles" values={roles} />,
    ],
    ["RecordList", "Select one row for detail.", <Directory />],
    [
      "Card",
      "Group related information.",
      <D.Card>
        <D.CardHeader>
          <D.CardTitle>Design engineer</D.CardTitle>
          <D.CardDescription>London · Hybrid</D.CardDescription>
        </D.CardHeader>
      </D.Card>,
    ],
    [
      "Item",
      "Compact content row.",
      <D.Item variant="outline">
        <D.ItemContent>
          <D.ItemTitle>Profile</D.ItemTitle>
          <D.ItemDescription>Updated today</D.ItemDescription>
        </D.ItemContent>
      </D.Item>,
    ],
    [
      "Avatar",
      "Image with fallback initials.",
      <D.Avatar>
        <D.AvatarFallback>MS</D.AvatarFallback>
      </D.Avatar>,
    ],
    [
      "Attachment",
      "File metadata and actions.",
      <D.Attachment>
        <D.AttachmentMedia>
          <Paperclip />
        </D.AttachmentMedia>
        <D.AttachmentContent>
          <D.AttachmentTitle>Resume.pdf</D.AttachmentTitle>
          <D.AttachmentDescription>124 KB</D.AttachmentDescription>
        </D.AttachmentContent>
      </D.Attachment>,
    ],
    [
      "Message",
      "Group a sender and response.",
      <D.Message>
        <D.MessageContent>
          <D.MessageHeader>Mira</D.MessageHeader>Can we meet tomorrow?
        </D.MessageContent>
      </D.Message>,
    ],
    [
      "Bubble",
      "Short conversational messages.",
      <D.Bubble>
        <D.BubbleContent>See you at ten.</D.BubbleContent>
      </D.Bubble>,
    ],
    [
      "Marker",
      "Separate a timeline by date.",
      <D.Marker variant="separator">
        <D.MarkerContent>Today</D.MarkerContent>
      </D.Marker>,
    ],
  ],
  Layout: [
    ["Separator", "Divide related groups.", <D.Separator />],
    [
      "AspectRatio",
      "Reserve a fixed media ratio.",
      <D.AspectRatio ratio={3}>
        <div className="target">3 × 1</div>
      </D.AspectRatio>,
    ],
    [
      "ScrollArea",
      "Scroll a bounded region.",
      <D.ScrollArea style={{ height: 88 }}>
        {cities.map((x) => (
          <div style={{ padding: 8 }} key={x}>
            {x}
          </div>
        ))}
      </D.ScrollArea>,
    ],
    [
      "Resizable",
      "Drag the handle to resize panes.",
      <D.ResizablePanelGroup orientation="horizontal" style={{ height: 100 }}>
        <D.ResizablePanel>
          <div className="target">Editor</div>
        </D.ResizablePanel>
        <D.ResizableHandle withHandle />
        <D.ResizablePanel>
          <div className="target">Preview</div>
        </D.ResizablePanel>
      </D.ResizablePanelGroup>,
    ],
    [
      "EditorialShowcase",
      "Editorial cards in a Destiny carousel with header, progress and floating arrows.",
      <D.EditorialShowcase
        eyebrow="Products"
        title="Explore products"
        subtitle="Previews of the products I build and ship."
        actionHref="#Portfolio"
        actionLabel="All products →"
        label="Product showcase"
        items={showcaseItems}
      />,
    ],
    [
      "Motion",
      "Shared hover, press, thumbnail zoom and arrow tokens.",
      <MotionDemo />,
    ],
    [
      "Icons",
      "Product and brand marks for chips, badges and stack pills.",
      <IconGallery />,
    ],
    [
      "Carousel",
      "Swipe or use the controls.",
      <div style={{ marginInline: 50 }}>
        <D.Carousel aria-label="Portfolio">
          <D.CarouselContent>
            {cities.map((x) => (
              <D.CarouselItem key={x}>
                <div className="target">{x}</div>
              </D.CarouselItem>
            ))}
          </D.CarouselContent>
          <D.CarouselPrevious />
          <D.CarouselNext />
        </D.Carousel>
      </div>,
    ],
    [
      "DirectionProvider",
      "Right-to-left control order.",
      <D.DirectionProvider dir="rtl">
        <D.RadioGroup
          defaultValue="a"
          aria-label="Direction demo"
          orientation="horizontal"
        >
          <D.RadioGroupItem value="a" aria-label="First" />
          <D.RadioGroupItem value="b" aria-label="Second" />
        </D.RadioGroup>
      </D.DirectionProvider>,
    ],
  ],
};
export function Components() {
  const [query, Q] = useState(""),
    [group, G] = useState("All");
  const entries = Object.entries(groups).flatMap(([category, demos]) =>
    demos.map(([name, detail, node]) => ({ name, detail, node, category })),
  );
  const shown = entries.filter(
    (x) =>
      (group === "All" || group === x.category) &&
      [x.name, x.category, x.detail]
        .join(" ")
        .toLowerCase()
        .replace(/[ -]/g, "")
        .includes(query.toLowerCase().replace(/[ -]/g, "")),
  );
  return (
    <div className="catalog">
      <D.Toaster />
      <div className="tools">
        <D.Input
          aria-label="Search components"
          placeholder="Search components…"
          type="search"
          value={query}
          onChange={(e) => Q(e.target.value)}
        />
        <output>
          {shown.length} of {entries.length} components
        </output>
      </div>
      <div className="row filters">
        {["All", ...Object.keys(groups)].map((x) => (
          <D.Button
            key={x}
            size="sm"
            aria-pressed={group === x}
            variant={group === x ? "default" : "ghost"}
            onClick={() => G(x)}
          >
            {x}
          </D.Button>
        ))}
      </div>
      {shown.length === 0 && (
        <D.Button
          variant="outline"
          onClick={() => {
            Q("");
            G("All");
          }}
        >
          Clear filters
        </D.Button>
      )}
      <div className="specimens">
        {shown.map(({ name, detail, node, category }) => (
          <div className="specimen" key={name} data-demo={name}>
            <small>{category}</small>
            <h2>{name}</h2>
            <p>{detail}</p>
            <div className="demo">{node}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
