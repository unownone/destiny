import * as React from "react";
import { Button } from "./button.js";
import { Copy } from "lucide-react";

/** A selectable code or shell snippet. Call initCodeBlocks once in the browser to enable copying. */
export function CodeBlock({ code, label = "Code", copyLabel = "Copy code", className }: {
  code: string;
  label?: string;
  copyLabel?: string;
  className?: string;
}) {
  return <div data-slot="code-block" className={className}>
    <div data-slot="code-block-header"><span>{label}</span><Button type="button" size="sm" variant="ghost" data-code-copy aria-label={copyLabel} hidden><Copy aria-hidden="true" size={14} /><span data-copy-label>Copy</span></Button></div>
    <pre tabIndex={0}><code>{code}</code></pre>
    <span data-code-status role="status" aria-live="polite" className="destiny-code-status" />
  </div>;
}

/** Enhance server-rendered or client-rendered code blocks; safe to call more than once. */
export function initCodeBlocks(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-slot="code-block"]').forEach(block => {
    const button = block.querySelector<HTMLButtonElement>('[data-code-copy]');
    const code = block.querySelector('pre code');
    const status = block.querySelector<HTMLElement>('[data-code-status]');
    const label = block.querySelector<HTMLElement>('[data-copy-label]');
    if (!button || !code || !status || !label || button.dataset.initialized) return;
    button.dataset.initialized = "true";
    button.hidden = false;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    button.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(code.textContent || '');
        status.textContent = 'Copied to clipboard.';
        label.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => { label.textContent = 'Copy'; }, 2000);
      } catch {
        clearTimeout(resetTimer);
        label.textContent = 'Copy';
        status.textContent = 'Could not copy. Select the code and copy it manually.';
      }
    });
  });
}
