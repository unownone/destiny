import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Upload } from "lucide-react";
import { Button } from "./button.js";
import { Input } from "./input.js";
import { Checkbox } from "./checkbox.js";
import { Popover, PopoverTrigger, PopoverContent } from "./popover.js";
import { Calendar } from "./calendar.js";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "./table.js";

export function MultiSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          {label} ({value.length})
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <fieldset className="grid gap-3">
          <legend className="mb-3 font-medium">{label}</legend>
          {options.map((x) => (
            <label className="flex items-center gap-2" key={x}>
              <Checkbox
                checked={value.includes(x)}
                onCheckedChange={(next) =>
                  onChange(next ? [...value, x] : value.filter((v) => v !== x))
                }
              />
              {x}
            </label>
          ))}
        </fieldset>
      </PopoverContent>
    </Popover>
  );
}
export function DatePicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: Date;
  onChange: (date: Date | undefined) => void;
}) {
  const [open, set] = useState(false);
  return (
    <Popover open={open} onOpenChange={set}>
      <PopoverTrigger asChild>
        <Button variant="outline">
          {label} {value?.toLocaleDateString()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          defaultMonth={value}
          selected={value}
          onSelect={(d) => {
            onChange(d);
            set(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
export function FileDropzone({
  label,
  onFiles,
  multiple = false,
}: {
  label: string;
  onFiles: (files: File[]) => void;
  multiple?: boolean;
}) {
  const [over, set] = useState(false);
  return (
    <label
      data-over={over}
      className="relative flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-input p-5 text-sm focus-within:border-primary data-[over=true]:bg-secondary"
      onDragOver={(e) => {
        e.preventDefault();
        set(true);
      }}
      onDragLeave={() => set(false)}
      onDrop={(e) => {
        e.preventDefault();
        set(false);
        onFiles(
          Array.from(e.dataTransfer.files).slice(0, multiple ? undefined : 1),
        );
      }}
    >
      <Upload aria-hidden size={18} />
      {label}
      <input
        className="absolute inset-0 size-full cursor-pointer opacity-0"
        type="file"
        multiple={multiple}
        onChange={(e) => {
          onFiles(Array.from(e.target.files ?? []));
          e.target.value = "";
        }}
      />
    </label>
  );
}
export function BarChart({
  label,
  values,
}: {
  label: string;
  values: { name: string; value: number }[];
}) {
  const max = Math.max(1, ...values.map((v) => Math.abs(v.value)));
  return (
    <figure>
      <figcaption className="mb-3 font-medium">{label}</figcaption>
      {values.map((v) => (
        <div
          key={v.name}
          className="grid grid-cols-[1fr_2fr_auto] items-center gap-3 text-sm"
        >
          <span>{v.name}</span>
          <span
            aria-hidden
            className="h-2 rounded-sm bg-primary"
            style={{ width: (Math.abs(v.value) / max) * 100 + "%" }}
          />
          {v.value}
        </div>
      ))}
    </figure>
  );
}
type Column<T> = {
  label: string;
  render: (row: T) => ReactNode;
  compare?: (a: T, b: T) => number;
};
export function DataTable<T>({
  label,
  rows,
  columns,
  rowKey,
}: {
  label: string;
  rows: readonly T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
}) {
  const [sort, set] = useState({ index: -1, asc: true });
  const compare = columns[sort.index]?.compare;
  const ordered = compare
    ? [...rows].sort((a, b) => (sort.asc ? compare(a, b) : compare(b, a)))
    : rows;
  return (
    <Table aria-label={label}>
      <TableHeader>
        <TableRow>
          {columns.map(({ label, compare }, index) => {
            const active = sort.index === index;
            const Icon = active
              ? sort.asc
                ? ArrowUp
                : ArrowDown
              : ArrowUpDown;
            return (
              <TableHead
                key={label}
                aria-sort={
                  active ? (sort.asc ? "ascending" : "descending") : undefined
                }
              >
                {compare ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => set({ index, asc: !active || !sort.asc })}
                  >
                    {label}
                    <Icon />
                  </Button>
                ) : (
                  label
                )}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {ordered.map((row) => (
          <TableRow key={rowKey(row)}>
            {columns.map((c) => (
              <TableCell key={c.label}>{c.render(row)}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
export function PasswordInput(
  props: Omit<React.ComponentProps<typeof Input>, "type">,
) {
  const [reveal, set] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <Input {...props} type={reveal ? "text" : "password"} />
      <Button type="button" variant="outline" onClick={() => set(!reveal)}>
        {reveal ? "Hide" : "Show"} password
      </Button>
    </div>
  );
}
