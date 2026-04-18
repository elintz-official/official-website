const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function serverRequest(path, { revalidate = 60, ...options } = {}) {
  const method = (options.method || "GET").toUpperCase();
  const shouldCache = method === "GET" && revalidate !== 0;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    cache: shouldCache ? "force-cache" : "no-store",
    next: shouldCache ? { revalidate } : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const publicServerApi = {
  events: () => serverRequest("/events", { revalidate: 60 }),
  jobs: () => serverRequest("/jobs", { revalidate: 60 }),
  jobDetails: (id) => serverRequest(`/jobs/${id}`, { revalidate: 60 }),
  products: () => serverRequest("/products", { revalidate: 0 })
};
