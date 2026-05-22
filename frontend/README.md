# Highlighter Frontend

React + Vite frontend for laboratory work 6. The app reads and writes data through the backend API, not through mock data.

## Environment

`.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

If Vite/Tailwind fails with a native package permission error, rerun the build from a normal terminal outside restrictive sandboxing.

## API Flow

The frontend uses `src/api/client.ts` and entity-specific API files:

- `src/api/unitsApi.ts`
- `src/api/positionsApi.ts`
- `src/api/employeesApi.ts`
- `src/api/rawMaterialsApi.ts`
- `src/api/productsApi.ts`
- `src/api/ingredientsApi.ts`
- `src/api/budgetApi.ts`
- `src/api/purchasesApi.ts`
- `src/api/salesApi.ts`
- `src/api/manufacturingApi.ts`
- `src/api/reportsApi.ts`

Flow: React page -> `src/api/*` -> `http://localhost:5000/api` -> Express backend -> SQL Server.

## Checks

Before opening the frontend, verify:

```text
http://localhost:5000/api/health
http://localhost:5000/api/db-check
```

If `db-check` fails, fix SQL Server TCP/IP, SQL login/password, or CORS as described in `backend/README.md`.
