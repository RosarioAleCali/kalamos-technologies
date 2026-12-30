/** Where the Spoold web app lives. */
export const SPOOLD_URL = 'https://spoold.app';

/**
 * The name is a trademark of the company and is written with ™, not ®, until
 * the registration goes through.
 */
export const SPOOLD_NAME_MARKED = 'Spoold™';

type Store = {
  name: string;
  platform: string;
  /** Text of the button that links to the listing. */
  action: string;
  /** The store listing, or null until the app is published there. */
  url: string | null;
};

/**
 * The app stores. Paste a listing's URL here once it is live: the Spoold page
 * then shows a link to it in place of "Coming soon", and the text about the
 * apps here and on the About page follows.
 */
export const SPOOLD_STORES: Store[] = [
  {
    name: 'App Store',
    platform: 'iOS',
    action: 'Download on the App Store',
    url: null,
  },
  {
    name: 'Google Play',
    platform: 'Android',
    action: 'Get it on Google Play',
    url: null,
  },
];

const join = (items: string[]) => items.join(' and ');
const livePlatforms = SPOOLD_STORES.filter((store) => store.url).map((store) => store.platform);
const pendingPlatforms = SPOOLD_STORES.filter((store) => !store.url).map((store) => store.platform);

/** One sentence on where the apps stand, to follow "live on the web". */
export const SPOOLD_APPS_STATUS =
  livePlatforms.length === 0
    ? `The ${join(pendingPlatforms)} apps are on their way.`
    : pendingPlatforms.length === 0
      ? `It is also on ${join(livePlatforms)}.`
      : `It is also on ${join(livePlatforms)}, and the ${join(pendingPlatforms)} app is on its way.`;

/** Where Spoold can be used, for page descriptions. */
export const SPOOLD_AVAILABILITY =
  livePlatforms.length === 0
    ? `On the web now, coming soon to ${join(pendingPlatforms)}.`
    : pendingPlatforms.length === 0
      ? `On the web, ${join(livePlatforms)}.`
      : `On the web and ${join(livePlatforms)}, coming soon to ${join(pendingPlatforms)}.`;

export const SPOOLD_SCREENSHOTS = [
  {
    src: '/images/spoold/movie.webp',
    alt: 'A movie page in Spoold, with buttons to log it, add it to a collection, a watchlist or a list',
  },
  {
    src: '/images/spoold/collection.webp',
    alt: 'A collection in Spoold, listing movies owned on DVD and Blu-ray',
  },
  {
    src: '/images/spoold/feed.webp',
    alt: 'The Spoold feed, showing a list and reviews from people the user follows',
  },
  {
    src: '/images/spoold/tv-show.webp',
    alt: 'A TV show page in Spoold, with its rating, trailer and seasons',
  },
] as const;

export const SCREENSHOT_WIDTH = 600;
export const SCREENSHOT_HEIGHT = 1304;
