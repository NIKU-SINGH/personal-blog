// Unique visitors for a page, from Vercel Web Analytics (production traffic
// since Analytics was enabled). Runs on the server only, so the token never
// reaches the browser. Returns null when not configured or on any error, and
// the page then just shows the date.
//
// Env:
//   VERCEL_ANALYTICS_TOKEN  – a Vercel access token (Account Settings → Tokens)
//   VERCEL_PROJECT_ID       – set automatically on Vercel; locally, the project
//                             name works too
//   VERCEL_TEAM_ID          – only if the project belongs to a team
const ENDPOINT = "https://api.vercel.com/v1/query/web-analytics/visits/count";

export async function getReaderCount(requestPath: string): Promise<number | null> {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!token || !projectId) return null;

  const params = new URLSearchParams({
    projectId,
    filter: `requestPath eq '${requestPath.replace(/'/g, "''")}'`,
  });
  if (process.env.VERCEL_TEAM_ID) params.set("teamId", process.env.VERCEL_TEAM_ID);

  try {
    const res = await fetch(`${ENDPOINT}?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      console.warn(`Reader count unavailable for ${requestPath}: HTTP ${res.status}`);
      return null;
    }
    const body = await res.json();
    const visitors = body?.data?.visitors;
    return typeof visitors === "number" ? visitors : null;
  } catch {
    return null;
  }
}
