import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select.js";
import { Button } from "./button.js";

export const schemes = { paper: "Paper", grove: "Grove", orchid: "Orchid" };
export type Scheme = keyof typeof schemes;

export function SchemePicker({
  value,
  onChange,
}: {
  value: Scheme;
  onChange: (scheme: Scheme) => void;
}) {
  return (
    <Select value={value} onValueChange={(id) => onChange(id as Scheme)}>
      <SelectTrigger className="destiny-scheme" aria-label="Color scheme">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="start" collisionPadding={12}>
        {Object.entries(schemes).map(([id, name]) => (
          <SelectItem key={id} value={id}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export type Appearance = {
  scheme: Scheme;
  mode: "system" | "light" | "dark";
  density: "comfortable" | "compact";
};

export function AppearancePanel({
  value,
  defaults,
  dark,
  onChange,
}: {
  value: Appearance;
  defaults: Appearance;
  dark: boolean;
  onChange: (next: Appearance) => void;
}) {
  function choices<K extends keyof Appearance>(
    key: K,
    title: string,
    options: Record<Appearance[K], string>,
  ) {
    return (
      <fieldset>
        <legend>{title}</legend>
        <div>
          {(Object.keys(options) as Appearance[K][]).map((option) => (
            <Button
              variant="ghost"
              type="button"
              key={option}
              aria-pressed={value[key] === option}
              onClick={() => onChange({ ...value, [key]: option })}
            >
              {key === "scheme" && (
                <span
                  aria-hidden="true"
                  data-scheme={option}
                  className={dark ? "destiny dark" : "destiny"}
                >
                  <i />
                </span>
              )}
              {options[option]}
            </Button>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <div className="destiny-appearance">
      {choices("mode", "Theme", {
        system: "System",
        light: "Light",
        dark: "Dark",
      })}
      {choices("scheme", "Color scheme", schemes)}
      {choices("density", "Density", {
        comfortable: "Comfortable",
        compact: "Compact",
      })}
      <Button variant="ghost" type="button" onClick={() => onChange(defaults)}>
        Reset to defaults
      </Button>
    </div>
  );
}
