# v0.9.1 · Editing, saving and drawing review

This update brings the intermediate geometry fixes and offline review tools to users upgrading from v0.8.2.

- **Edit in place.** Adding a solid brings its parameters into view. Enter, Tab and Ctrl+S show the committed value. Saving a cylinder radius of 99 immediately displays and stores the limit of 60.
- **Protect unfinished sketches.** Ctrl+S keeps the draft open and asks you to update the solid first. Recompute after cancellation before exporting a drawing.
- **Find common actions.** New, import, save and local records share one menu. Drawing checks separate passes, warnings, conflicts, unverified items and inapplicable checks. Narrow layouts, browser zoom and bilingual controls have been refined.
- **Review candidates locally.** Overlay projections on the source, inspect remaining material and compare alternative sections where supported. Correct pasted JSON and retry before applying.
- **Keep existing models.** Includes earlier fixes for rotated geometry clipping, mesh seams and local bore dimensions. Model formats, coordinates and Agent API v1 remain compatible. Changes since v0.9.0 focus on interaction and feedback.

Export model JSON before upgrading. [Getting started](README.md) · [Validation and limitations](docs/stability.md)
