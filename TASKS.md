# 🛡️ AegisGuard Development Tasks & Milestones

This file tracks the production development tasks for **AegisGuard**, modeled in an enterprise-grade Linear-style backlog. We have segmented responsibilities across specialized agent teams.

---

## 👥 Assigned Agent Teams

| Team | Focus Area | Core Responsibilities |
| :--- | :--- | :--- |
| **`Core-Design`** | UI / Visuals / Design System | Layout, typography, transitions, custom charts/gauges, pixel-perfect alignment. |
| **`Shield-Team`** | Infrastructure / Dev Server | Server setup, Express backend, dev/prod scripts, asset routing, reverse proxy. |
| **`Scan-Engine`**| Analysis & Security Operations | Scan history state, report downloads, agent configurations, guardrail engine. |
| **`Intelligence-Team`** | Gemini AI Security Layer | Gemini 3.5-Flash integration, security vulnerability analyzer prompt, mitigation generator. |

---

## 📅 Roadmap Overview

| Milestone | Status | Target Deliverable |
| :--- | :--- | :--- |
| **Milestone 1: Tactical Setup** | 🟢 Complete | Full-stack server architecture, dependencies, state models, metadata validation. |
| **Milestone 2: High-Density Workspace**| 🟢 Complete | AegisGuard design matrix layout, sidebar navigation, custom SVG gauges. |
| **Milestone 3: Scanning & Rule Engine** | 🟢 Complete | Interactive scanner modal, security vulnerability scan, static analysis profiles. |
| **Milestone 4: Gemini AI Integration** | 🟢 Complete | Live API scanning proxy, Gemini-powered vulnerability evaluation and prompt securing. |
| **Milestone 5: Production Verification**| 🟢 Complete | Compilation checks, lint verification, design alignment audit. |

---

## 📝 Product Backlog (Linear Style)

### Milestone 1: Tactical Setup
- [x] **ZL-101** | *Set up Full-Stack Express and Vite Middleware* `[Shield-Team]`
  - Edit `package.json` scripts to run `tsx server.ts` for dev, compile with esbuild for production build.
  - Create the `server.ts` entry point binding to `0.0.0.0:3000`.
  - Implement dynamic fallback for static building (`dist/`).
- [x] **ZL-102** | *Define Shared Types and Models* `[Scan-Engine]`
  - Create `/src/types.ts` to represent Scans, Agent Guard Profiles, Attack Timeline Events, Models, and Vulnerability Scores.
- [x] **ZL-103** | *Update App Metadata* `[Core-Design]`
  - Set descriptive Name ("AegisGuard") and Description inside `metadata.json`. Include `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`.

### Milestone 2: High-Density Workspace (UI Shell)
- [x] **ZL-201** | *Create Design System Sidebar* `[Core-Design]`
  - Sidebar layout following Section 7 of design guidelines (matte surface, ultra-low noise).
  - Add navigation tabs: "Overview", "New scan", "Agent Guard", "Reports", "Teams", "Settings".
  - Add credit limits progress bar ("96 / 264 Credits") and user profile drawer.
- [x] **ZL-202** | *Implement Global Header and Layout* `[Core-Design]`
  - Unified tactual single-screen workspace.
  - Pixel-perfect navigation bar with layout spacing matching Section 5.
- [x] **ZL-203** | *Craft Metric Tiles & Structural Divider Grid* `[Core-Design]`
  - Total Scans, Avg Health, Leaks Found, Secure Prompts.
  - Divider matrix system with micro junction gaps (Section 6).

### Milestone 3: Interactive Security Scopes
- [x] **ZL-301** | *Build Circular Security Score Gauge* `[Core-Design]`
  - Custom SVG circular score ring showing Average Health.
  - Vertical progress bars for Injection, Extraction, and Jailbreak vulnerabilities.
- [x] **ZL-302** | *Implement Security Threat Timeline* `[Scan-Engine]`
  - Threat timeline mapping Critical/High/Low severity issues (Section 10).
- [x] **ZL-303** | *Build Recent Security Scans Table* `[Scan-Engine]`
  - Rows mapping and filtering scans across Models (Gemini, Claude, GPT), security status, and dates (Section 11).

### Milestone 4: Intelligence Layer (Gemini-Engine)
- [x] **ZL-401** | *Implement Server Security API* `[Intelligence-Team]`
  - Add server endpoint `/api/scan` that accepts prompt text and evaluates it.
  - Use `@google/genai` to analyze against the three vector pillars: Prompt Injection, Prompt Extraction, and Jailbreak vulnerability.
  - Return structure with health percentages, danger classifications, and a secured "re-engineered template".
- [x] **ZL-402** | *Create Custom Scanning Workspace* `[Core-Design / Scan-Engine]`
  - Design a comprehensive form interface allowing users to write/paste system instruction rules.
  - Display loader steps mimicking real analysis pipeline.
  - Render high-density scan report side-by-side with recommendations and "copy secured version" buttons.
- [x] **ZL-403** | *Connect Agent Guard and Teams* `[Scan-Engine]`
  - Allow managing active system instructions profiles and custom team workspaces.

### Milestone 5: Hardening & Compliance
- [x] **ZL-501** | *Lint and Build Hardening* `[Shield-Team / Core-Design]`
  - Run lint validation and type safety analysis to enforce no infinite loops in react states.
  - Verify server build succeeds with CJS esbuild compilation.

### Milestone 6: Tactical Surface Refactor
- [x] **ZL-601** | *Refactor Dashboard to Single Continuous Surface* `[Core-Design]`
  - Replace traditional rounded card borders and obvious container outlines with flat, co-planar, dark canvas panes.
  - Implement a unified low-contrast divider matrix featuring disconnected vertical/horizontal grid lines.
  - Establish custom intersection junctions with horizontal micro-gap padding and elegant "+" crosshair pointer nodes.
- [x] **ZL-602** | *Align Agent Guard Deck with the Continuous Matrix Style* `[Core-Design]`
  - Refactor switchboard selectors and generated compiler previews to merge seamlessly onto the same continuous-sheet grid view, maintaining optimal typographic alignment and mathematical spacing.
