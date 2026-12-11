import Link from "next/link";
import { MTULogo } from "../MTULogo";
import styles from "./PageBanner.module.css";

interface PageBannerProps {
  pageName: string;
  title: string;
  description?: string;
  category?: "경건" | "실천" | "학문";
}

export function PageBanner({
  pageName,
  title,
  description,
  category,
}: PageBannerProps) {
  const categoryStyles = {
    경건: { color: "#157A38", bg: "#E7F6EC" },
    실천: { color: "#157A38", bg: "#E7F6EC" },
    학문: { color: "#9A5B00", bg: "#FEF3E0" },
  };

  const catStyle = category ? categoryStyles[category] : null;

  return (
    <div className={styles.banner}>
      <svg
        className={styles.svg}
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="1" />
        <circle cx="70" cy="50" r="25" stroke="currentColor" strokeWidth="1" />
        <circle cx="90" cy="20" r="15" stroke="currentColor" strokeWidth="1" />
        <line x1="60" y1="10" x2="60" y2="80" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="45" x2="90" y2="45" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className={styles.content}>
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadcrumbLink}>
            홈
          </Link>
          {" / "}
          <span>{pageName}</span>
        </div>

        <div className={styles.titleSection}>
          <div className={styles.titleContainer}>
            <h1 className={styles.title}>{title}</h1>
            {category && catStyle && (
              <span
                className={styles.category}
                style={{
                  background: catStyle.bg,
                  color: catStyle.color,
                }}
              >
                {category}
              </span>
            )}
          </div>
        </div>

        {description && (
          <p className={styles.description}>{description}</p>
        )}
      </div>
    </div>
  );
}
