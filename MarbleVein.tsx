export default function MarbleVein({ className = "", flipped = false }: { className?: string; flipped?: boolean }) {
  return (
    <svg
      viewBox="0 0 600 40"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flipped ? { transform: "scaleY(-1)" } : undefined}
    >
      <path
        d="M0 20 C 80 5, 120 35, 200 18 S 320 2, 380 22 S 500 36, 600 14"
        fill="none"
        stroke="#B08D57"
        strokeWidth="1.25"
        strokeDasharray="1000"
        strokeDashoffset="1000"
        className="animate-vein"
      />
    </svg>
  );
}
