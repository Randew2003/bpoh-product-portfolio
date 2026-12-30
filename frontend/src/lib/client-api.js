/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Browser-side fetch helper for the admin panel.
export class ClientApiError extends Error {
  status;
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
export async function api(url, init = {}) {
  let res, data = null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    res = await fetch(url, {
      method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
      headers: init.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      credentials: "same-origin",
      signal: controller.signal,
    });
    try { data = await res.json(); } catch (error) { if (controller.signal.aborted) throw error; }
  } catch {
    throw new ClientApiError(0, controller.signal.aborted ? "The server took too long to respond. Please try again." : "Network error. Check your connection and try again.");
  } finally { clearTimeout(timeout); }
  if (res.status === 401 && !url.startsWith("/api/auth/login")) {
    if (typeof window !== "undefined") window.location.href = "/admin/login";
    throw new ClientApiError(401, "Please sign in again");
  }
  if (!res.ok) {
    const msg = data?.error ?? "Something went wrong. Please try again.";
    throw new ClientApiError(res.status, msg);
  }
  if (data === null) throw new ClientApiError(res.status, "The server returned an invalid response.");
  return data;
}
export const errMsg = (e) => (e instanceof Error ? e.message : "Something went wrong");
