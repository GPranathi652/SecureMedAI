const API_BASE = "";

export async function apiCall(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = localStorage.getItem("auth_token");
  
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "API request failed");
  }

  return response;
}

export async function get(endpoint: string) {
  const response = await apiCall(endpoint);
  return response.json();
}

export async function post(endpoint: string, data?: any) {
  const response = await apiCall(endpoint, {
    method: "POST",
    body: data ? JSON.stringify(data) : undefined,
  });
  return response.json();
}

export async function put(endpoint: string, data?: any) {
  const response = await apiCall(endpoint, {
    method: "PUT",
    body: data ? JSON.stringify(data) : undefined,
  });
  return response.json();
}

export async function del(endpoint: string) {
  const response = await apiCall(endpoint, {
    method: "DELETE",
  });
  return response.json();
}
