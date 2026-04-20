# AI Customer Service Copilot Demo

An interactive prototype demonstrating how AI can assist human customer service agents through emotionally intelligent escalation, equity-aware tooling, and real-time draft generation.

The demo features a split-view experience: a **Customer View** simulating a support chat (with AI triage and escalation), and an **Employee View** showing the agent's copilot dashboard with emotional context, policy lookup, alternative resolution suggestions, equity checks, and AI-drafted replies.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)

---

## Features

- **Three scenarios** — Idol scandal (emotional crisis), unfair treatment (discrimination concern), duplicate character (standard frustration)
- **Customer View** — Order selection, quick actions, guided chat with AI triage, automatic escalation with case summary handoff
- **Employee View** — Live chat panel, emotional journey visualization, policy reference, alternative resolutions, equity/fairness audit, and AI-generated draft replies (empathetic / balanced / firm tones)
- **AI Draft Generation** — Calls the Anthropic API to produce context-aware response drafts based on scenario, tone, and policy

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- An [Anthropic API key](https://console.anthropic.com/) (optional — the app gracefully falls back to a sample draft if the API is unavailable)

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/<your-username>/kawaii-heroes-copilot.git
cd kawaii-heroes-copilot
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the development server**

```bash
npm run dev
```

Vite will start a local server (typically at `http://localhost:5173`). Open that URL in your browser.

**4. Build for production**

```bash
npm run build
```

The output will be in the `dist/` directory, ready to deploy to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

## Usage

1. **Pick a scenario** from the top bar (Idol Scandal, Unfair Treatment, or Duplicate Character).
2. **Customer View** — Select the order card, choose a quick action, then follow the suggested messages to walk through the escalation flow.
3. Once escalated, a notification badge appears on the **Employee** tab — switch to it.
4. **Employee View** — Browse the copilot tabs (Context, Alternatives, Equity, Draft Reply), edit or regenerate drafts, and send a response.

## Tech Stack

- **React 19** — UI framework
- **Vite 6** — Build tool with HMR

## Notes

- All scenario data (policies, alternatives, equity metrics, draft replys) is hardcoded for demonstration purposes.

## License

MIT

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main

git add .
git commit -m "describe what changed"
git push

Templet: Vite + React