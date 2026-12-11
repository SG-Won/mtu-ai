import styles from "./SegmentedToggle.module.css";

interface SegmentedToggleProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export function SegmentedToggle({
  options,
  value,
  onChange,
}: SegmentedToggleProps) {
  return (
    <div className={styles.container}>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`${styles.button} ${
            value === option ? styles["button--active"] : ""
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
