interface MTULogoProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export function MTULogo({ size = "medium", className = "" }: MTULogoProps) {
  const sizeMap = {
    small: "90px",
    medium: "180px",
    large: "220px",
  };

  const width = sizeMap[size];

  return (
    <img
      src="/mtu-logo.svg"
      alt="감신 AI 로고"
      className={className}
      style={{
        width,
        height: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    />
  );
}
