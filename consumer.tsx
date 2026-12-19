import "@unownone/destiny/style.css";
import { Button, Input, RecordList } from "@unownone/destiny";
import type { ComponentProps } from "react";

const action: ComponentProps<typeof Button> = { variant: "outline", size: "sm" };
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
