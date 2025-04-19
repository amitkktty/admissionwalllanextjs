export async function GET() {
    const baseUrl =
      process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  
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
      "apply",
      "blogs",
      "career",
      "colleges",
      "compare",
      "contact",
      "countries",
      "courses",
      "exams",
      "faqs",
      "news_updates",
      "reviews",
      "universities",
      "write-review",
    ];
  
    const createSlug = (name) =>
      name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  
    const escapeXml = (str) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
  
    const getToday = () => new Date().toISOString().split("T")[0];
  
    const buildUrl = (loc, freq = "monthly", priority = "0.8") => `
      <url>
        <loc>${escapeXml(loc)}</loc>
        <lastmod>${getToday()}</lastmod>
        <changefreq>${freq}</changefreq>
        <priority>${priority}</priority>
      </url>`;
  
    const dynamicUrls = [
      ...collegeData.data.map((item) =>
        buildUrl(`${baseUrl}/college/${item.id}-${createSlug(item.name)}`, "weekly", "0.8")
      ),
      ...courseData.data.map((item) =>
        buildUrl(`${baseUrl}/course/${item.id}-${createSlug(item.name)}`)
      ),
      ...examData.data.map((item) =>
        buildUrl(`${baseUrl}/exam/${item.id}-${createSlug(item.name)}`)
      ),
      ...blogData.data.map((item) =>
        buildUrl(`${baseUrl}/blog/${item.id}-${createSlug(item.name)}`)
      ),
      ...cityData.data.map((item) =>
        buildUrl(`${baseUrl}/colleges?city=${item.id}-${createSlug(item.name)}`)
      ),
      ...regionData.data.map((item) =>
        buildUrl(`${baseUrl}/study_abroad_details/${item.id}-${createSlug(item.name)}`)
      ),
      ...stateData.data.map((item) =>
        buildUrl(`${baseUrl}/colleges?state=${item.id}-${createSlug(item.name)}`)
      ),
      ...universityData.data.map((item) =>
        buildUrl(`${baseUrl}/university/${item.id}-${createSlug(item.name)}`)
      ),
      ...staticPages.map((page) =>
        buildUrl(`${baseUrl}/${page}`, "daily", "0.8")
      ),
    ];
  
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${buildUrl(`${baseUrl}/`, "monthly", "1.0")}
      ${dynamicUrls.join("\n")}
    </urlset>`;
  
    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
      },
    });
  }
  