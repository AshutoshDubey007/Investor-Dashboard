"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ROIChart({ data }: any) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="company" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="roi" stroke="#4f46e5" />
      </LineChart>
    </ResponsiveContainer>
  );
}