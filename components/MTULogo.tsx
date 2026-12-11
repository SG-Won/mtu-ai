'use client';

import { useState, useEffect } from 'react';
import styles from "./MTULogo.module.css";

interface MTULogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export function MTULogo({ size = "medium", className = "" }: MTULogoProps) {
  const sizeClass = styles[size] || styles.medium;
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    fetch('/mtu-logo.svg')
      .then(res => res.text())
      .then(content => {
        // Remove XML declaration if present
        const cleanContent = content.replace(/<\?xml[^?]*\?>/, '');
        setSvgContent(cleanContent);
      })
      .catch(err => console.error('Failed to load SVG:', err));
  }, []);

  if (!svgContent) {
    return <div className={`${styles.logo} ${sizeClass} ${className}`} />;
  }

  return (
    <div
      className={`${styles.logo} ${sizeClass} ${className}`}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
      aria-label="감신 AI 로고"
    />
  );
}
