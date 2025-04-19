export async function getServerSideProps({ res }) {
  const baseUrl = process.env.NEXT_PUBLIC_FRONTEND_URL; // Replace with your actual domain

  const response = await fetch('http://localhost:3000/api/seo/college'); // Replace with your real API
  const json = await response.json();
  const data = json.data;

  const createSlug = (name) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const escapeXml = (str) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const urls = data.map((item) => {
    const slug = createSlug(item.name);
    return `
      <url>
        <loc>${escapeXml(`${baseUrl}/colleges/${slug}`)}</loc>
      </url>
    `;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls.join('\n')}
  </urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {}, // won't actually be used
  };
}

export default function Sitemap() {
  return null;
}
