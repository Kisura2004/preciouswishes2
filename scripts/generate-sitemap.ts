import { writeSitemapToFile, generateSitemap } from '../src/utils/sitemapGenerator';
import { writeRobotsToFile, CORE_KEYWORD_LANDING_PAGES } from '../src/utils/robotsGenerator';

async function main() {
  console.log('🔍 Scanning active routes from src/App.tsx for Sitemap & Robots...');
  const startTime = Date.now();

  try {
    // 1. Generate & persist sitemap.xml
    const sitemapResult = generateSitemap({
      baseUrl: 'https://preciouswishes.com'
    });
    const writeSitemapResult = await writeSitemapToFile();

    // 2. Generate & persist robots.txt
    const writeRobotsResult = await writeRobotsToFile(undefined, {
      baseUrl: 'https://preciouswishes.com'
    });

    const duration = Date.now() - startTime;

    console.log(`✅ SEO crawling files generated successfully in ${duration}ms!`);
    console.log(`📍 Sitemap: ${writeSitemapResult.filePath} (${sitemapResult.urlCount} URLs)`);
    console.log(`📍 Robots:  ${writeRobotsResult.filePath} (${CORE_KEYWORD_LANDING_PAGES.length} prioritized keyword landing pages)`);

    // Category breakdown
    const breakdown: Record<string, number> = {};
    for (const route of sitemapResult.routes) {
      const cat = route.category || 'other';
      breakdown[cat] = (breakdown[cat] || 0) + 1;
    }

    console.log('\n📈 Route Breakdown:');
    for (const [cat, count] of Object.entries(breakdown)) {
      console.log(`   - ${cat}: ${count} URLs`);
    }

    console.log('\n🌟 Top High-Priority Keyword Landing Pages:');
    sitemapResult.routes.slice(0, 8).forEach((r) => {
      console.log(`   [${r.priority.toFixed(2)}] (${r.changefreq}) ${r.loc}`);
    });

  } catch (error) {
    console.error('❌ Failed to generate SEO crawling files:', error);
    process.exit(1);
  }
}

main();
