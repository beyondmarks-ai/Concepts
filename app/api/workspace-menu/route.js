import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const dashboard = "https://dashboard.beyondmarks.ai";
const cookieName = "beyondmarks_session";
const notificationId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const reply = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
const unavailable = () => reply({ error: "Your Workspace details could not be loaded." }, 503);

function session(request) {
  const token = request.cookies.get(cookieName)?.value || "";
  return token.length <= 1024 && /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token) ? token : null;
}

function readDashboard(path, token, id) {
  return fetch(dashboard + path, {
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
    headers: { Cookie: `${cookieName}=${token}`, ...(id && { "Content-Type": "application/json", Origin: dashboard }) },
    ...(id && { method: "POST", body: JSON.stringify({ action: "mark-read", id }) })
  });
}

const text = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
function notifications(data) {
  if (!Array.isArray(data?.notifications)) return null;
  return data.notifications.filter(item => item && notificationId.test(item.id)).slice(0, 50).map(item => ({
    id: item.id, title: text(item.title, 100), message: text(item.message, 1000),
    createdAt: text(item.createdAt, 40), read: item.read === true
  }));
}

export async function GET(request) {
  const token = session(request);
  if (!token) return reply({ error: "Sign in to Beyond Marks." }, 401);
  try {
    const response = await readDashboard("/api/auth", token);
    if (response.status === 401) return reply({ error: "Sign in to Beyond Marks." }, 401);
    if (!response.ok) return unavailable();
    const { user } = await response.json();
    if (!user || typeof user.id !== "string" || !user.id) return unavailable();
    const updates = await readDashboard("/api/notifications", token)
      .then(res => res.ok ? res.json().then(notifications) : null).catch(() => null);
    return reply({ profile: { id: user.id, name: text(user.name, 120), email: text(user.email, 254), phone: text(user.verifiedPhone, 32) }, notifications: updates });
  } catch { return unavailable(); }
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin && origin !== "https://atlas.beyondmarks.ai") return reply({ error: "Open notifications in Atlas." }, 403);
  const token = session(request);
  if (!token) return reply({ error: "Sign in to Beyond Marks." }, 401);
  try {
    const ids = request.nextUrl.searchParams.getAll("id");
    if (ids.length !== 1 || !notificationId.test(ids[0])) return reply({ error: "Invalid notification." }, 400);
    const [id] = ids;
    const response = await readDashboard("/api/notifications", token, id);
    if (!response.ok) return reply({ error: "This notification could not be updated." }, [401, 403].includes(response.status) ? response.status : 503);
    const data = notifications(await response.json());
    return data ? reply({ notifications: data }) : unavailable();
  } catch { return unavailable(); }
}
