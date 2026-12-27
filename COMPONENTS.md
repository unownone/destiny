# Destiny component inventory

85 interactive examples. Run `npm run dev` and open Components to filter by name, category or purpose. Regenerate this file with `node inventory.mjs`.

## Contextual editing

| Component | Usage |
| --- | --- |
| `CompactField` | Quiet label and field wrapper |
| `SelectionToolbar` | Selection formatting and block style actions |
| `BlockActionMenu` | Compact icon palette with hover and hold names |
| `EditorSaveButton` | Save status and compact mobile icon |
| `FontPicker` | Search caller supplied font catalog and inherit a family |
| `ResponsiveInspector` | Desktop dock and mobile style sheet |

## Actions

| Component | Usage |
| --- | --- |
| `Button` | Primary, secondary, outline, ghost, link and destructive actions. |
| `ButtonGroup` | Keep related actions together. |
| `Toggle` | Press again to clear the state. |
| `ToggleGroup` | Single or multiple selection. Arrow keys move between options. |
| `Kbd` | Show a keyboard shortcut. |

## Fields

| Component | Usage |
| --- | --- |
| `Input` | Native text, email, number, URL, telephone, search and file types. |
| `Textarea` | Multiline text with content sizing. |
| `PasswordInput` | Reveal or hide sensitive text. |
| `InputGroup` | Pair a control with a prefix or action. |
| `InputOTP` | Paste or type a numeric verification code. |
| `Label` | Activate a field from its visible label. |
| `Field` | Connect validation messages to the control. |
| `Form` | Submit an empty field to test React Hook Form validation. |
| `FileDropzone` | Select multiple local files. Nothing is uploaded. |

## Selection

| Component | Usage |
| --- | --- |
| `Checkbox` | Independent choices with checked, mixed and disabled states. |
| `RadioGroup` | Choose one value. Use arrow keys to change it. |
| `Switch` | Apply a setting immediately. |
| `Slider` | Drag or use the keyboard to adjust a value. |
| `NativeSelect` | Use the platform picker. |
| `Select` | Choose one option from a styled list. |
| `Combobox` | Type to filter, then press Enter. |
| `MultiSelect` | Check several options without closing the list. |
| `DatePicker` | Choose a date in a popover. |
| `Calendar` | Browse months and select a day. |

## Overlays

| Component | Usage |
| --- | --- |
| `Sheet` | Inspect details from any edge. |
| `Dialog` | Keep attention on one task. |
| `AlertDialog` | Confirm a destructive action. |
| `Drawer` | Drag to dismiss on touch devices. |
| `Popover` | Reveal contextual controls. |
| `Tooltip` | Hover or focus for a hint. |
| `HoverCard` | Preview a link on hover. |
| `DropdownMenu` | Choose an action. |
| `ContextMenu` | Right-click or long-press the target. |
| `Command` | Search actions and select with Enter. |

## Navigation

| Component | Usage |
| --- | --- |
| `Tabs` | Switch peer views with arrow keys. |
| `Breadcrumb` | Link to parent pages. |
| `Pagination` | Select a numbered page. |
| `NavigationMenu` | Link to product areas. |
| `Menubar` | Group application commands. |
| `Sidebar` | Static sidebar sample. Also supports offcanvas and icon modes. |
| `Accordion` | Expand one answer at a time. |
| `Collapsible` | Show optional details. |

## Feedback

| Component | Usage |
| --- | --- |
| `CodeBlock` | Selectable code with an accessible copy action. |
| `Badge` | Compact labels for persistent state. |
| `Alert` | Use destructive for errors. |
| `Toaster` | Transient confirmation via Sonner. |
| `Spinner` | Indeterminate activity. |
| `Skeleton` | Preserve layout while loading. |
| `Progress` | Determinate completion. |
| `Empty` | Explain why there are no results. |

## Data

| Component | Usage |
| --- | --- |
| `Table` | Semantic rows and headers. |
| `DataTable` | Sort by clicking a column header. |
| `BarChart` | Compare magnitudes alongside their numbers. |
| `RecordList` | Select one row for detail. |
| `Card` | Group related information. |
| `Item` | Compact content row. |
| `Avatar` | Image with fallback initials. |
| `Attachment` | File metadata and actions. |
| `Message` | Group a sender and response. |
| `Bubble` | Short conversational messages. |
| `Marker` | Separate a timeline by date. |

