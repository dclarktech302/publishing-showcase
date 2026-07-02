"use client";

import { useMemo, useState } from "react";

import type { MonthlyStreamPoint } from "@/lib/types";
import { formatCurrency, formatMonthShort } from "@/lib/format";

const WIDTH = 700;
const HEIGHT = 260;
const PAD_LEFT = 48;
const PAD_RIGHT = 12;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;
const BAR_RADIUS = 4;

function niceMax(value: number): number {
  const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
  const normalized = value / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}

function roundedTopBarPath(x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, Math.max(height, 0));
  if (height <= 0) return "";
  return `M${x},${y + height} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + width - r},${y} Q${x + width},${y} ${x + width},${y + r} L${x + width},${y + height} Z`;
}

export function RevenueChart({ data }: { data: MonthlyStreamPoint[] }) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const plotWidth = WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = HEIGHT - PAD_TOP - PAD_BOTTOM;
  const maxRevenue = useMemo(
    () => niceMax(Math.max(...data.map((d) => d.revenue)) * 1.1),
    [data],
  );

  const slot = plotWidth / data.length;
  const barWidth = Math.min(28, slot * 0.55);
  const ticks = [0, 0.5, 1].map((f) => Math.round(maxRevenue * f));

  const yFor = (value: number) => PAD_TOP + plotHeight - (value / maxRevenue) * plotHeight;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full"
        role="img"
        aria-label="Monthly revenue over the trailing twelve months"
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
              {formatCurrency(tick)}
            </text>
          </g>
        ))}

        {data.map((d, i) => {
          const cx = PAD_LEFT + slot * i + slot / 2;
          const barHeight = (d.revenue / maxRevenue) * plotHeight;
          const y = PAD_TOP + plotHeight - barHeight;
          const isHovered = hoverIndex === i;

          return (
            <g key={d.month}>
              <rect
                x={cx - slot / 2}
                y={PAD_TOP}
                width={slot}
                height={plotHeight}
                fill="transparent"
                onPointerEnter={() => setHoverIndex(i)}
                onPointerLeave={() => setHoverIndex(null)}
              />
              <path
                d={roundedTopBarPath(cx - barWidth / 2, y, barWidth, barHeight, BAR_RADIUS)}
                fill="var(--secondary)"
                opacity={isHovered ? 1 : 0.85}
                className="pointer-events-none transition-opacity"
              />
              <text
                x={cx}
                y={HEIGHT - 8}
                textAnchor="middle"
                className="fill-muted-foreground"
                fontSize={11}
              >
                {i % 2 === 0 ? formatMonthShort(d.month) : ""}
              </text>
            </g>
          );
        })}
      </svg>

      {hoverIndex !== null ? (
        <div
          className="pointer-events-none absolute top-1 rounded-xl bg-foreground px-3 py-2 text-background shadow-soft-lg"
          style={{
            left: `${((PAD_LEFT + slot * hoverIndex + slot / 2) / WIDTH) * 100}%`,
            transform:
              PAD_LEFT + slot * hoverIndex > WIDTH - 160 ? "translateX(-100%)" : "translateX(-10%)",
          }}
        >
          <p className="text-xs font-medium opacity-70">
            {formatMonthShort(data[hoverIndex].month)} {data[hoverIndex].month.slice(0, 4)}
          </p>
          <p className="text-sm font-semibold">{formatCurrency(data[hoverIndex].revenue)}</p>
        </div>
      ) : null}
    </div>
  );
}
