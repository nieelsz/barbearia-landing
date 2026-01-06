import type { SVGProps } from 'react';

export function BarberPoleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="4" r="2" fill="currentColor" />
      <circle cx="12" cy="20" r="2" fill="currentColor" />
      <path d="M12 6V18" stroke="currentColor" />
      <path d="M9 7l-1.5 10" stroke="#D4AF37" />
      <path d="M12 7l-1.5 10" stroke="#D4AF37" />
      <path d="M15 7l-1.5 10" stroke="#D4AF37" />
      <path d="M9 9l-1.5 10" stroke="white" />
      <path d="M12 9l-1.5 10" stroke="white" />
      <path d="M15 9l-1.5 10" stroke="white" />
    </svg>
  );
}
