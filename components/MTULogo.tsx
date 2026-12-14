'use client';

import styles from "./MTULogo.module.css";

interface MTULogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export function MTULogo({ size = "medium", className = "" }: MTULogoProps) {
  const sizeClass = styles[size] || styles.medium;

  return (
    <img
      src="/mtu-logo-full.png"
      alt="감신 AI 로고"
      className={`${styles.logo} ${sizeClass} ${className}`}
    />
  );
}
