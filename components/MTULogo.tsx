interface MTULogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export function MTULogo({ size = "medium", className = "" }: MTULogoProps) {
  const sizeMap = {
    small: "14px",
    medium: "16px",
    large: "20px",
  };

  const fontSize = sizeMap[size];

  return (
    <div
      className={className}
      style={{
        fontSize,
        fontWeight: 600,
        color: "#3E1A50",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: "auto",
      }}
    >
      감신 AI
    </div>
  );
}
