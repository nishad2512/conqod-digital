import type { SVGProps } from "react";

export default function Metallictorus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="-50 -50 100 100"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      {...props}
    >
      <defs>
        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--accent))" />
          <stop offset="100%" stopColor="hsl(var(--primary))" />
        </linearGradient>
      </defs>
      <g strokeWidth="1" fill="none" stroke="url(#ringGradient)">
        <circle r="15" />
        <circle r="30" />
        <circle r="45" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 0 0"
          to="360 0 0"
          dur="40s"
          repeatCount="indefinite"
        />
      </g>
      <g strokeWidth="1" fill="none" stroke="url(#ringGradient)">
        <circle r="22.5" />
        <circle r="37.5" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="360 0 0"
          to="0 0 0"
          dur="35s"
          repeatCount="indefinite"
        />
      </g>
    </svg>
  );
}
