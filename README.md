# 7solutions frontend assignment

React + TypeScript + Vite frontend and optional Express API. Requires Node 22.13+.

- `npm install`
- `npm run dev` — frontend
- `npm test` — pure state and aggregation tests
- `npm run build` — typecheck and production bundle
- `npm run api` — optional API at http://localhost:3001/api/departments

Frontend deployment: [GitHub Pages](https://ashimkarki7.github.io/7solutions-assignment/). The API runs separately on a Node host.

Each item has an independent timer. Manual restore cancels the timer; timer identity guards against stale callbacks, state updates are functional, and unmount clears pending timers. The API uses a single pass over all users, grouped by department. Name keys follow the requested concatenation format (identical names would overwrite, as the specified response shape cannot represent both).

AI-assisted implementation: review and verify before submitting.
