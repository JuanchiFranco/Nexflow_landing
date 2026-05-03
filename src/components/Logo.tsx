export function Logo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* N shape abstract */}
      <path 
        d="M6 26V6L20 20V6" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      {/* Flow arrow/line */}
      <path 
        d="M12 26H26" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <circle cx="26" cy="26" r="3" fill="currentColor" />
      <circle cx="6" cy="6" r="3" fill="currentColor" />
      <circle cx="20" cy="6" r="3" fill="currentColor" />
    </svg>
  );
}
