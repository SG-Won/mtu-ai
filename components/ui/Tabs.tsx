import { theme } from "@/lib/theme";

interface TabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  return (
    <div
      role="tablist"
      style={{
        display: "flex",
        gap: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border}`,
        overflowX: "auto",
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={activeTab === tab}
          onClick={() => onTabChange(tab)}
          style={{
            padding: `12px 0`,
            background: "none",
            border: "none",
            borderBottom: activeTab === tab ? `2px solid ${theme.colors.primary}` : "none",
            color: activeTab === tab ? theme.colors.primary : theme.colors.textMuted,
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
