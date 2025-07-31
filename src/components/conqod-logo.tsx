import type { SVGProps } from "react";

export default function ConqodLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="/logo.png" {...props}>
      <title>Conqod Logo</title>
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="28"
        fontWeight="slim"
        fill="hsl(var(--accent))"
        letterSpacing="0.05em"
      >
        conqod
      </text>
    </svg>
  );
}
