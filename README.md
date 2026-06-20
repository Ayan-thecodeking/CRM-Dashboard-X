# CRM Dashboard

A lightweight CRM dashboard built with Vue 3 — workspace metrics, a drag-and-drop deals
Kanban board, and a sortable/filterable/paginated partners (IBs) table.

## Tech Stack

- **Vue 3** (Composition API, `<script setup>`)
- **Vite** — build tool / dev server
- **Pinia** — state management
- **Vue Router 4** — routing, nested routes, lazy loading
- **Tailwind CSS v4** — styling (CSS-first config, no `tailwind.config.js`)
- **Axios** — HTTP client
- **Vue Draggable Plus** — drag-and-drop for the Kanban board
- **VueUse** — `useStorage`, `useDebounceFn`, `usePreferredDark`
- **Lucide Vue Next** — icons
- **json-server** — mock REST API

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the mock API

In one terminal:

```bash
npm run server
```

This starts `json-server` on `http://localhost:4000`, watching `db.json`. It has an
artificial 250ms delay added on every request so loading states are actually visible
during development — remove `--delay 250` in `package.json`'s `server` script if you'd
rather not see it.

### 3. Run the app

In a second terminal:

```bash
npm run dev
```

The app runs on `http://localhost:5173` by default. It expects the API at
`http://localhost:4000` — see `.env` (`VITE_API_BASE_URL`) if you need to change the port.

### 4. Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── api/             # axios instance (client.js)
├── components/
│   ├── common/      # reserved for cross-feature shared components
│   ├── layout/      # sidebar, header, nav config — app shell only
│   └── ui/          # generic reusable pieces (modal, pagination, cards, table bits)
├── composables/     # useSidebar, useTheme — UI state that doesn't need Pinia
├── layouts/         # DashboardLayout.vue — sidebar + header + RouterView shell
├── pages/
│   ├── workspace/   # /workspace, /workspace/summary, /workspace/deals
│   └── partners/    # /partners/ibs
├── router/          # route table, lazy-loaded route components
├── services/        # domain functions that call the api client (dealsApi, ibsApi)
├── stores/          # Pinia stores (deals, ibs)
├── styles/          # main.css — Tailwind import + theme tokens
└── utils/           # buildQueryParams — sort/filter/pagination query builder
```

**`api/` vs `services/`** is a deliberate split: `api/client.js` is the low-level axios
instance (base URL, interceptors), `services/*.js` are the domain-specific functions
pages actually call (`dealsApi.getAll()`, `ibsApi.getAll()`). Pages never import axios
directly.

## Assumptions

- **Workspace metric cards** (Deposits, Withdrawals, FTD, Active Traders) use static
  placeholder values. The assignment didn't specify a metrics endpoint, and `db.json`
  has no aggregate data to compute them from — in a real product these would come from
  a `/metrics` or similar aggregation endpoint.
- **Filtering** uses json-server's native `{field}_like` query param rather than a custom
  `{field}__contains` syntax. json-server already implements partial-match filtering this
  way out of the box; reimplementing it with custom middleware to match a different
  syntax would have added complexity without a functional benefit for a mock backend.
  Sorting and pagination similarly use json-server's built-in `_sort`, `_order`, `_page`,
  `_limit` params.
- **Kanban stages** are exactly the two the assignment specifies (Starts Conversation,
  Negotiation). Adding a stage is a one-line change to `STAGES` in `src/stores/deals.js`.
- **Auth** is out of scope — there's no login flow; the app assumes a single authenticated
  user.
- **db.json** is seeded with 40 deals and 86 IBs (randomly generated, seeded for
  reproducibility) — enough volume to meaningfully exercise pagination, sorting, and
  filtering rather than a token 3-5 rows.

## Known Trade-offs / Things I'd Revisit With More Time

- The create-deal modal has basic required-field validation only, per the assignment
  scope — no duplicate detection, no async validation.
- The modal doesn't trap focus (Tab can escape to the page behind it). Escape-to-close
  is implemented; full focus trapping wasn't, to keep scope reasonable for a take-home.
- Drag-and-drop uses an optimistic update with rollback on failure (see `moveDeal` in
  `src/stores/deals.js`) — if the PATCH request fails, the card visually reverts to its
  original column and an error message is shown.

## Screenshots

_Add screenshots here after running the app locally:_

- `docs/screenshot-workspace.png` — Workspace summary
- `docs/screenshot-deals.png` — Deals Kanban board
- `docs/screenshot-ibs.png` — Partners → IBs table
- `docs/screenshot-dark.png` — Dark mode
