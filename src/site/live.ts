/**
 * Whether this is the public site (canter-ui.vercel.app) and not local development or a pull request's preview link.
 * The lab (/lab) and everything unpublished exist only off the public site: next.config.ts blocks their addresses, and
 * src/site/work.ts leaves them out of the navigation. `CANTER_LIVE=1` builds the public version locally.
 */
export const LIVE = process.env.VERCEL_ENV === "production" || process.env.CANTER_LIVE === "1";
