import { TEAM_MEMBERS } from '../data/team-profiles';
import { SITE, type Locale } from '../site.config';

export interface StructuredArticle {
  headline: string;
  author: string;
  datePublished?: string;
  imagePath?: string;
  breadcrumbs: Array<{ name: string; path: string }>;
}

interface PageMetadata {
  title: string;
  description: string;
  locale: Locale;
  canonicalUrl: URL;
  rootUrl: URL;
  websiteHome: boolean;
  article?: StructuredArticle;
}

function nameWithoutCredentials(name: string): string {
  return name.replace(/\s+(?:MD(?:,\s*MSc)?|MSc)$/u, '').trim();
}

function confirmedAuthor(name: string) {
  const clean = nameWithoutCredentials(name);
  const member = TEAM_MEMBERS.find((candidate) =>
    candidate.confirmed && candidate.publicProfileApproved &&
    Object.values(candidate.name).some((value) => nameWithoutCredentials(value) === clean),
  );
  return member ? { '@type': 'Person', name: clean } : undefined;
}

export function buildStructuredData({ title, description, locale, canonicalUrl, rootUrl, websiteHome, article }: PageMetadata): string {
  const canonical = canonicalUrl.href;
  const websiteId = new URL('#website', rootUrl).href;
  const pageId = new URL('#webpage', canonicalUrl).href;
  const graph: Record<string, unknown>[] = [];
  if (websiteHome) {
    graph.push({ '@type': 'WebSite', '@id': websiteId, url: rootUrl.href, name: SITE.name });
  }
  const webpage: Record<string, unknown> = {
    '@type': 'WebPage', '@id': pageId, url: canonical,
    name: title, description, inLanguage: locale, isPartOf: { '@id': websiteId },
  };
  graph.push(webpage);

  if (article) {
    const articleId = new URL('#article', canonicalUrl).href;
    const breadcrumbId = new URL('#breadcrumb', canonicalUrl).href;
    const author = confirmedAuthor(article.author);
    const image = article.imagePath ? new URL(article.imagePath, rootUrl) : undefined;
    const localImage = image?.origin === rootUrl.origin && image.pathname.startsWith(rootUrl.pathname)
      ? image.href : undefined;
    graph.push({
      '@type': 'Article', '@id': articleId, mainEntityOfPage: { '@id': pageId },
      url: canonical, headline: article.headline, description, inLanguage: locale,
      ...(author ? { author } : {}),
      ...(article.datePublished ? { datePublished: article.datePublished } : {}),
      ...(localImage ? { image: localImage } : {}),
    });
    const crumbs = [
      ...article.breadcrumbs.map(({ name, path }) => ({ name, item: new URL(path, rootUrl).href })),
      { name: article.headline, item: canonical },
    ];
    graph.push({
      '@type': 'BreadcrumbList', '@id': breadcrumbId,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, ...crumb,
      })),
    });
    webpage.mainEntity = { '@id': articleId };
    webpage.breadcrumb = { '@id': breadcrumbId };
  }
  // Serialize for an HTML script data block. Content cannot terminate the script.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
