import { Marked, type Tokens } from "marked";

export interface CopyLabels {
  copy: string;
  copied: string;
}

const repositoryBase = "https://github.com/laneforge-dev/laneforge/blob/main/";
const allowedProtocols = new Set(["http:", "https:", "mailto:"]);
const copyIcon =
  '<svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4 fill-none stroke-current" stroke-width="1.75"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>';

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeHref(href: string): string | undefined {
  try {
    const url = new URL(href, repositoryBase);
    return allowedProtocols.has(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function commandCard(code: string, lang: string, labels: CopyLabels): string {
  const command = escapeHtml(code);
  const copy = escapeHtml(labels.copy);
  return `<div class="command-card max-w-full overflow-hidden rounded-lg border border-border bg-card">
<div class="flex min-h-11 items-center justify-between gap-3 border-b border-border px-4 py-1">
<span class="font-mono text-xs text-faint">${escapeHtml(lang)}</span>
<button type="button" class="inline-flex min-h-9 items-center gap-2 rounded-md px-2 text-xs text-faint transition-colors hover:bg-raised hover:text-foreground" data-copy-command="${command}" data-copy-label="${copy}" data-copied-label="${escapeHtml(labels.copied)}" aria-label="${copy}">${copyIcon}<span data-copy-text>${copy}</span></button>
</div>
<pre class="max-w-full overflow-x-auto p-5 text-sm leading-7"><code>${command}</code></pre>
</div>
`;
}

function createMarked(labels: CopyLabels) {
  return new Marked({
    gfm: true,
    renderer: {
      code({ text, lang }: Tokens.Code) {
        return commandCard(text, lang?.split(/\s/)[0] ?? "", labels);
      },
      heading({ depth, tokens }: Tokens.Heading) {
        const level = Math.min(6, Math.max(3, depth + 1));
        return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`;
      },
      html({ text }: Tokens.HTML | Tokens.Tag) {
        return escapeHtml(text);
      },
      link({ href, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const target = safeHref(href);
        return target ? `<a href="${escapeHtml(target)}" rel="noopener noreferrer">${text}</a>` : text;
      },
      image({ text }: Tokens.Image) {
        return escapeHtml(text);
      },
    },
  });
}

export function renderNotes(markdown: string, labels: CopyLabels): string {
  return createMarked(labels).parse(markdown, { async: false });
}