## Layout

| Component | Usage |
| --- | --- |
| `Separator` | Divide related groups. |
| `AspectRatio` | Reserve a fixed media ratio. |
| `ScrollArea` | Scroll a bounded region. |
| `Resizable` | Drag the handle to resize panes. |
| `EditorialShowcase` | Editorial cards in a Destiny carousel with header, progress and floating arrows. |
| `Motion` | Shared hover, press, thumbnail zoom and arrow tokens. |
| `Icons` | Product and brand marks for chips, badges and stack pills. |
| `Carousel` | Swipe or use the controls. |
| `DirectionProvider` | Right-to-left control order. |

## Product motion

| Component | Usage |
| --- | --- |
| `StatusPill` | Semantic status with a live pulse, always paired with words. |
| `Reveal` | Scroll-in entrance that stays still under reduced motion. |
| `AnimatedCounter` | Count up to a metric when the number enters view. |
| `Bento` | Responsive feature grid with counters and hover rise. |
| `LoopStrip` | Numbered product loop with an active step and filling connectors. |
| `FlowPipeline` | MCP clients wired into a hub and worker lanes. Grove light and dark. |
| `SieveStack` | Listings pass named gates. Drops keep a reason; fits light up. |
| `QueueLease` | Workers claim a time-boxed lease. The next worker takes the next open item. |
| `StageBoard` | A job moves across stages while a blocked card keeps its reason. |

## Complete public API by source module

