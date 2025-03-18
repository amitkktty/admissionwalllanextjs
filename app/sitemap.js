export async function GET() {
    const siteUrl = "https://www.admissionwala.com";
  
    // Fetch dynamic URLs (e.g., colleges, courses, etc.)
    const dynamicRoutes = [
      "/colleges",
      "/courses",
      "/exams",
      "/universities",
      "/news",
      "/blogs",
    ];
  
    const staticRoutes = ["/", "/contact", "/about", "/privacy-policy", "/terms"];
  
    const allRoutes = [...staticRoutes, ...dynamicRoutes];
  
    // Generate XML format
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${allRoutes
          .map(
            (route) => `
            <url>
              <loc>${siteUrl}${route}</loc>
              <lastmod>${new Date().toISOString()}</lastmod>
              <changefreq>weekly</changefreq>
              <priority>0.8</priority>
            </url>
          `
          )
          .join("")}
      </urlset>`;
  
    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
      },
    });
  }
  