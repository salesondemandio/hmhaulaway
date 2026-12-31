// True when this build is the public site. Anything else (a preview, a local test) is hidden from Google.
// Two independent signals, so one missing setting can never hide the live site:
// the PUBLIC_LIVE setting, or Vercel reporting a production build.
export const live = import.meta.env.PUBLIC_LIVE === 'true' || process.env.VERCEL_ENV === 'production';
