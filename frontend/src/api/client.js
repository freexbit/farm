async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  getDashboard: () => request("/api/dashboard"),
  patchTask: (id, done) =>
    request(`/api/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ done }),
    }),
  setValveAuto: (valveAuto) =>
    request("/api/commands/valve", {
      method: "POST",
      body: JSON.stringify({ valve_auto: valveAuto }),
    }),
};