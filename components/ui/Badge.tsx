import React from "react";
import styles from "./Badge.module.css";

interface BadgeProps {
  variant?: "default" | "success" | "warning" | "primary" | "primaryDeep";
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  dot = false,
  children,
  className = "",
}: BadgeProps) {
  const classNames = `${styles.badge} ${styles[`badge--${variant}`]} ${
    dot ? styles["badge--dot"] : ""
  } ${className}`;

  return <span className={classNames}>{children}</span>;
}
