const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/+$/, "");

export const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || "http://localhost:5000").replace(
  /\/+$/,
  ""
);

export function resolveMediaUrl(url) {
  if (!url) {
    return "";
  }

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  if (url.startsWith("/")) {
    return `${BACKEND_URL}${url}`;
  }

  return url;
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export async function fetchCards() {
  const cards = await request("/cards");
  return cards.map((card) => ({
    ...card,
    image: resolveMediaUrl(card.image || card.img),
  }));
}

export async function uploadCard(formData) {
  return request("/cards", {
    method: "POST",
    body: formData,
  });
}

export async function submitOrder(payload) {
  return request("/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function fetchOrders() {
  const data = await request("/orders");
  return data.orders || [];
}

export async function updateOrder(id, payload) {
  return request(`/orders/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function deleteOrder(id) {
  return request(`/orders/${id}`, {
    method: "DELETE",
  });
}

export async function deleteCard(id) {
  return request(`/cards/${id}`, {
    method: "DELETE",
  });
}

export async function fetchStats() {
  return request("/stats");
}
