import { Marked, type Tokens } from "marked";

export interface CopyLabels {
  copy: string;
  copied: string;
}

const repositoryBase = "https://github.com/laneforge-dev/laneforge/blob/main/";
const allowedProtocols = new Set(["http:", "https:", "mailto:"]);
const copyIcon =
  '<svg aria-hidden="true" viewBox="0 0 24 24" class="size-3 fill-none stroke-current" stroke-width="2"><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>';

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
  return `<div class="command-card max-w-full overflow-hidden rounded-lg bg-raised/60">
<div class="flex min-h-10 items-center justify-between gap-3 py-1 pr-1.5 pl-3.5">
<span class="font-mono text-[11px] text-muted-foreground">${escapeHtml(lang)}</span>
<button type="button" class="inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-raised hover:text-text focus-ring" data-copy-command="${command}" data-copy-label="${copy}" data-copied-label="${escapeHtml(labels.copied)}" aria-label="${copy}">${copyIcon}<span data-copy-text>${copy}</span></button>
</div>
<pre class="max-w-full overflow-x-auto px-3.5 pt-0.5 pb-3.5 font-mono text-[13px] leading-6 text-text"><code>${command}</code></pre>
</div>
`;
}

function createMarked(labels: CopyLabels, topLevel: number) {
  return new Marked({
    gfm: true,
    renderer: {
      code({ text, lang }: Tokens.Code) {
        return commandCard(text, lang?.split(/\s/)[0] ?? "", labels);
      },
      heading({ depth, tokens }: Tokens.Heading) {
        const level = Math.min(6, Math.max(topLevel, depth + topLevel - 2));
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

export function renderNotes(markdown: string, labels: CopyLabels, topLevel = 3): string {
  return createMarked(labels, topLevel).parse(markdown, { async: false });
}
