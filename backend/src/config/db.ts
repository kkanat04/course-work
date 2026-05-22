import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const toBoolean = (value: string | undefined, fallback: boolean) => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === 'true';
};

const splitServerAndInstance = (server: string) => {
  const [host, instance] = server.split('\\');

  return {
    host: host || 'localhost',
    instance,
  };
};

const serverFromEnv = process.env.DB_SERVER || 'localhost';
const { host, instance } = splitServerAndInstance(serverFromEnv);
const instanceName = process.env.DB_INSTANCE || instance;
const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined;
const shouldUsePort = Boolean(port && port > 0);

const dbConfig: sql.config = {
  server: host,
  database: process.env.DB_DATABASE || 'HighlighterProductionDB',
  ...(shouldUsePort ? { port } : {}),
  options: {
    encrypt: toBoolean(process.env.DB_ENCRYPT, false),
    ...(!shouldUsePort && instanceName ? { instanceName } : {}),
    trustServerCertificate: toBoolean(process.env.DB_TRUST_SERVER_CERTIFICATE, true),
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

if (process.env.DB_USER) {
  dbConfig.user = process.env.DB_USER;
}

if (process.env.DB_PASSWORD) {
  dbConfig.password = process.env.DB_PASSWORD;
}

let pool: sql.ConnectionPool | null = null;

export const getPool = async (): Promise<sql.ConnectionPool> => {
  try {
    if (pool?.connected) {
      return pool;
    }

    pool = await sql.connect(dbConfig);
    return pool;
  } catch (error) {
    console.error('SQL Server connection error:', error);
    throw error;
  }
};

export const closePool = async () => {
  if (pool) {
    await pool.close();
    pool = null;
  }
};

export { sql };
