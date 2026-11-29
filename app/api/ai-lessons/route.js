export const dynamic = "force-dynamic";
const feed = "https://conceptslessons617db5.z20.web.core.windows.net/lessons.json";

export async function GET(request) {
  try {
    const validator=request.headers.get("if-none-match");
    const response = await fetch(feed, { cache: "no-store", headers:validator ? {"If-None-Match":validator} : {}, signal: AbortSignal.timeout(10000) });
    const headers={"Cache-Control":"no-store"};
    if(response.headers.has("etag")) headers.ETag=response.headers.get("etag");
    if(response.status===304) return new Response(null,{status:304,headers});
    if (response.status === 404) return Response.json([]);
    if (!response.ok) throw new Error("Feed unavailable");
    return Response.json(await response.json(), { headers });
  } catch {
    return Response.json([], { status: 503 });
  }
}
