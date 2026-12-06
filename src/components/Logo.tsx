/* eslint-disable @next/next/no-img-element -- a static wordmark; next/image adds nothing here */
import { cx } from "@/lib/cx";
import styles from "./Logo.module.css";

/** Header / footer wordmark. The New Year one is a trimmed raster with the hat on top, so it
 *  is drawn a little taller (Logo.module.css .ny) to keep the letters the usual size. */
const LOGOS = {
  standard: { src: "/logo.svg", width: 1994, height: 324 },
  christmas: { src: "/NY/logo-ny.webp", width: 900, height: 197 },
};

export function Logo({ href, label, small, christmas }: { href: string; label: string; small?: boolean; christmas?: boolean }) {
  const logo = christmas ? LOGOS.christmas : LOGOS.standard;
  return (
    <a href={href} className={cx(styles.logo, small && styles.small, christmas && styles.ny)} aria-label={label}>
      <img src={logo.src} alt="" width={logo.width} height={logo.height} />
    </a>
  );
}
