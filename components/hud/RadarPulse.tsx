"use client";

export function RadarPulse({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      className="text-cyan"
      aria-hidden
    >
      <circle cx="20" cy="20" r="2" fill="currentColor" />
      <circle cx="20" cy="20" r="6" strokeOpacity="0.5">
        <animate
          attributeName="r"
          values="2;16"
          dur="2s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="stroke-opacity"
          values="0.9;0"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="20" cy="20" r="6" strokeOpacity="0.3">
        <animate
          attributeName="r"
          values="2;16"
          dur="2s"
          begin="1s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="stroke-opacity"
          values="0.9;0"
          dur="2s"
          begin="1s"
          repeatCount="indefinite"
        />
      </circle>
      <line x1="20" y1="20" x2="36" y2="20" strokeOpacity="0.6">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 20 20"
          to="360 20 20"
          dur="3s"
          repeatCount="indefinite"
        />
      </line>
    </svg>
  );
}
