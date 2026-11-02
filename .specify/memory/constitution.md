<!--
Sync Impact Report
- Version change: uninitialized scaffold -> 1.0.0 (initial project constitution)
- Modified principles: scaffold placeholders -> I. Vanilla-First Client Architecture;
  II. In-Memory-Only State; III. Evergreen Browser Compatibility;
  IV. Accessible, Responsive Interfaces; V. Minimalist Visual Clarity
- Added sections: Technology and Runtime Constraints; Development and Compliance
- Removed sections: none
- Follow-up TODOs: confirm the original ratification date
-->
# Budget and Expense Viewer Constitution

## Core Principles

### I. Vanilla-First Client Architecture
The application MUST use semantic HTML5, CSS3, and standard vanilla JavaScript.
It MUST NOT use application frameworks, external build tools, bundlers, or
transpilers. Chart.js, loaded from a single CDN, is the only permitted external
runtime library and MUST be used for the pie chart.

### II. In-Memory-Only State
All application data and state MUST remain in browser memory for the lifetime of
the page. The application MUST NOT persist state to local storage, session
storage, cookies, IndexedDB, a server, or another durable store. Clearing data
after a page refresh is expected behavior.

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

Changes MUST preserve the in-memory-only behavior and the permitted technology
stack. Before release, the application MUST be checked in Chrome, Safari,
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

Versioning follows semantic versioning: MAJOR for incompatible changes to
governance, MINOR for added principles or materially expanded requirements,
and PATCH for clarifications or non-semantic refinements. The constitution
version and last-amended date MUST be updated with every amendment.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown | **Last Amended**: 2026-10-11
