// Holiday look: NEXT_PUBLIC_CHRISTMAS=true (see .env.example) swaps the logo, the hero and demo
// backgrounds and the favicon for the New Year versions in public/NY. Baked in at build time,
// so flipping it on Vercel needs a redeploy. Unset or anything but "true" = the usual look.
export const CHRISTMAS = process.env.NEXT_PUBLIC_CHRISTMAS === "true";

export const ICONS = CHRISTMAS
  ? { favicon: "/NY/is-fleet-new-year-favicon.ico", icon: "/NY/is-fleet-new-year-icon.png", apple: "/NY/apple-icon-NY.png" }
  : { favicon: "/favicon.ico", icon: "/icon.png", apple: "/apple-icon.png" };

/** Header / footer wordmark. The New Year one is a trimmed raster with the hat on top, so it
 *  is drawn a little taller (Logo.module.css .ny) to keep the letters the usual size. */
export const LOGO = CHRISTMAS
  ? { src: "/NY/logo-ny.webp", width: 900, height: 197 }
  : { src: "/logo.svg", width: 1994, height: 324 };