| Module | Exports |
| --- | --- |
| [alert](ui/alert.tsx) | `Alert`, `AlertTitle`, `AlertDescription` |
| [badge](ui/badge.tsx) | `Badge`, `badgeVariants` |
| [button](ui/button.tsx) | `Button`, `buttonVariants` |
| [input](ui/input.tsx) | `Input` |
| [sheet](ui/sheet.tsx) | `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription` |
| [tabs](ui/tabs.tsx) | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants` |
| [textarea](ui/textarea.tsx) | `Textarea` |
| [record-list](ui/record-list.tsx) | `RecordList` |
| [accordion](ui/accordion.tsx) | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` |
| [alert-dialog](ui/alert-dialog.tsx) | `AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogMedia`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger` |
| [aspect-ratio](ui/aspect-ratio.tsx) | `AspectRatio` |
| [attachment](ui/attachment.tsx) | `Attachment`, `AttachmentGroup`, `AttachmentMedia`, `AttachmentContent`, `AttachmentTitle`, `AttachmentDescription`, `AttachmentActions`, `AttachmentAction`, `AttachmentTrigger` |
| [avatar](ui/avatar.tsx) | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarBadge`, `AvatarGroup`, `AvatarGroupCount` |
| [breadcrumb](ui/breadcrumb.tsx) | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` |
| [bubble](ui/bubble.tsx) | `BubbleGroup`, `Bubble`, `BubbleContent`, `BubbleReactions` |
| [button-group](ui/button-group.tsx) | `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `buttonGroupVariants` |
| [calendar](ui/calendar.tsx) | `Calendar`, `CalendarDayButton` |
| [card](ui/card.tsx) | `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent` |
| [carousel](ui/carousel.tsx) | `CarouselApi`, `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` |
| [checkbox](ui/checkbox.tsx) | `Checkbox` |
| [collapsible](ui/collapsible.tsx) | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` |
| [combobox](ui/combobox.tsx) | `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, `ComboboxEmpty`, `ComboboxSeparator`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxTrigger`, `ComboboxValue`, `useComboboxAnchor` |
| [command](ui/command.tsx) | `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator` |
| [context-menu](ui/context-menu.tsx) | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuGroup`, `ContextMenuPortal`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuRadioGroup` |
| [dialog](ui/dialog.tsx) | `Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`, `NativeDialog` |
| [direction](ui/direction.tsx) | `DirectionProvider`, `useDirection` |
| [drawer](ui/drawer.tsx) | `Drawer`, `DrawerPortal`, `DrawerOverlay`, `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerHeader`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription` |
| [dropdown-menu](ui/dropdown-menu.tsx) | `DropdownMenu`, `DropdownMenuPortal`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` |
| [empty](ui/empty.tsx) | `Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyMedia` |
| [field](ui/field.tsx) | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldContent`, `FieldTitle` |
| [form](ui/form.tsx) | `useFormField`, `Form`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `FormField` |
| [hover-card](ui/hover-card.tsx) | `HoverCard`, `HoverCardTrigger`, `HoverCardContent` |
| [input-group](ui/input-group.tsx) | `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea` |
| [input-otp](ui/input-otp.tsx) | `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator` |
| [item](ui/item.tsx) | `Item`, `ItemMedia`, `ItemContent`, `ItemActions`, `ItemGroup`, `ItemSeparator`, `ItemTitle`, `ItemDescription`, `ItemHeader`, `ItemFooter` |
| [kbd](ui/kbd.tsx) | `Kbd`, `KbdGroup` |
| [label](ui/label.tsx) | `Label` |
| [marker](ui/marker.tsx) | `Marker`, `MarkerIcon`, `MarkerContent`, `markerVariants` |
| [menubar](ui/menubar.tsx) | `Menubar`, `MenubarPortal`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarGroup`, `MenubarSeparator`, `MenubarLabel`, `MenubarItem`, `MenubarShortcut`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent` |
| [message](ui/message.tsx) | `MessageGroup`, `Message`, `MessageAvatar`, `MessageContent`, `MessageFooter`, `MessageHeader` |
| [native-select](ui/native-select.tsx) | `NativeSelect`, `NativeSelectOptGroup`, `NativeSelectOption` |
| [navigation-menu](ui/navigation-menu.tsx) | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuContent`, `NavigationMenuTrigger`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuViewport`, `navigationMenuTriggerStyle` |
| [pagination](ui/pagination.tsx) | `Pagination`, `PaginationContent`, `PaginationLink`, `PaginationItem`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` |
| [popover](ui/popover.tsx) | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription` |
| [progress](ui/progress.tsx) | `Progress` |
| [radio-group](ui/radio-group.tsx) | `RadioGroup`, `RadioGroupItem` |
| [resizable](ui/resizable.tsx) | `ResizableHandle`, `ResizablePanel`, `ResizablePanelGroup` |
| [scroll-area](ui/scroll-area.tsx) | `ScrollArea`, `ScrollBar` |
| [select](ui/select.tsx) | `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue` |
| [separator](ui/separator.tsx) | `Separator` |
| [sidebar](ui/sidebar.tsx) | `Sidebar`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarGroupLabel`, `SidebarHeader`, `SidebarInput`, `SidebarInset`, `SidebarMenu`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuButton`, `SidebarMenuItem`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubButton`, `SidebarMenuSubItem`, `SidebarProvider`, `SidebarRail`, `SidebarSeparator`, `SidebarTrigger`, `useSidebar` |
| [skeleton](ui/skeleton.tsx) | `Skeleton` |
| [slider](ui/slider.tsx) | `Slider` |
| [sonner](ui/sonner.tsx) | `Toaster`, `toast` |
| [spinner](ui/spinner.tsx) | `Spinner` |
| [switch](ui/switch.tsx) | `Switch` |
| [table](ui/table.tsx) | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption` |
| [toggle-group](ui/toggle-group.tsx) | `ToggleGroup`, `ToggleGroupItem` |
| [toggle](ui/toggle.tsx) | `Toggle`, `toggleVariants` |
| [tooltip](ui/tooltip.tsx) | `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider` |
| [portal](ui/portal.tsx) | `useDestinyPortal`, `DestinyPortalProvider` |
| [patterns](ui/patterns.tsx) | `MultiSelect`, `DatePicker`, `FileDropzone`, `BarChart`, `DataTable`, `PasswordInput` |
| [scheme](ui/scheme.tsx) | `SchemePicker`, `AppearancePanel`, `schemes`, `Scheme`, `Appearance` |
| [editorial](ui/editorial.tsx) | `EditorialCard`, `EditorialShowcase`, `EditorialItem` |
| [icons](ui/icons.tsx) | `IkrOneIcon`, `JobOSIcon`, `ResumeAIIcon`, `ProsumeIcon`, `HireACatIcon`, `CodexIcon`, `LevelrailIcon`, `GitHubIcon`, `LinkedInIcon`, `XIcon`, `InstagramIcon`, `MediumIcon`, `HashnodeIcon`, `DevToIcon`, `SubstackIcon`, `CursorIcon`, `GoogleIcon`, `GeminiIcon`, `OpenAIIcon`, `AnthropicIcon`, `ClaudeIcon`, `CloudflareIcon`, `OracleIcon`, `DockerIcon`, `PostgresIcon`, `NeonIcon`, `LinearIcon`, `VercelIcon`, `NextJsIcon`, `AstroIcon`, `TypeScriptIcon`, `ReactIcon`, `ProductIcon`, `BrandIcon`, `IconProps`, `productIconNames`, `ProductIconName`, `brandIconNames`, `BrandIconName` |
| [motion](ui/motion.tsx) | `usePrefersReducedMotion`, `useTicker`, `formatLease`, `PlaybackControls` |
| [status-pill](ui/status-pill.tsx) | `StatusPillTone`, `StatusPill`, `statusPillVariants` |
| [reveal](ui/reveal.tsx) | `Reveal` |
| [animated-counter](ui/animated-counter.tsx) | `AnimatedCounter` |
| [bento](ui/bento.tsx) | `Bento`, `BentoItem`, `BentoTitle`, `BentoDescription` |
| [loop-strip](ui/loop-strip.tsx) | `LoopStep`, `LoopStrip` |
| [flow-pipeline](ui/flow-pipeline.tsx) | `FlowPipelineNode`, `FlowPipeline` |
| [sieve-stack](ui/sieve-stack.tsx) | `SieveItem`, `SieveGate`, `SieveStack` |
| [queue-lease](ui/queue-lease.tsx) | `QueueWorker`, `QueueLeaseItem`, `LeaseTimer`, `QueueLease` |
| [stage-board](ui/stage-board.tsx) | `StageColumn`, `StageCard`, `StageBoard` |
| [editor-controls](ui/editor-controls.tsx) | `CompactField`, `BlockActionMenu`, `EditorSaveButton`, `SelectionToolbar`, `ResponsiveInspector`, `FontPicker`, `CompactFieldProps`, `EditorAction`, `ResponsiveInspectorProps`, `FontPickerProps` |
| [workspace-controls](ui/workspace-controls.tsx) | `SettingsSection`, `PropertyRow`, `NumericStepper`, `FontInventoryRow`, `ChoiceCards`, `ResponsiveActionDialog`, `DocumentToolbar`, `SidebarPeek`, `RevisionTimeline`, `FileDropRegion`, `FileDropZone`, `ChoiceCard`, `RevisionTimelineEntry`, `RevisionTimelineGroup` |
| [code-block](ui/code-block.tsx) | `CodeBlock`, `initCodeBlocks` |
## Workspace compositions

