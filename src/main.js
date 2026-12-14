import { createTwoFilesPatch } from "diff";
import * as Diff2Html from "diff2html";
import "diff2html/bundles/css/diff2html.min.css";
import "./styles.css";
import { TEXT_SAMPLES, SAMPLE_GIT_PATCH } from "./samples.js";

const STORAGE_KEY = "diff-studio-state-v1";

function loadInitialState() {
  const defaults = {
    mode: "text", // "text" | "patch"
    outputFormat: "side-by-side", // "side-by-side" | "line-by-line"
    diffStyle: "word", // "word" | "char"
    theme: "dark", // "dark" | "light"
    contextLines: 3,
    ignoreWhitespace: false,
    inputsCollapsed: false,
    leftName: TEXT_SAMPLES.typescript.leftName,
    rightName: TEXT_SAMPLES.typescript.rightName,
    leftText: TEXT_SAMPLES.typescript.left,
    rightText: TEXT_SAMPLES.typescript.right,
    rawPatch: SAMPLE_GIT_PATCH,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

const state = loadInitialState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function getUnifiedPatch() {
  if (state.mode === "patch") {
    return state.rawPatch;
  }
  return createTwoFilesPatch(
    state.leftName || "a/original.txt",
    state.rightName || "b/modified.txt",
    state.leftText,
    state.rightText,
    "Original",
    "Modified",
    {
      context: state.contextLines,
      ignoreWhitespace: state.ignoreWhitespace,
    },
  );
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("visible"), 2000);
}

function wireDropZone(cardEl, onTextLoaded) {
  cardEl.addEventListener("dragover", (e) => {
    e.preventDefault();
    cardEl.classList.add("dragover");
  });
  cardEl.addEventListener("dragleave", () => cardEl.classList.remove("dragover"));
  cardEl.addEventListener("drop", async (e) => {
    e.preventDefault();
    cardEl.classList.remove("dragover");
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    const text = await file.text();
    onTextLoaded(text, file.name);
  });
}

function renderDiff() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const diffContainer = document.getElementById("diff-output");
  const statsContainer = document.getElementById("stats-badges");
  if (!diffContainer || !statsContainer) return;

  const patch = getUnifiedPatch();
  const parsed = Diff2Html.parse(patch);

  let additions = 0;
  let deletions = 0;
  for (const file of parsed) {
    additions += file.addedLines || 0;
    deletions += file.deletedLines || 0;
  }

  statsContainer.innerHTML = "";
  const filesSpan = document.createElement("span");
  filesSpan.className = "badge-meta";
  filesSpan.textContent = `${parsed.length} file${parsed.length === 1 ? "" : "s"}`;

  const addSpan = document.createElement("span");
  addSpan.className = "badge-add";
  addSpan.textContent = `+${additions}`;

  const delSpan = document.createElement("span");
  delSpan.className = "badge-del";
  delSpan.textContent = `-${deletions}`;

  statsContainer.append(filesSpan, addSpan, delSpan);

  const hasChanges = parsed.some((f) => (f.blocks && f.blocks.length > 0) || f.isNew || f.isDeleted || f.isRename);
  if (!patch.trim() || !hasChanges) {
    diffContainer.innerHTML =
      '<div class="empty-state">No differences detected — inputs are identical.</div>';
    return;
  }

  const colorScheme = state.theme === "dark" ? "dark" : "light";
  const html = Diff2Html.html(parsed, {
    drawFileList: state.mode === "patch" || parsed.length > 1,
    matching: "lines",
    outputFormat: state.outputFormat,
    diffStyle: state.diffStyle,
    colorScheme,
  });
  diffContainer.innerHTML = html;
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderApp() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const root = document.getElementById("app");
  root.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <img src="./icon.svg" alt="Diff Studio" />
          <div>
            <div class="brand-title">Diff Studio</div>
            <div class="brand-sub">Offline Side-by-Side &amp; Unified Diff Viewer</div>
          </div>
        </div>

        <div class="toolbar-group">
          <div class="segmented" role="tablist" aria-label="Input mode">
            <button id="mode-text" class="${state.mode === "text" ? "active" : ""}" type="button">Text vs Text</button>
            <button id="mode-patch" class="${state.mode === "patch" ? "active" : ""}" type="button">Raw Patch / Git Diff</button>
          </div>

          <div class="segmented" role="group" aria-label="Layout">
            <button id="fmt-sbs" class="${state.outputFormat === "side-by-side" ? "active" : ""}" type="button">Side-by-Side</button>
            <button id="fmt-uni" class="${state.outputFormat === "line-by-line" ? "active" : ""}" type="button">Unified</button>
          </div>

          <div class="segmented" role="group" aria-label="Granularity">
            <button id="style-word" class="${state.diffStyle === "word" ? "active" : ""}" type="button">Word</button>
            <button id="style-char" class="${state.diffStyle === "char" ? "active" : ""}" type="button">Char</button>
          </div>

          <select id="sample-select" class="ctrl" aria-label="Load sample">
            <option value="">Load sample…</option>
            <option value="typescript">TypeScript API Refactor</option>
            <option value="json">JSON Config Diff</option>
            <option value="yaml">Deployment Manifest</option>
            <option value="gitpatch">Multi-file Git Patch</option>
          </select>

          <button id="btn-theme" class="btn" type="button">${state.theme === "dark" ? "Light theme" : "Dark theme"}</button>
        </div>
      </header>

      <main class="workspace">
        <div class="stats-bar">
          <div id="stats-badges" class="stats-badges"></div>
          <div class="toolbar-group">
            ${
              state.mode === "text"
                ? `
              <label class="checkbox-pill">
                <input id="chk-ws" type="checkbox" ${state.ignoreWhitespace ? "checked" : ""} />
                Ignore whitespace
              </label>
              <select id="sel-ctx" class="ctrl" aria-label="Context lines">
                <option value="1" ${state.contextLines === 1 ? "selected" : ""}>1 context line</option>
                <option value="3" ${state.contextLines === 3 ? "selected" : ""}>3 context lines</option>
                <option value="6" ${state.contextLines === 6 ? "selected" : ""}>6 context lines</option>
                <option value="99999" ${state.contextLines >= 99999 ? "selected" : ""}>Full file context</option>
              </select>
              <button id="btn-swap" class="btn" type="button">Swap</button>
            `
                : ""
            }
            <button id="btn-toggle-inputs" class="btn" type="button">${state.inputsCollapsed ? "Show Editors" : "Hide Editors"}</button>
            <button id="btn-copy-patch" class="btn" type="button">Copy .patch</button>
            <button id="btn-dl-patch" class="btn primary" type="button">Download .patch</button>
          </div>
        </div>

        ${
          state.inputsCollapsed
            ? ""
            : state.mode === "text"
              ? `
          <section class="inputs-panel">
            <div class="editor-card" id="card-left">
              <div class="editor-head">
                <span class="editor-label">Original</span>
                <input id="left-name" class="filename-input" type="text" />
                <label class="btn" style="padding:3px 8px;font-size:11.5px;">Open<input id="file-left" type="file" hidden /></label>
              </div>
              <textarea id="left-text" class="code-input" spellcheck="false" placeholder="Paste or drop original text here..."></textarea>
            </div>
            <div class="editor-card" id="card-right">
              <div class="editor-head">
                <span class="editor-label">Modified</span>
                <input id="right-name" class="filename-input" type="text" />
                <label class="btn" style="padding:3px 8px;font-size:11.5px;">Open<input id="file-right" type="file" hidden /></label>
              </div>
              <textarea id="right-text" class="code-input" spellcheck="false" placeholder="Paste or drop modified text here..."></textarea>
            </div>
          </section>
        `
              : `
          <section class="inputs-panel single">
            <div class="editor-card" id="card-patch">
              <div class="editor-head">
                <span class="editor-label">Unified / Git Diff Patch</span>
                <label class="btn" style="padding:3px 8px;font-size:11.5px;">Open .patch / .diff<input id="file-patch" type="file" hidden /></label>
              </div>
              <textarea id="raw-patch" class="code-input" spellcheck="false" placeholder="Paste git diff or unified .patch output here..."></textarea>
            </div>
          </section>
        `
        }

        <section class="diff-output-shell">
          <div id="diff-output"></div>
        </section>
      </main>
      <div id="toast" class="toast" role="status" aria-live="polite"></div>
    </div>
  `;

  // Populate text inputs safely via .value (never HTML-escaped)
  if (!state.inputsCollapsed) {
    if (state.mode === "text") {
      const leftName = document.getElementById("left-name");
      const rightName = document.getElementById("right-name");
      const leftText = document.getElementById("left-text");
      const rightText = document.getElementById("right-text");
      leftName.value = state.leftName;
      rightName.value = state.rightName;
      leftText.value = state.leftText;
      rightText.value = state.rightText;

      leftName.addEventListener("input", (e) => {
        state.leftName = e.target.value;
        saveState();
        renderDiff();
      });
      rightName.addEventListener("input", (e) => {
        state.rightName = e.target.value;
        saveState();
        renderDiff();
      });
      leftText.addEventListener("input", (e) => {
        state.leftText = e.target.value;
        saveState();
        renderDiff();
      });
      rightText.addEventListener("input", (e) => {
        state.rightText = e.target.value;
        saveState();
        renderDiff();
      });

      document.getElementById("file-left").addEventListener("change", async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        state.leftName = f.name;
        state.leftText = await f.text();
        saveState();
        renderApp();
      });
      document.getElementById("file-right").addEventListener("change", async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        state.rightName = f.name;
        state.rightText = await f.text();
        saveState();
        renderApp();
      });

      wireDropZone(document.getElementById("card-left"), (txt, name) => {
        state.leftName = name;
        state.leftText = txt;
        saveState();
        renderApp();
      });
      wireDropZone(document.getElementById("card-right"), (txt, name) => {
        state.rightName = name;
        state.rightText = txt;
        saveState();
        renderApp();
      });
    } else {
      const rawPatch = document.getElementById("raw-patch");
      rawPatch.value = state.rawPatch;
      rawPatch.addEventListener("input", (e) => {
        state.rawPatch = e.target.value;
        saveState();
        renderDiff();
      });
      document.getElementById("file-patch").addEventListener("change", async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        state.rawPatch = await f.text();
        saveState();
        renderApp();
      });
      wireDropZone(document.getElementById("card-patch"), (txt) => {
        state.rawPatch = txt;
        saveState();
        renderApp();
      });
    }
  }

  document.getElementById("mode-text").addEventListener("click", () => {
    state.mode = "text";
    saveState();
    renderApp();
  });
  document.getElementById("mode-patch").addEventListener("click", () => {
    state.mode = "patch";
    saveState();
    renderApp();
  });
  document.getElementById("fmt-sbs").addEventListener("click", () => {
    state.outputFormat = "side-by-side";
    saveState();
    renderApp();
  });
  document.getElementById("fmt-uni").addEventListener("click", () => {
    state.outputFormat = "line-by-line";
    saveState();
    renderApp();
  });
  document.getElementById("style-word").addEventListener("click", () => {
    state.diffStyle = "word";
    saveState();
    renderApp();
  });
  document.getElementById("style-char").addEventListener("click", () => {
    state.diffStyle = "char";
    saveState();
    renderApp();
  });
  document.getElementById("btn-theme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    renderApp();
  });
  document.getElementById("btn-toggle-inputs").addEventListener("click", () => {
    state.inputsCollapsed = !state.inputsCollapsed;
    saveState();
    renderApp();
  });

  if (state.mode === "text") {
    document.getElementById("chk-ws").addEventListener("change", (e) => {
      state.ignoreWhitespace = e.target.checked;
      saveState();
      renderDiff();
    });
    document.getElementById("sel-ctx").addEventListener("change", (e) => {
      state.contextLines = Number(e.target.value);
      saveState();
      renderDiff();
    });
    document.getElementById("btn-swap").addEventListener("click", () => {
      [state.leftName, state.rightName] = [state.rightName, state.leftName];
      [state.leftText, state.rightText] = [state.rightText, state.leftText];
      saveState();
      renderApp();
    });
  }

  document.getElementById("sample-select").addEventListener("change", (e) => {
    const val = e.target.value;
    if (!val) return;
    if (val === "gitpatch") {
      state.mode = "patch";
      state.rawPatch = SAMPLE_GIT_PATCH;
    } else if (TEXT_SAMPLES[val]) {
      state.mode = "text";
      state.leftName = TEXT_SAMPLES[val].leftName;
      state.rightName = TEXT_SAMPLES[val].rightName;
      state.leftText = TEXT_SAMPLES[val].left;
      state.rightText = TEXT_SAMPLES[val].right;
    }
    saveState();
    renderApp();
  });

  document.getElementById("btn-copy-patch").addEventListener("click", async () => {
    const patch = getUnifiedPatch();
    try {
      await navigator.clipboard.writeText(patch);
      showToast("Unified patch copied to clipboard");
    } catch {
      showToast("Clipboard unavailable — use Download .patch");
    }
  });

  document.getElementById("btn-dl-patch").addEventListener("click", () => {
    downloadFile("changes.patch", getUnifiedPatch(), "text/x-diff;charset=utf-8");
    showToast("Downloaded changes.patch");
  });

  renderDiff();
}

renderApp();
