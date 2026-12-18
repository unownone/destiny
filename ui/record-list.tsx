import type { ReactNode } from "react";
import { Button } from "./button.js";
export function RecordList({
  label,
  records,
  selected,
  onSelect,
}: {
  label: string;
  records: { id: string; title: string; meta: string; status: ReactNode }[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ul aria-label={label}>
      {records.map((r) => (
        <li key={r.id}>
          <Button
            type="button"
            variant="ghost"
            aria-pressed={selected === r.id}
            onClick={() => onSelect(r.id)}
            className="w-full h-auto justify-between text-left whitespace-normal border-b rounded-none py-3 aria-pressed:bg-secondary"
          >
            <span>
              {r.title}
              <span className="block text-xs text-muted-foreground">
                {r.meta}
              </span>
            </span>
            {r.status}
          </Button>
        </li>
      ))}
    </ul>
  );
}
