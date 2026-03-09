import React from 'react';
import { Dimensions } from 'react-native';
import Svg, { Defs, Line, Path, Polyline, Rect, Stop, LinearGradient as SvgGradient, Text as SvgText } from 'react-native-svg';

const { width: W } = Dimensions.get('window');
export const CHART_W = W - 48;
export const CHART_H = 160;

export function LineChart({ data, color = '#2563EB' }: { data: { label: string; pct: number }[], color?: string }) {
  const padL = 16, padR = 16, padT = 16, padB = 36;
  const w = CHART_W - padL - padR;
  const h = CHART_H - padT - padB;
  const step = w / (data.length - 1);
  const pts = data.map((d, i) => ({ x: padL + i * step, y: padT + h - (d.pct / 100) * h }));
  const points = pts.map(p => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${pts[0].x},${padT + h} ${points} ${pts[pts.length - 1].x},${padT + h}`;
  let smoothPath = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const cp1x = pts[i-1].x + (pts[i].x - pts[i-1].x) / 2;
    smoothPath += ` C ${cp1x} ${pts[i-1].y}, ${cp1x} ${pts[i].y}, ${pts[i].x} ${pts[i].y}`;
  }
  return (
    <Svg width={CHART_W} height={CHART_H}>
      <Defs>
        <SvgGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0.35" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </SvgGradient>
      </Defs>
      {[0,25,50,75,100].map(v => (
        <Line key={v} x1={padL} y1={padT+h-(v/100)*h} x2={CHART_W-padR} y2={padT+h-(v/100)*h} stroke="#1E293B" strokeWidth="1" strokeDasharray={v===0?"0":"4,4"} />
      ))}
      <Polyline points={areaPoints} fill="url(#lineGrad)" stroke="none" />
      <Path d={smoothPath} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {pts.map((p, i) => (
        <React.Fragment key={i}>
          <Rect x={p.x-5} y={p.y-5} width="10" height="10" rx="5" fill="#0A0F1E" stroke={color} strokeWidth="2.5" />
          <SvgText x={p.x} y={CHART_H-10} fill="#475569" fontSize="11" textAnchor="middle">{data[i].label}</SvgText>
          <SvgText x={p.x} y={p.y-12} fill={color} fontSize="10" textAnchor="middle" fontWeight="700">{data[i].pct}%</SvgText>
        </React.Fragment>
      ))}
    </Svg>
  );
}
