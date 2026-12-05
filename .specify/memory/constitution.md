<!--
Sync Impact Report
- Version change: 1.0.0 -> 2.0.0
- Modified principles: II. In-Memory-Only State -> II. Browser-Local Transaction Storage
- Added sections: none
- Removed sections: none
- Rationale: Explicit maintainer request to retain transaction data across
  page reloads using browser local storage, without adding server sync.
- Follow-up TODOs: none
-->
# Budget and Expense Viewer Constitution

## Core Principles

### I. Vanilla-First Client Architecture
The application MUST use semantic HTML5, CSS3, and standard vanilla JavaScript.
It MUST NOT use application frameworks, external build tools, bundlers, or
transpilers. Chart.js, loaded from a single CDN, is the only permitted external
runtime library and MUST be used for the pie chart.

### II. Browser-Local Transaction Storage
Transaction records MUST persist in browser local storage across page refreshes
and browser restarts. Stored records MUST remain local to the current browser
and device; the application MUST NOT send them to a server or synchronize them
across devices. Transient interface state MUST remain in memory. The interface
MUST clearly communicate that locally stored transactions are not backed up or
synced, and MUST report storage load or save failures instead of silently
discarding or overwriting saved data.

### III. Evergreen Browser Compatibility
The application MUST run natively in modern evergreen versions of Chrome,
Safari, Firefox, and Edge. Implementations MUST use interoperable web platform
standards and MUST NOT depend on browser-specific behavior.

### IV. Accessible, Responsive Interfaces
Every interface MUST use semantic structure and accessible names for controls,
support keyboard operation with visible focus, and maintain readable
high-contrast text. Layouts MUST use fluid typography and responsive CSS
techniques, including Flexbox or Grid, and MUST remain usable on both mobile and
desktop viewports without horizontal overflow.

### V. Minimalist Visual Clarity
The interface MUST use a clean, minimalist visual design with deliberate
whitespace, high-contrast text, and a clear visual hierarchy. Color MUST convey
meaning consistently and precisely; meaning MUST NOT be communicated by color
alone.

## Technology and Runtime Constraints

The application is a client-side budget and expense viewer. Its runtime MUST
not require a server-side application, a build step, or a dependency beyond the
single approved Chart.js CDN library. The pie chart MUST have an accessible
textual equivalent so that its information is not available only visually.

## Development and Compliance

Changes MUST preserve browser-local transaction storage and the permitted
technology stack. Before release, the application MUST be checked in Chrome, Safari,
Firefox, and Edge, at both mobile and desktop viewport sizes. Reviews MUST
verify semantic and keyboard accessibility, visible focus, responsive layout,
and that chart information has a textual equivalent. Any proposed exception
requires explicit maintainer approval and a documented rationale.

## Governance

This constitution governs all application implementation and review decisions.
Amendments require maintainer approval, an updated version and amendment date,
and a concise rationale for the change. Each implementation change MUST be
reviewed for compliance with the principles and constraints above; exceptions
must follow the documented approval process.

The browser-local storage principle supersedes the former in-memory-only
behavior by explicit maintainer approval. Versioning follows semantic
versioning: MAJOR for incompatible changes to governance, MINOR for added
principles or materially expanded requirements, and PATCH for clarifications
or non-semantic refinements. The constitution version and last-amended date
MUST be updated with every amendment.

**Version**: 2.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown | **Last Amended**: 2026-12-05
