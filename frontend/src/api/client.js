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

export async function fetchDashboard() {
  const res = await fetch("/api/dashboard");
  if (!res.ok) throw new Error(`조회 실패 (${res.status})`);
  return res.json();
}

export async function toggleTask(taskId, done) {
  const res = await fetch(`/api/tasks/${encodeURIComponent(taskId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done }),
  });
  if (!res.ok) throw new Error(`체크리스트 저장 실패 (${res.status})`);
  return res.json();
}

export async function updateValve(auto) {
  const res = await fetch("/api/commands/valve", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ auto }),
  });
  if (!res.ok) throw new Error(`물꼬 제어 저장 실패 (${res.status})`);
  return res.json();
}