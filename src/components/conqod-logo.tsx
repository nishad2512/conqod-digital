import type { SVGProps } from "react";

export default function ConqodLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Conqod Logo</title>
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="hsl(var(--accent))"
        letterSpacing="0.05em"
      >
        CONQOD
      </text>
    </svg>
  );
}
