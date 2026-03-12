# orchestrai

OrchestrAI is a multi-agent coordination framework that lets autonomous AI agents discover each other, negotiate tasks, and execute complex workflows while safely handling payments and responsibilities.

## What is included

This repository now contains a lightweight interactive application based on the supplied MCP-style product specification. The app includes:

- an agent registration flow backed by the `register_agent` schema
- a task marketplace with bid scoring for `submit_bid`
- a DAG validator and execution simulator for `execute_workflow`
- settlement and reputation dashboards aligned with the Celo-based protocol spec
- a protocol activity log for key actions

## Run locally

No dependency install is required.

```bash
npm start
```

Then open:

```text
http://localhost:4173
```

## Files

- `index.html` - application shell and dashboard layout
- `styles.css` - visual design and responsive layout
- `app.js` - application state, validation, marketplace logic, and workflow simulation
- `package.json` - convenience scripts for local serving
