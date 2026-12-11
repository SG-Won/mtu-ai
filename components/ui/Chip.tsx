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
    return (
      <span
        className={`${styles.chipCategory} ${selected ? styles.selected : ""}`}
        onClick={onClick}
      >
        {children}
      </span>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${styles.chipDefault} ${selected ? styles.selected : ""}`}
    >
      {children}
    </button>
  );
}
