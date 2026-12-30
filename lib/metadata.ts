import type { Metadata } from 'next';

export const SITE_NAME = 'Kalamos Technologies';
export const SITE_URL = 'https://kalamos.tech';

export const OG_IMAGE = {
  url: '/images/og-image.png',
  width: 1206,
  height: 602,
  alt: SITE_NAME,
};

type PageMetadataInput = {
  /** Short page name; the root layout's title template adds the site name. */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/consulting". */
  path: string;
  keywords?: string[];
  ogDescription?: string;
  twitterDescription?: string;
  twitterCreator?: string;
};

/**
 * Builds the metadata of one page. Next.js replaces `openGraph` and `twitter`
 * wholesale instead of merging them with the root layout's, so each page
 * needs the complete objects.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  ogDescription,
  twitterDescription,
  twitterCreator,
}: PageMetadataInput): Metadata {
  const fullTitle = `${SITE_NAME} | ${title}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: ogDescription ?? description,
      url: path,
      siteName: SITE_NAME,
      images: [OG_IMAGE],
      locale: 'en_CA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: twitterDescription ?? description,
      images: [OG_IMAGE.url],
      creator: twitterCreator,
    },
  };
}
