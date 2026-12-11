import Link from "next/link";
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
  const categoryClassMap = {
    경건: styles["categoryBadge--piety"],
    실천: styles["categoryBadge--practice"],
    학문: styles["categoryBadge--scholarship"],
  };

  return (
    <div className={styles.banner}>
      {/* Decorative circles and cross */}
      <svg
        className={styles.decorativeIcon}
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
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadcrumbLink}>
            홈
          </Link>
          {" / "}
          <span>{pageName}</span>
        </div>

        {/* Title & Category */}
        <div className={styles.titleSection}>
          <div className={styles.titleContainer}>
            <h1 className={styles.title}>{title}</h1>
            {category && (
              <span className={`${styles.categoryBadge} ${categoryClassMap[category]}`}>
                {category}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  );
}
