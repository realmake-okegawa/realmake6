// Redirects and pages that nominate another canonical URL do not belong in a sitemap.
export function sitemapExclusionReason(html, pageUrl) {
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(([tag]) => {
    const attributes = {};
    for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4];
    }
    return attributes;
  });
  if (tags.some((tag) => /^(robots|googlebot)$/i.test(tag.name || '') && /\bnoindex\b/i.test(tag.content || ''))) return 'noindex';
  if (tags.some((tag) => /^refresh$/i.test(tag['http-equiv'] || ''))) return 'meta refresh redirect';
  const canonicals = tags.filter((tag) => /(?:^|\s)canonical(?:\s|$)/i.test(tag.rel || ''));
  if (canonicals.length > 1) return 'multiple canonical URLs';
  if (canonicals.length) {
    try {
      if (new URL(canonicals[0].href, pageUrl).href !== pageUrl) return 'canonical points to another URL';
    } catch { return 'invalid canonical URL'; }
  }
  return null;
}