These are presentation controls, not resume-specific state or persistence.

| Component | Usage |
| --- | --- |
| `SettingsSection` | Inside `Accordion type="multiple"`; keep current settings visible in a compact summary. |
| `PropertyRow`, `NumericStepper` | Compact label/control rows and bounded number increments with units. |
| `FontInventoryRow` | A font specimen and usage information; use `FontPicker allowInherit={false}` for a required document default. |
| `ResponsiveActionDialog` | Controlled desktop dialog / mobile bottom sheet with a scrollable body and pinned footer, keeping the same mounted form across breakpoints. |
| `ChoiceCards` | Labelled single-selection format tiles; native radio keyboard semantics. |
| `DocumentToolbar` | Title/menu and state on the left; contextual actions on the right. The host chooses the primary action. |
| `SidebarPeek` | Temporary navigation over an existing icon rail; never changes the persistent sidebar width. |
| `RevisionTimeline` | Group saved versions by date. Pass the currently selected revision and authorized actions. |
| `FileDropRegion`, `FileDropZone` | A page drop region with a persistent compact or empty-state large file picker. The host validates file contents and decides whether to import; Destiny never uploads. |

All examples are in the Resume AI gallery. Use the Paper scheme and existing tokens. Icon-only actions require accessible names. Keep public-link permissions, publication, locking, save and restore semantics in the host application. `accept` is a file-picker hint, not security validation; validate MIME, bytes, limits, and archive contents before processing.

Set `animated` on `CollapsibleContent` for opt-in height transitions. Sheet and workspace action transitions are short, and all honor reduced motion.
