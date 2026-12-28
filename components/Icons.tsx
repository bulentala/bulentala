import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function BrandMark({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M8 1.5L14.75 13.5H1.25L8 1.5Z" />
    </svg>
  );
}

export function SearchIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="7.25" cy="7.25" r="4.75" />
      <path d="M10.75 10.75L14 14" />
    </svg>
  );
}

export function MenuIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M2.5 5H13.5" />
      <path d="M2.5 11H13.5" />
    </svg>
  );
}

export function CloseIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M4 4L12 12" />
      <path d="M12 4L4 12" />
    </svg>
  );
}

export function ArrowRightIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3 8H13" />
      <path d="M9 4L13 8L9 12" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M13 8H3" />
      <path d="M7 4L3 8L7 12" />
    </svg>
  );
}

export function CopyIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5V3.5C10.5 2.95 10.05 2.5 9.5 2.5H3.5C2.95 2.5 2.5 2.95 2.5 3.5V9.5C2.5 10.05 2.95 10.5 3.5 10.5H5.5" />
    </svg>
  );
}

export function CheckIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3 8.5L6.25 11.75L13 4.5" />
    </svg>
  );
}

export function MonitorIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2" y="2.75" width="12" height="8.5" rx="1.5" />
      <path d="M5.5 13.25H10.5" />
      <path d="M8 11.25V13.25" />
    </svg>
  );
}

export function SunIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.75V3" />
      <path d="M8 13V14.25" />
      <path d="M1.75 8H3" />
      <path d="M13 8H14.25" />
      <path d="M3.58 3.58L4.46 4.46" />
      <path d="M11.54 11.54L12.42 12.42" />
      <path d="M12.42 3.58L11.54 4.46" />
      <path d="M4.46 11.54L3.58 12.42" />
    </svg>
  );
}

export function MoonIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.8 9.85A5.5 5.5 0 0 1 6.15 3.2a5.5 5.5 0 1 0 6.65 6.65Z" />
    </svg>
  );
}

export function FileTextIcon({ className = 'h-3.5 w-3.5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M9.5 2H4.25C3.56 2 3 2.56 3 3.25V12.75C3 13.44 3.56 14 4.25 14H11.75C12.44 14 13 13.44 13 12.75V5.5L9.5 2Z" />
      <path d="M9.5 2V5.5H13" />
      <path d="M5.5 8.5H10.5" />
      <path d="M5.5 11H8.75" />
    </svg>
  );
}
