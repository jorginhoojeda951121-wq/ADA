# ADA-minded HTML/CSS/JS Menu Template

This folder contains a clean, accessible restaurant menu template built with plain HTML, CSS, and JavaScript.

## What’s included

- Semantic headings (`H1` page title, `H2` sections, `H3` items)
- Skip link + visible focus states
- Keyboard-only navigation supported (Tab/Enter)
- Responsive layout and readable typography at high zoom
- High-contrast theme toggle (no overlay widgets)
- Online images with proper `alt`

## Run locally

Just open `index.html` in a browser.

## Notes for an ADA/WCAG menu conversion job

For a real client site where the menu is images:

- **Manual transcription**: re-type every item into HTML (no PDF-only, no overlays)
- **Structure**: `H2` for categories, `H3` for individual items
- **Testing**: Lighthouse + axe DevTools + WAVE + keyboard walkthrough + screen reader spot checks (NVDA/VoiceOver)

