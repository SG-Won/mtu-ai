import { AlertCircle, Info } from "lucide-react";
import { theme } from "@/lib/theme";
import styles from "./Notice.module.css";

interface NoticeProps {
  variant: "info" | "warning";
  title?: string;
  children: React.ReactNode;
}

export function Notice({ variant, title, children }: NoticeProps) {
  const isWarning = variant === "warning";
  const iconColor = isWarning ? theme.colors.warning : theme.colors.primary;
  const icon = isWarning ? (
    <AlertCircle size={18} style={{ color: iconColor, flex: "none" }} />
  ) : (
    <Info size={18} style={{ color: iconColor, flex: "none" }} />
  );

  return (
    <div className={`${styles.container} ${isWarning ? styles.warning : ""}`}>
      <div className={styles.iconWrapper}>{icon}</div>
      <div>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
