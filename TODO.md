# TODO

Linear-style backlog for the AegisGuard open-source release. Status values: `Backlog`, `Todo`, `In Progress`, `Done`.

---

## 👥 Assigned Agent Teams & Owners
- **`Branding`**: Sanitation, naming integrity, asset alignment.
- **`Docs`**: Documentation strategist, issue templates, release launch.
- **`Dev`**: Core full-stack and platform development, CI/CD, scripting.
- **`Security`**: Security features, API proxy, intelligence layer auditing.
- **`UX`**: Interface design, transitions, charting, and accessibility (a11y).
- **`Quality`**: Testing, lint enforcement, build stability.

---

## 📋 Backlog & Progress Tracking

### Release Foundation

| ID | Status | Priority | Owner | Task |
| :--- | :--- | :--- | :--- | :--- |
| AEGIS-001 | Done | P0 | Branding | Remove old platform-specific configuration metadata (`metadata.json`). |
| AEGIS-002 | Done | P0 | Branding | Sanitize HMR and watcher limits inside `vite.config.ts`. |
| AEGIS-003 | Done | P0 | Security | Refactor `server.ts` to use general local environment key errors and a custom User-Agent. |
| AEGIS-004 | Done | P0 | Docs | Rebuild `.env.example` with clear instructions on obtaining a Gemini API key. |
| AEGIS-005 | Done | P0 | Dev | Standardize `package.json` configurations (name, description, repo links) and refresh Bun lockfile. |
| AEGIS-006 | Done | P0 | Docs | Add core community files: `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, and issue/PR templates. |
| AEGIS-007 | Todo | P1 | Dev | Add GitHub Actions workflow (`.github/workflows/ci.yml`) to run install, lint, and build checks. |

### Product Scope & Intelligence

| ID | Status | Priority | Owner | Task |
| :--- | :--- | :--- | :--- | :--- |
| AEGIS-008 | Todo | P1 | Security | Support local Ollama/Llama target model selections in the scanner dropdown for offline auditing. |
| AEGIS-010 | Todo | P2 | Dev | Implement standard PDF/JSON report exports for completed system instruction security audits. |

### UX & Accessibility

| ID | Status | Priority | Owner | Task |
| :--- | :--- | :--- | :--- | :--- |
| AEGIS-009 | Todo | P2 | UX | Integrate an interactive onboarding tour for first-time security engineers. |
| AEGIS-011 | Backlog | P3 | UX | Perform color contrast and focus outline compliance check for WAI-ARIA standards. |

### Quality & Performance

| ID | Status | Priority | Owner | Task |
| :--- | :--- | :--- | :--- | :--- |
| AEGIS-012 | Todo | P2 | Quality | Set up `vitest` unit and integration tests targeting server.ts endpoints (`/api/scan`). |
| AEGIS-013 | Backlog | P2 | Dev | Add client bundling bundle-analyzer to optimize first contentful paint (FCP). |
