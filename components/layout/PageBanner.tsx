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
        viewBox="0 0 50.4842 50.4842"
        fill="none"
      >
        {/* Logo circular elements with same styling */}
        <circle cx="25.2423" cy="25.2434" r="25.2408" stroke="currentColor" strokeWidth="1" opacity="0.15" />
        <circle cx="25.2423" cy="25.2423" r="24.0655" stroke="currentColor" strokeWidth="1" opacity="0.1" />
        <circle cx="25.2423" cy="25.2423" r="20" fill="currentColor" opacity="0.08" />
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
