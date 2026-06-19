# Research: Decisions for TodoApp Frontend

Decision: Use `localStorage` for persistence
- Rationale: No server requirement; simple synchronous API; works offline and is supported in all target browsers.
- Alternatives: IndexedDB (more powerful) — rejected due to complexity for v1; server-side storage — out of scope.

Decision: Vanilla JavaScript (ES2020) + HTML5/CSS3
- Rationale: Lowest friction, smallest bundle, easiest to review and maintain for a small app.
- Alternatives: Frameworks (React/Preact/Vue) — provide developer ergonomics but increase complexity and bundle size; reconsider if feature set grows.

Decision: No build step for v1
- Rationale: Simplicity and easy to run locally; `index.html` served as static file. Add build tooling only when needed.
