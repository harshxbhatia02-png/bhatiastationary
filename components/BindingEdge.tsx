"use client";

export default function BindingEdge({
  tone = "paper",
}: {
  tone?: "paper" | "navy";
}) {
  const holeFill = tone === "navy" ? "#F8F6F0" : "#0B1E3D";
  const lineStroke = tone === "navy" ? "#C9A227" : "#C9A227";
  const holes = Array.from({ length: 28 });

  return (
    <div className="binding-edge" aria-hidden="true">
      <svg viewBox="0 0 1400 28" preserveAspectRatio="none">
        <line
          x1="0"
          y1="14"
          x2="1400"
          y2="14"
          stroke={lineStroke}
          strokeWidth="1"
          strokeOpacity="0.35"
          className="stamp-ring"
        />
        {holes.map((_, i) => (
          <circle
            key={i}
            cx={25 + i * 50}
            cy="14"
            r="6"
            fill={holeFill}
            stroke={lineStroke}
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}
