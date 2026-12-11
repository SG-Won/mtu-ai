import { AlertCircle, Info } from "lucide-react";
import styles from "./Notice.module.css";

interface NoticeProps {
  variant: "info" | "warning";
  title?: string;
  children: React.ReactNode;
}

export function Notice({ variant, title, children }: NoticeProps) {
  const isWarning = variant === "warning";
  const icon = isWarning ? (
    <AlertCircle size={18} style={{ flex: "none" }} />
  ) : (
    <Info size={18} style={{ flex: "none" }} />
  );

  return (
    <div className={`${styles.notice} ${styles[`notice--${variant}`]}`}>
      <div className={styles.iconWrapper}>{icon}</div>
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.description}>{children}</div>
      </div>
    </div>
  );
}
