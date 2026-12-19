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
    <select
      className="destiny-scheme"
      aria-label="Color scheme"
      value={value}
      onChange={(event) => onChange(event.target.value as Scheme)}
    >
      {Object.entries(schemes).map(([id, name]) => (
        <option key={id} value={id}>
          {name}
        </option>
      ))}
    </select>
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
            <button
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
            </button>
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
      <button type="button" onClick={() => onChange(defaults)}>
        Reset to defaults
      </button>
    </div>
  );
}
