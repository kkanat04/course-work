export interface ApiEnvelope<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  details?: string;
}

export class ApiError extends Error {
  status: number;
  details?: string;

  constructor(message: string, status: number, details?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

const parseJson = async <T>(response: Response): Promise<ApiEnvelope<T>> => {
  try {
    return (await response.json()) as ApiEnvelope<T>;
  } catch {
    throw new ApiError('Backend вернул некорректный JSON', response.status);
  }
};

export const request = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
  let response: Response;

  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError('Backend недоступен. Проверьте, что сервер запущен на http://localhost:5000.', 0);
  }

  const payload = await parseJson<T>(response);

  if (!response.ok || payload.success === false) {
    throw new ApiError(payload.message || 'Ошибка API', response.status, payload.details);
  }

  return (payload.data ?? payload) as T;
};

export const toDateInputValue = (value: string) => value.slice(0, 10);
