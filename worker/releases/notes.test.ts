import { describe, expect, it } from "vitest";
import { renderNotes } from "./notes";

const labels = { copy: "Kopieren", copied: "Kopiert" };

describe("renderNotes", () => {
  it("renders Markdown to HTML", () => {
    const html = renderNotes("## Added\n\n- Windows installer\n- `laneforge` CLI", labels);
    expect(html).toContain("<h3>Added</h3>");
    expect(html).toContain("<li>Windows installer</li>");
    expect(html).toContain("<code>laneforge</code>");
  });

  it("nests note headings below the release heading", () => {
    const html = renderNotes("# Big\n\n### Small\n\n###### Tiny", labels);
    expect(html).toContain("<h3>Big</h3>");
    expect(html).toContain("<h4>Small</h4>");
    expect(html).toContain("<h6>Tiny</h6>");
  });

  it("escapes raw HTML", () => {
    const html = renderNotes('Hi <script>alert(1)</script> <img src=x onerror="alert(1)">', labels);
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;script&gt;");
  });

  it("drops unsafe link targets and keeps their text", () => {
    const html = renderNotes("[click](javascript:alert(1)) ![x](data:image/png;base64,AA)", labels);
    expect(html).not.toContain("javascript:");
    expect(html).not.toContain("data:");
    expect(html).toContain("click");
  });

  it("renders code blocks as command cards with a copy button", () => {
    const html = renderNotes('```bash\ngit clone "https://x" && cd <dir>\n./install.sh\n```', labels);
    expect(html).toMatch(/<span[^>]*>bash<\/span>/);
    expect(html).toContain(
      'data-copy-command="git clone &quot;https://x&quot; &amp;&amp; cd &lt;dir&gt;\n./install.sh"',
    );
    expect(html).toContain('data-copy-label="Kopieren"');
    expect(html).toContain('data-copied-label="Kopiert"');
    expect(html).toContain('aria-label="Kopieren"');
    expect(html).toMatch(/<pre[^>]*><code>git clone &quot;https:\/\/x&quot; &amp;&amp; cd &lt;dir&gt;\n\.\/install\.sh<\/code><\/pre>/);
  });

  it("points links at their GitHub targets", () => {
    const html = renderNotes("[PR](https://github.com/laneforge-dev/laneforge/pull/3) [docs](docs/install.md)", labels);
    expect(html).toContain(
      '<a href="https://github.com/laneforge-dev/laneforge/pull/3" rel="noopener noreferrer">PR</a>',
    );
    expect(html).toContain(
      '<a href="https://github.com/laneforge-dev/laneforge/blob/main/docs/install.md" rel="noopener noreferrer">docs</a>',
    );
  });
});
