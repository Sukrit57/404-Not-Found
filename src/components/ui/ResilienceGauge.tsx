"use client";

import { useEffect, useState } from "react";

interface ResilienceGaugeProps {
  score: number;
  size?: number;
}

export function ResilienceGauge({ score, size = 180 }: ResilienceGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 70) return { main: "#10B981", glow: "rgba(16, 185, 129, 0.3)" };
    if (s >= 40) return { main: "#F59E0B", glow: "rgba(245, 158, 11, 0.3)" };
    return { main: "#EF4444", glow: "rgba(239, 68, 68, 0.3)" };
  };

  const color = getColor(score);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={8}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color.main}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
            filter: `drop-shadow(0 0 8px ${color.glow})`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-nexa-text-primary">{animatedScore}</span>
        <span className="text-xs text-nexa-text-muted mt-1">out of 100</span>
      </div>
    </div>
  );
}
