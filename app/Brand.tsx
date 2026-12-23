import Link from "next/link";
export default function Brand({ className }: { className: string }) {
  return (
    <Link href="/" aria-label="Diana Arquitecta · Inicio" className={className}>
      <svg
        width="45"
        height="42"
        viewBox="0 0 45 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 38V4H11A17 17 0 0 1 11 38ZM13 38L28 4L43 38M18 27H38" />
      </svg>
      <div>
        DIANA<small>ARQUITECTA</small>
      </div>
    </Link>
  );
}
