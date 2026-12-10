import { theme } from "@/lib/theme";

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
    <div
      style={{
        display: "inline-flex",
        gap: "2px",
        background: theme.colors.surfaceSoft,
        padding: "2px",
        borderRadius: theme.borderRadius.md,
        border: `1px solid ${theme.colors.border}`,
      }}
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          style={{
            flex: 1,
            padding: `10px 16px`,
            borderRadius: theme.borderRadius.md,
            border: "none",
            background: value === option ? theme.colors.primary : "transparent",
            color: value === option ? theme.colors.surface : theme.colors.text,
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.2s",
            minWidth: "120px",
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
