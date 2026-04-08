import type { ConfettiPiece } from "@/types/birthday";

interface ConfettiProps {
  pieces: ConfettiPiece[];
}

function StarShape({ size, color }: { size: number; color: string }) {
  const s = size;
  const points = Array.from({ length: 5 }, (_, i) => {
    const outerAngle = ((i * 72 - 90) * Math.PI) / 180;
    const innerAngle = ((i * 72 + 36 - 90) * Math.PI) / 180;
    const outer = `${(s + s * Math.cos(outerAngle)).toFixed(1)},${(s + s * Math.sin(outerAngle)).toFixed(1)}`;
    const inner = `${(s + s * 0.4 * Math.cos(innerAngle)).toFixed(1)},${(s + s * 0.4 * Math.sin(innerAngle)).toFixed(1)}`;
    return `${outer} ${inner}`;
  }).join(" ");

  return (
    <svg
      role="img"
      width={s * 2}
      height={s * 2}
      viewBox={`0 0 ${s * 2} ${s * 2}`}
      style={{ display: "block" }}
    >
      <title>confetti star</title>
      <polygon points={points} fill={color} />
    </svg>
  );
}

export function Confetti({ pieces }: ConfettiProps) {
  if (pieces.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 100 }}
      aria-hidden="true"
    >
      {pieces.map((piece) => (
        <div
          key={piece.id}
          style={
            {
              position: "absolute",
              left: `${piece.x}%`,
              top: "-20px",
              "--tx": `${piece.txPx}px`,
              "--ty": `${piece.tyPx}px`,
              animationName: "confetti-burst",
              animationDuration: `${piece.duration}s`,
              animationTimingFunction: "ease-out",
              animationFillMode: "forwards",
              animationDelay: `${piece.delay}s`,
            } as React.CSSProperties
          }
        >
          {piece.shape === "circle" ? (
            <div
              style={{
                width: piece.size,
                height: piece.size,
                borderRadius: "50%",
                backgroundColor: piece.color,
              }}
            />
          ) : piece.shape === "star" ? (
            <StarShape size={piece.size / 2} color={piece.color} />
          ) : (
            <div
              style={{
                width: piece.size * 0.6,
                height: piece.size * 1.4,
                backgroundColor: piece.color,
                borderRadius: "2px",
                transform: `rotate(${piece.txDeg}deg)`,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
