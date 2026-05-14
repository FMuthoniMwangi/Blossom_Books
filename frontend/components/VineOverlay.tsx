/* Decorative botanical vine rendered as an SVG overlay.
   Pass a viewBox size that matches the container it sits inside. */

type VineProps = {
  className?: string;
  color?: "light" | "dark";
};

export default function VineOverlay({ className = "", color = "dark" }: VineProps) {
  const stroke = color === "light" ? "#a8e6c0" : "#4a7c5a";
  const opacity = color === "light" ? 0.13 : 0.07;

  return (
    <svg
      className={`vine-overlay ${className}`}
      viewBox="0 0 680 700"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      /* Left side vine climbing up */
      <g opacity={opacity} stroke={stroke} strokeWidth="2" fill="none">
        <path d="M0,600 C30,555 35,510 60,468 C85,426 115,410 125,368 C135,326 118,288 135,248 C152,208 180,195 188,155" />
        <path d="M60,468 C44,480 28,486 20,502 C12,518 18,536 6,550" />
        <path d="M60,468 C76,455 90,444 92,425 C94,406 80,390 88,372" />
        <path d="M125,368 C108,378 94,386 90,404" />
        <path d="M125,368 C142,356 155,344 154,324" />
        <ellipse cx="62" cy="465" rx="9" ry="5" transform="rotate(-20 62 465)" opacity="0.9" />
        <ellipse cx="36" cy="494" rx="7" ry="4" transform="rotate(35 36 494)" opacity="0.8" />
        <ellipse cx="86" cy="436" rx="8" ry="5" transform="rotate(-10 86 436)" opacity="0.8" />
        <ellipse cx="128" cy="364" rx="9" ry="5" transform="rotate(15 128 364)" opacity="0.9" />
        <ellipse cx="152" cy="336" rx="8" ry="5" transform="rotate(20 152 336)" opacity="0.8" />
      </g>

      /* Right side vine */
      <g opacity={opacity * 0.85} stroke={stroke} strokeWidth="2" fill="none">
        <path d="M680,500 C650,458 645,415 618,375 C591,335 562,322 552,282 C542,242 558,205 544,168" />
        <path d="M618,375 C634,362 650,355 656,338 C662,321 652,302 662,285" />
        <path d="M618,375 C602,388 588,398 586,418 C584,438 598,454 590,472" />
        <ellipse cx="620" cy="372" rx="9" ry="5" transform="rotate(25 620 372)" opacity="0.9" />
        <ellipse cx="648" cy="346" rx="7" ry="4" transform="rotate(-15 648 346)" opacity="0.8" />
        <ellipse cx="592" cy="404" rx="8" ry="5" transform="rotate(10 592 404)" opacity="0.8" />
      </g>
    </svg>
  );
}
