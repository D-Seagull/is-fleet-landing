/* eslint-disable @next/next/no-img-element -- a static wordmark; next/image adds nothing here */
import { cx } from "@/lib/cx";
import { CHRISTMAS, LOGO } from "@/lib/season";
import styles from "./Logo.module.css";

export function Logo({ href, label, small }: { href: string; label: string; small?: boolean }) {
  return (
    <a href={href} className={cx(styles.logo, small && styles.small, CHRISTMAS && styles.ny)} aria-label={label}>
      <img src={LOGO.src} alt="" width={LOGO.width} height={LOGO.height} />
    </a>
  );
}
