// app/sitemap.xml/route.ts

export async function GET(): Promise<Response> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "") // remove trailing slash

  const staticRoutes = ["", "about", "projects", "contact"]
  const projectSlugs = ["portfolio-site", "custom-auth-system"]
  const blogSlugs = ["seo-basics", "nextjs-auth", "boost-traffic"]

  const urls = [
    ...staticRoutes.map((route) => `
      <url>
        <loc>${baseUrl}/${route.replace(/^\/|\/$/g, "")}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
      </url>
    `),
    ...projectSlugs.map((slug) => `
      <url>
        <loc>${baseUrl}/projects/${slug}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
      </url>
    `),
    ...blogSlugs.map((slug) => `
      <url>
        <loc>${baseUrl}/blog/${slug}</loc>
        <lastmod>${new Date().toISOString()}</lastmod>
      </url>
    `),
  ].join("")

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  })
}
