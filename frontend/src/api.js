const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "/api/v1";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function fetchSiteContent() {
  return request("/site");
}

export async function recordVisit() {
  return request("/interactions/visit", { method: "POST", body: "{}" });
}

export async function saveGiftOpen(giftTitle) {
  return request("/interactions/gift", {
    method: "POST",
    body: JSON.stringify({ giftTitle }),
  });
}

export async function saveQuizAnswer(question, answer = "YES") {
  return request("/interactions/quiz", {
    method: "POST",
    body: JSON.stringify({ question, answer }),
  });
}

export async function saveQuizComplete(yesCount) {
  return request("/interactions/quiz-complete", {
    method: "POST",
    body: JSON.stringify({ yesCount }),
  });
}

export async function saveLoveMessage(name, message) {
  return request("/messages", {
    method: "POST",
    body: JSON.stringify({ name, message }),
  });
}

export { API_BASE_URL };
