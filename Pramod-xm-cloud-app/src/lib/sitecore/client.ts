// Lightweight placeholder client for Experience Edge GraphQL requests.
// Replace with Content SDK client when wiring XM Cloud.

export async function fetchFromEdge<T>(query: string, variables?: Record<string, any>): Promise<T> {
  const endpoint = process.env.SITECORE_EDGE_URL || 'https://edge.sitecorecloud.io/api/graphql/v1';
  const apiKey = process.env.SITECORE_API_KEY;
  if (!apiKey) throw new Error('SITECORE_API_KEY is not set');

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      sc_apikey: apiKey as any,
    } as any,
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) throw new Error(`Edge error: ${res.status}`);
  return (await res.json()) as T;
}
