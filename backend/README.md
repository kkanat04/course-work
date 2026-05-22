# Highlighter Backend API

Express + TypeScript backend for laboratory work 6. It connects the React frontend to Microsoft SQL Server database `HighlighterProductionDB`.

## Run

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

## Environment

`.env`:

```env
PORT=5000
DB_SERVER=localhost
DB_INSTANCE=SQLEXPRESS
DB_DATABASE=HighlighterProductionDB
DB_USER=sa
DB_PASSWORD=your_real_password
DB_PORT=1433
DB_ENCRYPT=false
DB_TRUST_SERVER_CERTIFICATE=true
FRONTEND_URL=http://localhost:5173
USE_PROCEDURE_FALLBACK=false
```

When `DB_PORT` is set, the backend connects to `localhost:1433`. When `DB_PORT` is empty, it uses the named instance from `DB_INSTANCE=SQLEXPRESS`.

## SQL Server Setup

SSMS can open `localhost\SQLEXPRESS` through Shared Memory, but Node.js `mssql` uses TCP. If API requests return `Failed to connect to localhost\SQLEXPRESS in 15000ms`, enable TCP/IP:

1. Open SQL Server Configuration Manager.
2. Go to SQL Server Network Configuration -> Protocols for SQLEXPRESS.
3. Enable TCP/IP.
4. Open TCP/IP Properties -> IP Addresses.
5. In IPAll set TCP Port to `1433` and clear TCP Dynamic Ports.
6. Restart SQL Server (SQLEXPRESS).
7. Check `Test-NetConnection localhost -Port 1433` in PowerShell.

If SQL Browser is used instead of a fixed port, start SQL Server Browser and leave `DB_PORT` empty.

## Authentication

The default `mssql` driver is configured for SQL Authentication. Set a real SQL login in `.env`.

If you use `sa`, make sure:

- SQL Server mixed mode authentication is enabled.
- `sa` is enabled.
- `DB_PASSWORD` is the real password, not `your_password`.

For `Login failed`, fix the SQL login/password in SSMS or create a separate SQL user for `HighlighterProductionDB`.

Windows Authentication from the current Windows session is not supported by this backend without an additional driver such as `msnodesqlv8`; use SQL Authentication for this project.

## API Checks

```http
GET http://localhost:5000/api/health
GET http://localhost:5000/api/db-check
```

Expected health response:

```json
{
  "success": true,
  "message": "Backend is running"
}
```

Expected DB response:

```json
{
  "success": true,
  "message": "SQL Server connected",
  "database": "HighlighterProductionDB"
}
```

## Endpoints

- `GET /api/units`, `GET /api/units/:id`, `POST /api/units`, `PUT /api/units/:id`, `DELETE /api/units/:id`
- `GET /api/positions`, `GET /api/positions/:id`, `POST /api/positions`, `PUT /api/positions/:id`, `DELETE /api/positions/:id`
- `GET /api/employees`, `GET /api/employees/:id`, `POST /api/employees`, `PUT /api/employees/:id`, `DELETE /api/employees/:id`
- `GET /api/raw-materials`, `GET /api/raw-materials/:id`, `POST /api/raw-materials`, `PUT /api/raw-materials/:id`, `DELETE /api/raw-materials/:id`
- `GET /api/products`, `GET /api/products/:id`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`
- `GET /api/ingredients`, `GET /api/ingredients/:id`, `POST /api/ingredients`, `PUT /api/ingredients/:id`, `DELETE /api/ingredients/:id`
- `GET /api/budget`, `GET /api/budget/:id`, `PUT /api/budget/:id`
- `GET /api/raw-material-purchases`, `GET /api/raw-material-purchases/:id`, `POST /api/raw-material-purchases`
- `GET /api/product-manufacturing`, `GET /api/product-manufacturing/:id`, `POST /api/product-manufacturing`
- `GET /api/product-sales`, `GET /api/product-sales/:id`, `POST /api/product-sales`
- `GET /api/reports/dashboard`
- `GET /api/reports/raw-materials-stock`
- `GET /api/reports/products-stock`
- `GET /api/reports/purchases`
- `GET /api/reports/sales`
- `GET /api/reports/production`
- `GET /api/reports/budget`

## Stored Procedures

Operation endpoints call SQL Server procedures:

- `AddRawMaterialPurchase`
- `AddProductManufacturing`
- `AddProductSale`

If a procedure is missing, the API returns a clear error. To allow transaction fallback, set:

```env
USE_PROCEDURE_FALLBACK=true
```

Fallback is transactional and preserves stock/budget accounting. Prefer stored procedures and triggers when they exist.

## Frontend Link

The React app calls this API through:

```env
VITE_API_URL=http://localhost:5000/api
```

Flow: React frontend -> Express API -> SQL Server `HighlighterProductionDB`.
