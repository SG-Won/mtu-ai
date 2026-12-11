import styles from "./Chip.module.css";

interface ChipProps {
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "default" | "category";
}

export function Chip({
  selected = false,
  onClick,
  children,
  variant = "default",
}: ChipProps) {
  if (variant === "category") {
    // Category chips (경건, 실천, 학문)
    return (
      <span
        className={`${styles.chipCategory} ${
          selected ? styles["chipCategory--selected"] : ""
        }`}
        onClick={onClick}
      >
        {children}
      </span>
    );
  }

  // Default chips (필터, 예시)
  return (
    <button
      className={`${styles.chip} ${selected ? styles["chip--selected"] : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
