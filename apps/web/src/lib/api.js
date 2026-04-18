const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const API_BASE_URL = API_URL.replace(/\/api\/?$/, "");

export async function apiFetch(path, options = {}) {
  return request(path, options);
}

export async function request(path, options = {}) {
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  const headers = {
    ...(options.headers || {})
  };

  if (!isFormData && options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store"
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const fieldErrors = data?.errors?.fieldErrors
      ? Object.values(data.errors.fieldErrors).flat().filter(Boolean)
      : [];
    throw new Error(fieldErrors[0] || data.message || "Request failed");
  }

  return data;
}

export const buildAssetUrl = (path = "") =>
  path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

export const publicApi = {
  events: () => request("/events"),
  jobs: () => request("/jobs"),
  jobDetails: (id) => request(`/jobs/${id}`),
  products: () => request("/products"),
  applyToJob: (id, payload) => request(`/jobs/${id}/apply`, { method: "POST", body: payload }),
  contact: (payload) => request("/contact", { method: "POST", body: JSON.stringify(payload) }),
  careerApply: (payload) =>
    request("/careers/apply", { method: "POST", body: JSON.stringify(payload) }),
  purchaseInquiry: (payload) =>
    request("/purchase-inquiries", { method: "POST", body: JSON.stringify(payload) }),
  supportTicket: (payload) =>
    request("/support-tickets", { method: "POST", body: JSON.stringify(payload) })
};

export const adminApi = {
  login: (payload) => request("/admin/login", { method: "POST", body: JSON.stringify(payload) }),
  dashboard: (token) =>
    request("/admin/dashboard", { headers: { Authorization: `Bearer ${token}` } }),
  contacts: (token) =>
    request("/admin/contacts", {
      headers: { Authorization: `Bearer ${token}` }
    }),
  events: (token) =>
    request("/admin/events", {
      headers: { Authorization: `Bearer ${token}` }
    }),
  products: (token) =>
    request("/admin/products", {
      headers: { Authorization: `Bearer ${token}` }
    }),
  jobs: (token) =>
    request("/admin/jobs", {
      headers: { Authorization: `Bearer ${token}` }
    }),
  applications: (token) =>
    request("/admin/job-applications", {
      headers: { Authorization: `Bearer ${token}` }
    }),
  createEvent: (token, payload) =>
    request("/admin/events", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { Authorization: `Bearer ${token}` }
    }),
  updateEvent: (token, id, payload) =>
    request(`/admin/events/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
      headers: { Authorization: `Bearer ${token}` }
    }),
  deleteEvent: (token, id) =>
    request(`/admin/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }),
  createJob: (token, payload) =>
    request("/admin/jobs", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { Authorization: `Bearer ${token}` }
    }),
  createProduct: (token, payload) =>
    request("/admin/products", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { Authorization: `Bearer ${token}` }
    }),
  updateProduct: (token, id, payload) =>
    request(`/admin/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
      headers: { Authorization: `Bearer ${token}` }
    }),
  deleteProduct: (token, id) =>
    request(`/admin/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }),
  deleteJob: (token, id) =>
    request(`/admin/jobs/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }),
  deleteApplication: (token, id) =>
    request(`/admin/job-applications/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }),
  reviewApplication: (token, id, payload) =>
    request(`/admin/job-applications/${id}/review`, {
      method: "PATCH",
      body: JSON.stringify(payload),
      headers: { Authorization: `Bearer ${token}` }
    })
};
