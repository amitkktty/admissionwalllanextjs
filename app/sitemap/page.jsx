'use client';

import React, { useEffect, useState } from 'react';
import { parseStringPromise } from 'xml2js';

const HtmlSiteMap = () => {
  const [groupedUrls, setGroupedUrls] = useState({});

  useEffect(() => {
    const fetchSitemap = async () => {
      try {
        const res = await fetch('/sitemap.xml');
        const xmlText = await res.text();
        const parsed = await parseStringPromise(xmlText);
        const urls = parsed.urlset.url.map((u) => u.loc[0]);

        // Group by category (first path segment)
        const grouped = urls.reduce((acc, url) => {
          const path = new URL(url).pathname;
          const segment = path.split('/')[1] || 'home'; // e.g., "courses", "colleges", or ""
          if (!acc[segment]) acc[segment] = [];
          acc[segment].push(url);
          return acc;
        }, {});

        setGroupedUrls(grouped);
      } catch (error) {
        console.error('Failed to load sitemap:', error);
      }
    };

    fetchSitemap();
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">HTML Sitemap</h1>
      {Object.keys(groupedUrls).sort().map((category) => (
        <div key={category} className="mb-6">
          <h2 className="text-xl font-semibold capitalize mb-2">
            {category === 'home' ? 'Home' : category.replace(/-/g, ' ')}
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            {groupedUrls[category].map((url, index) => (
              <li key={index}>
                <a
                  href={url}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default HtmlSiteMap;
