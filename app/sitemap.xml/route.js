// create sitemap.xml folter then inside route.js  and paste this code 
export const dynamic = "force-dynamic";


export async function GET() {
    const baseUrl ="https://admissionwala.com";
      // process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  
    const [
      collegeRes,
      courseRes,
      examRes,
      blogRes,
      cityRes,
      regionRes,
      stateRes,
      universityRes,
    ] = await Promise.all([
      fetch(`${baseUrl}/api/seo/college`),
      fetch(`${baseUrl}/api/seo/course`),
      fetch(`${baseUrl}/api/seo/exam`),
      fetch(`${baseUrl}/api/seo/blog`),
      fetch(`${baseUrl}/api/seo/city`),
      fetch(`${baseUrl}/api/seo/region`),
      fetch(`${baseUrl}/api/seo/state`),
      fetch(`${baseUrl}/api/seo/university`),
    ]);
  
    const [
      collegeData,
      courseData,
      examData,
      blogData,
      cityData,
      regionData,
      stateData,
      universityData,
    ] = await Promise.all([
      collegeRes.json(),
      courseRes.json(),
      examRes.json(),
      blogRes.json(),
      cityRes.json(),
      regionRes.json(),
      stateRes.json(),
      universityRes.json(),
    ]);
    const staticPages = [
      "about",
      "application-form",
      // "apply",
      "blogs",
      "career",
      "colleges",
      "compare",
      "contact",
      "countries",
      "courses",
      "exams",
      "faqs",
      "news",
      "reviews",
      "universities",
      "write-review",
    ];
  
    const createSlug = (name) =>
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
  
    const escapeXml = (str) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
  
    const getToday = () => new Date().toISOString().split("T")[0];
  
    const collegeUrls = collegeData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
            <url>
              <loc>${escapeXml(`${baseUrl}/colleges/${item.id}-${slug}`)}</loc>
              <lastmod>${getToday()}</lastmod>
              <changefreq>weekly</changefreq>
              <priority>0.8</priority>
            </url>
          `;
    });
  
    const courseUrls = courseData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
            <url>
              <loc>${escapeXml(`${baseUrl}/courses/${item.id}-${slug}`)}</loc>
              <lastmod>${getToday()}</lastmod>
              <changefreq>monthly</changefreq>
              <priority>0.8</priority>
            </url>
          `;
    });
  
    const examUrls = examData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
            <url>
              <loc>${escapeXml(`${baseUrl}/exams/${item.id}-${slug}`)}</loc>
              <lastmod>${getToday()}</lastmod>
              <changefreq>monthly</changefreq>
              <priority>0.8</priority>
            </url>
          `;
    });
  
    const blogsUrls = blogData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
              <url>
                <loc>${escapeXml(`${baseUrl}/blogs/${item.id}-${slug}`)}</loc>
                <lastmod>${getToday()}</lastmod>
                <changefreq>monthly</changefreq>
                <priority>0.8</priority>
              </url>
            `;
    });
    const cityUrls = cityData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
              <url>
                <loc>${escapeXml(
                  `${baseUrl}/colleges?city=${item.id}-${slug}`
                )}</loc>
                <lastmod>${getToday()}</lastmod>
                <changefreq>monthly</changefreq>
                <priority>0.8</priority>
              </url>
            `;
    });
    const regionUrls = regionData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
              <url>
                <loc>${escapeXml(
                  `${baseUrl}/study-abroad/${item.id}-${slug}`
                )}</loc>
                <lastmod>${getToday()}</lastmod>
                <changefreq>monthly</changefreq>
                <priority>0.8</priority>
              </url>
            `;
    });
    const stateUrls = stateData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
              <url>
                <loc>${escapeXml(
                  `${baseUrl}/colleges?state=${item.id}-${slug}`
                )}</loc>
                <lastmod>${getToday()}</lastmod>
                <changefreq>monthly</changefreq>
                <priority>0.8</priority>
              </url>
            `;
    });
    const universityUrls = universityData.data.map((item) => {
      const slug = createSlug(item.name);
      return `
              <url>
                <loc>${escapeXml(
                  `${baseUrl}/universities/${item.id}-${slug}`
                )}</loc>
                <lastmod>${getToday()}</lastmod>
                <changefreq>monthly</changefreq>
                <priority>0.8</priority>
              </url>
            `;
    });
    const staticPageUrls = staticPages.map((page) => {
      return `
            <url>
              <loc>${escapeXml(`${baseUrl}/${page}`)}</loc>
              <lastmod>${getToday()}</lastmod>
              <changefreq>daily</changefreq>
              <priority>0.8</priority>
            </url>
          `;
    });
  
    const allUrls = [
      ...staticPageUrls,
      ...collegeUrls,
      ...courseUrls,
      ...examUrls,
      ...blogsUrls,
      ...cityUrls,
      ...regionUrls,
      ...stateUrls,
      ...universityUrls,
    ];
  
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
          <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
          <url>
              <loc>${escapeXml(`${baseUrl}/`)}</loc>
              <lastmod>${getToday()}</lastmod>
              <changefreq>monthly</changefreq>
              <priority>1.0</priority>
            </url>
            ${allUrls.join("\n")}
          </urlset>`;
  
    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
      },
    });
  }
  