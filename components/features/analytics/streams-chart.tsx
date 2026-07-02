"use client";

import { useMemo, useRef, useState } from "react";

import type { MonthlyStreamPoint } from "@/lib/types";
import { formatCompactNumber, formatMonthShort } from "@/lib/format";

const WIDTH = 700;
const HEIGHT = 260;
const PAD_LEFT = 44;
const PAD_RIGHT = 12;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;

function niceMax(value: number): number {
  const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
  const normalized = value / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}

export function StreamsChart({ data }: { data: MonthlyStreamPoint[] }) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const plotWidth = WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = HEIGHT - PAD_TOP - PAD_BOTTOM;
  const maxStreams = useMemo(
    () => niceMax(Math.max(...data.map((d) => d.streams)) * 1.08),
    [data],
  );

  const xFor = (index: number) => PAD_LEFT + (index / (data.length - 1)) * plotWidth;
  const yFor = (value: number) => PAD_TOP + plotHeight - (value / maxStreams) * plotHeight;

  const linePath = data
    .map((d, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yFor(d.streams)}`)
    .join(" ");
  const areaPath = `${linePath} L${xFor(data.length - 1)},${PAD_TOP + plotHeight} L${xFor(0)},${PAD_TOP + plotHeight} Z`;

  const ticks = [0, 0.5, 1].map((f) => Math.round(maxStreams * f));

  function handleMove(e: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relativeX = ((e.clientX - rect.left) / rect.width) * WIDTH;
    const ratio = (relativeX - PAD_LEFT) / plotWidth;
    const index = Math.round(ratio * (data.length - 1));
    setHoverIndex(Math.min(data.length - 1, Math.max(0, index)));
  }

  const hovered = hoverIndex !== null ? data[hoverIndex] : null;
  const tooltipX = hoverIndex !== null ? xFor(hoverIndex) : 0;
  const tooltipOnRight = tooltipX > WIDTH - 160;

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full"
        onPointerMove={handleMove}
        onPointerLeave={() => setHoverIndex(null)}
        role="img"
        aria-label="Monthly streams over the trailing twelve months"
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={PAD_LEFT}
              x2={WIDTH - PAD_RIGHT}
              y1={yFor(tick)}
              y2={yFor(tick)}
              stroke="var(--border)"
              strokeWidth={1}
            />
            <text
              x={PAD_LEFT - 10}
              y={yFor(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              className="fill-muted-foreground"
              fontSize={11}
            >
              {formatCompactNumber(tick)}
            </text>
          </g>
        ))}

        {data.map((d, i) =>
          i % 2 === 0 ? (
            <text
              key={d.month}
              x={xFor(i)}
              y={HEIGHT - 8}
              textAnchor="middle"
              className="fill-muted-foreground"
              fontSize={11}
            >
              {formatMonthShort(d.month)}
            </text>
          ) : null,
        )}

        <path d={areaPath} fill="var(--primary)" opacity={0.1} />
        <path d={linePath} fill="none" stroke="var(--primary)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />

        {hoverIndex !== null ? (
          <line
            x1={xFor(hoverIndex)}
            x2={xFor(hoverIndex)}
            y1={PAD_TOP}
            y2={PAD_TOP + plotHeight}
            stroke="var(--border)"
            strokeWidth={1}
          />
        ) : null}

        {data.map((d, i) => (
          <circle
            key={d.month}
            cx={xFor(i)}
            cy={yFor(d.streams)}
            r={hoverIndex === i ? 5 : 4}
            fill="var(--primary)"
            stroke="var(--card)"
            strokeWidth={2}
            opacity={hoverIndex === null || hoverIndex === i ? 1 : 0.35}
          />
        ))}
      </svg>

      {hovered ? (
        <div
          className="pointer-events-none absolute top-1 rounded-xl bg-foreground px-3 py-2 text-background shadow-soft-lg"
          style={{
            left: `${(tooltipX / WIDTH) * 100}%`,
            transform: tooltipOnRight ? "translateX(-100%)" : "translateX(0)",
          }}
        >
          <p className="text-xs font-medium opacity-70">{formatMonthShort(hovered.month)} {hovered.month.slice(0, 4)}</p>
          <p className="text-sm font-semibold">{formatCompactNumber(hovered.streams)} streams</p>
        </div>
      ) : null}
    </div>
  );
}
