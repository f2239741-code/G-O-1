import { FLAMEWORK_STRUCTURE, TOTAL_DEFINED_NODES, FlameworkSection } from '../../data/flameworkData';

/**
 * Computes real SHA-256 hex string using browser SubtleCrypto.
 * Works seamlessly in all modern air-gapped browsers.
 */
export async function computeSHA256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export interface FileChecksumRecord {
  path: string;
  sha256: string;
  bytes: number;
}

export interface ArchiveManifest {
  archive: string;
  version: string;
  generated: string;
  consecration: string;
  license: string;
  definedNodesCount: number;
  activeNodesCount: number;
  totalFilesCount: number;
  hashAlgorithm: string;
  masterArchiveHash: string;
  files: Record<string, string>;
}

/**
 * Builds the complete cryptographically verifiable manifest and sha256 checksum file.
 */
export async function generateArchiveManifest(): Promise<{
  manifestJson: ArchiveManifest;
  manifestSha256Text: string;
  versionText: string;
  verifyMdText: string;
  fileRecords: FileChecksumRecord[];
}> {
  const fileRecords: FileChecksumRecord[] = [];
  const filesHashMap: Record<string, string> = {};
  let sha256Lines: string[] = [];

  for (const section of FLAMEWORK_STRUCTURE) {
    for (const file of section.files) {
      let fileBody = file.content;
      if (file.actionChecklist && file.actionChecklist.length > 0) {
        fileBody += `\n\n## Action Directives Checklist:\n` + file.actionChecklist.map(a => `- [ ] ${a}`).join('\n');
      }

      const relativePath = `${section.folderName}/${file.name}`;
      const hash = await computeSHA256(fileBody);
      const bytes = new TextEncoder().encode(fileBody).length;

      fileRecords.push({ path: relativePath, sha256: hash, bytes });
      filesHashMap[relativePath] = hash;
      sha256Lines.push(`${hash}  ${relativePath}`);
    }
  }

  // Sort sha256 lines alphabetically for standard unix checksum parity
  sha256Lines.sort((a, b) => a.localeCompare(b));
  const manifestSha256Text = sha256Lines.join('\n') + '\n';

  // Master archive checksum over the concatenated file hashes
  const masterArchiveHash = await computeSHA256(manifestSha256Text);

  const manifestJson: ArchiveManifest = {
    archive: 'FLAMEWORK',
    version: '1.0.0-SOVEREIGN',
    generated: new Date().toISOString(),
    consecration: '93 / 93 / 93',
    license: 'CC0-1.0 / Public Domain / Unlicense',
    definedNodesCount: TOTAL_DEFINED_NODES,
    activeNodesCount: FLAMEWORK_STRUCTURE.length,
    totalFilesCount: fileRecords.length,
    hashAlgorithm: 'SHA-256',
    masterArchiveHash,
    files: filesHashMap,
  };

  const versionText = `FLAMEWORK_VERSION=1.0.0-SOVEREIGN
GENERATED_AT=${manifestJson.generated}
TOTAL_FILES=${fileRecords.length}
ACTIVE_NODES=${FLAMEWORK_STRUCTURE.length}
DEFINED_NODES=${TOTAL_DEFINED_NODES}
MASTER_SHA256=${masterArchiveHash}
LICENSE=CC0-1.0
CONSECRATION=93/93/93
`;

  const verifyMdText = `# VERIFY.md — Cryptographic Integrity Verification

> "Has this file changed since it was forged?"

This archive contains cryptographic SHA-256 checksums in \`MANIFEST.sha256\` and \`MANIFEST.json\`.
You can independently verify every file without internet, cloud accounts, or specialized software.

## Verification Commands:

### Linux / Unix / macOS:
\`\`\`bash
cd FLAMEWORK/
sha256sum -c MANIFEST.sha256
\`\`\`
*(All files should report \`OK\`)*

### Windows (PowerShell):
\`\`\`powershell
Get-FileHash -Algorithm SHA256 (Get-ChildItem -Recurse -File *.md)
\`\`\`

### Master Archive Checksum:
\`\`\`
MASTER SHA-256: ${masterArchiveHash}
\`\`\`

If any file reports \`FAILED\`, it has been modified, corrupted, or censored.
`;

  return {
    manifestJson,
    manifestSha256Text,
    versionText,
    verifyMdText,
    fileRecords,
  };
}

