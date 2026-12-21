import { createServer } from "node:http";

const port = Number(process.argv[2] ?? 4323);

const releases = [
  {
    tag_name: "v0.1.0-alpha.1",
    name: "v0.1.0-alpha.1",
    html_url: "https://github.com/laneforge-dev/laneforge/releases/tag/v0.1.0-alpha.1",
    published_at: "2026-11-20T10:00:00Z",
    draft: false,
    prerelease: true,
    body: "First public alpha.",
  },
  {
    tag_name: "v0.1.0-alpha.2",
    name: "v0.1.0-alpha.2",
    html_url: "https://github.com/laneforge-dev/laneforge/releases/tag/v0.1.0-alpha.2",
    published_at: "2026-12-03T09:30:00Z",
    draft: false,
    prerelease: true,
    body: "## Windows\n\nAdds a Windows build. See the [installer docs](docs/install.md).\n\n```powershell\nirm https://laneforge.dev/install.ps1 | iex\nlaneforge\n```",
  },
  {
    tag_name: "v0.1.0-alpha.3",
    name: "v0.1.0-alpha.3",
    html_url: "https://github.com/laneforge-dev/laneforge/releases/tag/untagged-1",
    published_at: null,
    draft: true,
    prerelease: true,
    body: "Draft notes",
  },
];

const documents = {
  "/docs/PRIVACY.md": "# Privacy\n\nLaneforge is a local desktop application.\n\n## Data stored locally\n\nEverything lives under `~/.laneforge`.\n",
  "/docs/CONTRIBUTING.md": "# Contributing\n\nThanks for helping.\n\n## Development setup\n\n```bash\n./install.sh\n```\n",
};

createServer((request, response) => {
  const document = documents[request.url ?? ""];
  if (document) {
    response.writeHead(200, { "Content-Type": "text/plain" }).end(document);
    return;
  }
  if (request.url !== "/releases") {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(releases));
}).listen(port);
