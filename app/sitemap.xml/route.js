export function GET(request){
  const origin=new URL(request.url).origin;
  return new Response(`<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>`,{headers:{"Content-Type":"application/xml; charset=utf-8"}});
}