/**
 * Generates OPEN_ME.html: A 100% standalone, self-contained single-file HTML application.
 * Contains the entire Codex, responsive navigation, instant live search, dark/light toggle,
 * and print styling with ZERO external dependencies (no internet, no npm, no React needed).
 */
export function generateStandaloneOfflineHtml(): string {
  const escapedData = JSON.stringify(FLAMEWORK_STRUCTURE);
  const totalFiles = FLAMEWORK_STRUCTURE.reduce((acc, s) => acc + s.files.length, 0);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FLAMEWORK // Autonomous Resilience Codex (Offline Reader)</title>
  <style>
    :root {
      --bg: #0a0a0a;
      --card-bg: #121212;
      --text: #e4e4e7;
      --text-muted: #a1a1aa;
      --border: #27272a;
      --accent: #f97316;
      --accent-dim: rgba(249, 115, 22, 0.15);
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --font-sans: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    body.light {
      --bg: #fafafa;
      --card-bg: #ffffff;
      --text: #18181b;
      --text-muted: #71717a;
      --border: #e4e4e7;
      --accent: #ea580c;
      --accent-dim: rgba(234, 88, 12, 0.1);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
    }
    header {
      background: var(--card-bg);
      border-bottom: 1px solid var(--border);
      padding: 12px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    .brand h1 { font-family: var(--font-mono); font-size: 15px; letter-spacing: 0.05em; }
    .brand p { font-size: 11px; color: var(--text-muted); font-family: var(--font-mono); }
    .controls { display: flex; gap: 8px; align-items: center; }
    button {
      background: var(--card-bg);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-family: var(--font-mono);
      font-size: 12px;
    }
    button:hover { border-color: var(--accent); }
    .main-container {
      display: flex;
      flex: 1;
      overflow: hidden;
    }
    aside {
      width: 320px;
      background: var(--card-bg);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
    }
    .search-box {
      padding: 12px;
      border-bottom: 1px solid var(--border);
    }
    .search-box input {
      width: 100%;
      padding: 8px 12px;
      border-radius: 6px;
      background: var(--bg);
      border: 1px solid var(--border);
      color: var(--text);
      font-family: var(--font-mono);
      font-size: 12px;
    }
    .tree-view {
      flex: 1;
      overflow-y: auto;
      padding: 8px;
      font-family: var(--font-mono);
      font-size: 12px;
    }
    .folder-group { margin-bottom: 6px; }
    .folder-title {
      font-weight: bold;
      padding: 6px 8px;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 4px;
      display: flex;
      justify-content: space-between;
    }
    .folder-title:hover { color: var(--text); background: var(--accent-dim); }
    .file-item {
      padding: 5px 12px;
      margin-left: 8px;
      cursor: pointer;
      border-radius: 4px;
      color: var(--text);
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .file-item:hover, .file-item.active {
      background: var(--accent-dim);
      color: var(--accent);
      font-weight: bold;
    }
    main {
      flex: 1;
      overflow-y: auto;
      padding: 30px 40px;
    }
    .doc-card {
      max-width: 860px;
      margin: 0 auto;
    }
    .doc-meta {
      border-bottom: 1px solid var(--border);
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    .doc-meta .path { font-family: var(--font-mono); font-size: 11px; color: var(--accent); }
    .doc-meta h2 { font-size: 24px; margin-top: 4px; }
    .doc-meta p { font-size: 13px; color: var(--text-muted); margin-top: 4px; }
    pre {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 20px;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
    }
    @media print {
      body { background: #ffffff !important; color: #000000 !important; overflow: visible !important; height: auto !important; }
      header, aside, .controls, button, .search-box { display: none !important; }
      main { padding: 0 !important; overflow: visible !important; }
      .doc-card { max-width: 100% !important; margin: 0 !important; }
      pre { border: none !important; background: transparent !important; padding: 0 !important; font-size: 11pt !important; color: #000000 !important; }
      .print-header { display: block !important; border-bottom: 2pt solid #000000; padding-bottom: 10pt; margin-bottom: 15pt; }
      .print-footer { display: block !important; border-top: 1pt solid #000000; margin-top: 30pt; padding-top: 10pt; font-family: monospace; font-size: 9pt; }
    }
    .print-header, .print-footer { display: none; }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <h1>/FLAMEWORK // OFFLINE STANDALONE READER</h1>
      <p>100% Air-Gapped Single-File Application • ${totalFiles} Files • 93/93/93</p>
    </div>
    <div class="controls">
      <button onclick="toggleTheme()">THEME</button>
      <button onclick="window.print()">PRINT</button>
    </div>
  </header>

  <div class="main-container">
    <aside>
      <div class="search-box">
        <input type="text" id="searchInput" placeholder="Search archive..." oninput="handleSearch()">
      </div>
      <div class="tree-view" id="treeContainer"></div>
    </aside>

    <main>
      <div class="doc-card">
        <div class="print-header">
          <h1 style="font-family: monospace; font-size: 18pt;">FLAMEWORK // AUTONOMOUS RESILIENCE ARCHIVE</h1>
          <p style="font-family: monospace; font-size: 10pt;">Offline Master Record • Consecration 93/93/93 • Public Domain CC0</p>
        </div>

        <div class="doc-meta" id="docMeta"></div>
        <pre id="docBody">Select a file from the repository on the left to begin reading.</pre>

        <div class="print-footer">
          <p><strong>IF THIS IS YOUR ONLY COPY:</strong></p>
          <p>1. Preserve it. 2. Duplicate it. 3. Teach from it. 4. Amend errors visibly. 5. Never require permission to replicate it.</p>
        </div>
      </div>
    </main>
  </div>

  <script>
    const SECTIONS = ${escapedData};
    let currentFileId = SECTIONS[0].files[0].id;

    function renderTree(filter = '') {
      const container = document.getElementById('treeContainer');
      container.innerHTML = '';
      const q = filter.toLowerCase();

      SECTIONS.forEach(sec => {
        const matches = sec.files.filter(f =>
          f.name.toLowerCase().includes(q) ||
          f.title.toLowerCase().includes(q) ||
          f.content.toLowerCase().includes(q)
        );

        if (matches.length === 0 && !sec.folderName.toLowerCase().includes(q)) return;

        const group = document.createElement('div');
        group.className = 'folder-group';

        const title = document.createElement('div');
        title.className = 'folder-title';
        title.innerHTML = '<span>📁 ' + sec.folderName + '</span><span>' + (matches.length || sec.files.length) + '</span>';
        group.appendChild(title);

        const list = matches.length > 0 ? matches : sec.files;
        list.forEach(file => {
          const item = document.createElement('div');
          item.className = 'file-item' + (file.id === currentFileId ? ' active' : '');
          item.innerText = '📄 ' + file.name;
          item.onclick = () => selectFile(file);
          group.appendChild(item);
        });

        container.appendChild(group);
      });
    }

    function selectFile(file) {
      currentFileId = file.id;
      document.getElementById('docMeta').innerHTML =
        '<div class="path">' + file.path + '</div>' +
        '<h2>' + file.title + '</h2>' +
        '<p>' + file.summary + '</p>';
      document.getElementById('docBody').innerText = file.content;
      renderTree(document.getElementById('searchInput').value);
    }

    function handleSearch() {
      const q = document.getElementById('searchInput').value;
      renderTree(q);
    }

    function toggleTheme() {
      document.body.classList.toggle('light');
    }

    // Initialize
    renderTree();
    selectFile(SECTIONS[0].files[0]);
  </script>
</body>
</html>`;
}
