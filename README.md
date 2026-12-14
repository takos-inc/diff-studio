# Diff Studio (Takosumi Edge Static Edition)

A rich, self-contained browser side-by-side and unified diff viewer powered by [rtfpessoa/diff2html](https://github.com/rtfpessoa/diff2html) and [kpdecker/jsdiff](https://github.com/kpdecker/jsdiff). Compare any two text files live or inspect multi-file `git diff` / `.patch` files completely offline in the browser.

## Features

- **Text vs Text live diffing** powered by `jsdiff` (`createTwoFilesPatch`) with swap, ignore-whitespace, and configurable context lines
- **Raw Patch / Git Diff inspection** with multi-file summary navigation and drag-and-drop file loading
- **Side-by-Side & Unified layouts**, word/character inline highlighting, and Dark/Light themes
- **One-click export** to clipboard or `.patch` download, with automatic `localStorage` persistence
- **Zero external runtime dependencies** — all CSS and JavaScript bundled locally

## Build & Deployment

This repository packages a zero-script static-only `StaticAssetBundle/1.0.0` OpenTofu module at `deploy/takoform-edge-v1/` for Takosumi / Takoserver Edge.

```bash
npm install
npm run build
```

## Upstream Attribution & Licenses

- **Upstream renderer**: [rtfpessoa/diff2html](https://github.com/rtfpessoa/diff2html) (`v3.8.16`) — Copyright 2014-2016 Rodrigo Fernandes — Verified SPDX: `MIT`
- **Upstream diff engine**: [kpdecker/jsdiff](https://github.com/kpdecker/jsdiff) (`v9.0.0`) — Copyright (c) 2009-2015 Kevin Decker — Verified SPDX: `BSD-3-Clause`
- See [LICENSE](LICENSE) for full upstream license notices.
