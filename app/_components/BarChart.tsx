import React from 'react';
import { Dimensions } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';

const { width: W } = Dimensions.get('window');
export const CHART_W = W - 48;
export const CHART_H = 160;

export function BarChart({ data }: { data: { label: string; pct: number }[] }) {
  const padL = 16, padR = 16, padT = 16, padB = 36;
  const h = CHART_H - padT - padB;
  const barW = (CHART_W - padL - padR) / data.length;
  const gap = 8;
  return (
    <Svg width={CHART_W} height={CHART_H}>
      {data.map((d, i) => {
        const barH = (d.pct / 100) * h;
        const x = padL + i * barW + gap / 2;
        const y = padT + h - barH;
        const color = d.pct >= 80 ? '#EF4444' : d.pct >= 60 ? '#F59E0B' : '#2563EB';
        return (
          <React.Fragment key={i}>
            <Rect x={x} y={padT} width={barW-gap} height={h} rx="6" fill="#1E293B" />
            <Rect x={x} y={y} width={barW-gap} height={barH} rx="6" fill={color} opacity="0.9" />
            <SvgText x={x+(barW-gap)/2} y={CHART_H-10} fill="#475569" fontSize="11" textAnchor="middle">{d.label}</SvgText>
            <SvgText x={x+(barW-gap)/2} y={y-6} fill={color} fontSize="10" textAnchor="middle" fontWeight="700">{d.pct}%</SvgText>
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
