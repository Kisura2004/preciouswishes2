export interface ArticleHeading {
  id: string;
  text: string;
}

const MONTH_MAP: Record<string, string> = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

/** Converts human dates (e.g., "November 28, 2026") to ISO YYYY-MM-DD for Schema & sitemaps. */
export function parseHumanDateToIso(dateStr?: string, fallback = '2026-11-28'): string {
  if (!dateStr) return fallback;
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

  const match = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) {
    const parsed = new Date(trimmed);
    return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString().split('T')[0];
  }

  const month = MONTH_MAP[match[1].toLowerCase()];
  if (!month) return fallback;
  const day = match[2].padStart(2, '0');
  return `${match[3]}-${month}-${day}`;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘');
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z0-9#]+;/gi, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64) || 'section';
}

/**
 * Extracts <h2> headings from article HTML for a clean Table of Contents and injects
 * deterministic anchor IDs onto every <h2> element.
 */
export function extractAndAnchorHeadings(html: string): {
  htmlWithAnchors: string;
  headings: ArticleHeading[];
} {
  const headings: ArticleHeading[] = [];
  const usedIds = new Map<string, number>();

  const htmlWithAnchors = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (full, attrs = '', inner = '') => {
    const plainText = decodeHtmlEntities(inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
    if (!plainText) return full;

    const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
    let id = existingIdMatch ? existingIdMatch[1] : slugifyHeading(plainText);

    const count = usedIds.get(id) || 0;
    usedIds.set(id, count + 1);
    if (count > 0 && !existingIdMatch) {
      id = `${id}-${count + 1}`;
    }

    const tocLabel = plainText.replace(/^\d+\.\s+/, '');
    headings.push({ id, text: tocLabel });

    if (existingIdMatch) {
      return `<h2${attrs}>${inner}</h2>`;
    }
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });

  return { htmlWithAnchors, headings };
}

/** Identifies Christmas / winter holiday articles for contextual studio CTAs. */
export function isChristmasArticle(post: { slug?: string; category?: string }): boolean {
  const text = `${post.slug || ''} ${post.category || ''}`.toLowerCase();
  return text.includes('christmas') || text.includes('holiday');
}

/** Returns the best matching template category or wishes hub for a blog post. */
export function getMatchingOccasionLink(post: { slug?: string; category?: string }): { href: string; label: string } {
  const text = `${post.slug || ''} ${post.category || ''}`.toLowerCase();
  if (text.includes('birthday')) return { href: '/templates/birthday', label: 'Browse Birthday Cards' };
  if (text.includes('wedding') || text.includes('anniversary') || text.includes('girlfriend')) {
    return { href: '/templates/anniversary', label: 'Browse Anniversary & Romance Cards' };
  }
  if (text.includes('sympathy') || text.includes('get-well') || text.includes('support')) {
    return { href: '/templates/get-well', label: 'Browse Get Well Cards' };
  }
  if (text.includes('congratulation') || text.includes('graduation')) {
    return { href: '/templates/congratulations', label: 'Browse Congratulations Cards' };
  }
  if (text.includes('workplace') || text.includes('corporate') || text.includes('thank')) {
    return { href: '/templates/thank-you', label: 'Browse Thank You Cards' };
  }
  if (text.includes('new-year') || text.includes('holiday') || text.includes('christmas')) {
    return { href: '/templates/holidays', label: 'Browse Holiday & Seasonal Cards' };
  }
  if (text.includes('good-luck')) return { href: '/templates/good-luck', label: 'Browse Good Luck Cards' };
  return { href: '/wishes', label: 'Browse Wishes Library' };
}
