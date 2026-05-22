import cors from 'cors';
import express from 'express';
import { budgetRouter } from './routes/budget.routes';
import { getPool } from './config/db';
import { employeesRouter } from './routes/employees.routes';
import { errorHandler } from './middleware/errorHandler';
import { ingredientsRouter } from './routes/ingredients.routes';
import { manufacturingRouter } from './routes/manufacturing.routes';
import { notFound } from './middleware/notFound';
import { positionsRouter } from './routes/positions.routes';
import { productsRouter } from './routes/products.routes';
import { purchasesRouter } from './routes/purchases.routes';
import { rawMaterialsRouter } from './routes/rawMaterials.routes';
import { reportsRouter } from './routes/reports.routes';
import { salesRouter } from './routes/sales.routes';
import { unitsRouter } from './routes/units.routes';

export const app = express();

const allowedOrigins = new Set([
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://localhost:3000',
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
  }),
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Backend is running',
  });
});

app.get('/api/db-check', async (_req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query<{ databaseName: string }>('SELECT DB_NAME() AS databaseName');

    res.json({
      success: true,
      message: 'SQL Server connected',
      database: result.recordset[0]?.databaseName,
    });
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);

    res.status(500).json({
      success: false,
      message: 'Не удалось подключиться к SQL Server',
      details,
    });
  }
});

app.use('/api/units', unitsRouter);
app.use('/api/positions', positionsRouter);
app.use('/api/employees', employeesRouter);
app.use('/api/raw-materials', rawMaterialsRouter);
app.use('/api/products', productsRouter);
app.use('/api/ingredients', ingredientsRouter);
app.use('/api/budget', budgetRouter);
app.use('/api/raw-material-purchases', purchasesRouter);
app.use('/api/product-sales', salesRouter);
app.use('/api/product-manufacturing', manufacturingRouter);
app.use('/api/reports', reportsRouter);

app.use(notFound);
app.use(errorHandler);
