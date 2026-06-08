const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type ApiRequestOptions = {
  body?: unknown;
  method?: "DELETE" | "GET" | "PATCH" | "POST";
  token?: string;
};

export class ApiRequestError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const headers = new Headers();

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${apiUrl}${path}`, {
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    cache: "no-store",
    headers,
    method: options.method ?? "GET"
  });

  if (!response.ok) {
    const message = await readErrorMessage(response);

    throw new ApiRequestError(message, response.status);
  }

  return response.json() as Promise<T>;
}

export async function apiGet<T>(path: string, token?: string): Promise<T> {
  return apiRequest<T>(path, { token });
}

async function readErrorMessage(response: Response) {
  const fallback = `API request failed: ${response.status}`;

  try {
    const payload = (await response.json()) as { message?: unknown };

    if (typeof payload.message === "string") {
      return payload.message;
    }

    if (Array.isArray(payload.message) && payload.message.every((item) => typeof item === "string")) {
      return payload.message.join(" ");
    }
  } catch {
    return fallback;
  }

  return fallback;
}
