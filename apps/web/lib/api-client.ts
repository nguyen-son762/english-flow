const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

export async function apiGet<T>(path: string, token?: string): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
