# Three-View Workbench v0.9.1

[Open workbench](app/three-view-workbench.html) · [简体中文](README.zh-CN.md) · [Release notes](RELEASE_NOTES.md) · [Validation](docs/stability.md)

Build a solid step by step and compare its first-angle projections. The front view is at the top left, the plan below it and the left view at the top right. Rotate the solid to trace an edge across views.

![Workbench](docs/app-desktop.png)

## First session

1. Extract the ZIP and open `app/three-view-workbench.html` in a current Edge or Chrome browser. The standalone HTML also works offline. Select English in the toolbar.
2. Pick a block with a through hole from the examples menu or import a JSON file from [45 public models](examples/). Select the hole, change its radius and press Enter.
3. Move a section through the hole axis. Hatching shows cut material. Look for a floor to distinguish blind and through holes.
4. Starting an empty model clears solids but retains annotations and reference images. Check for private content before sharing files.

## Saving and upgrading

Export model JSON from your previous copy and import it here. Local records may depend on your browser and file path. Commit open sketches to the solid before saving with Ctrl+S. Keep JSON for editing. Export PNG or SVG for viewing, DXF for 2D drawings and STL for a sampled mesh.

## AI assistance

Paste candidate JSON offline. Compare the source and projected lines, then inspect material behind holes. Online generation and review send the relevant text and images to your chosen provider. Keep sensitive inputs local. The optional [Agent skill](skill/three-view-workbench/README.md) requires Node.js, Playwright and a browser.

[Curves](docs/curve-construction.md) · [Material checks](docs/material-checks.md) · [Local refinement](docs/local-refinement.md)

For engineering drawing practice. Sampling can miss thin walls or small bores. Verify measurements and topology independently. [PolyForm Noncommercial 1.0.0](LICENSE) · [Notices](THIRD_PARTY_NOTICES.md)
