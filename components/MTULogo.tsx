interface MTULogoProps {
  size?: number;
  className?: string;
}

export function MTULogo({ size = 32, className = "" }: MTULogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width={size}
      height={size}
      className={className}
    >
      <circle cx="24" cy="24" r="22" stroke="#3E1A50" strokeWidth="2" />
      <circle cx="24" cy="24" r="18" stroke="#3E1A50" strokeWidth="1" opacity="0.5" />
      <line x1="24" y1="10" x2="24" y2="38" stroke="#3E1A50" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="24" x2="36" y2="24" stroke="#3E1A50" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="24" r="3" fill="#3E1A50" />
      <circle cx="24" cy="8" r="1.5" fill="#3E1A50" opacity="0.7" />
      <circle cx="40" cy="24" r="1.5" fill="#3E1A50" opacity="0.7" />
      <circle cx="24" cy="40" r="1.5" fill="#3E1A50" opacity="0.7" />
      <circle cx="8" cy="24" r="1.5" fill="#3E1A50" opacity="0.7" />
    </svg>
  );
}
