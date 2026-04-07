"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RiskChart({ data }: any) {
  const riskData = Object.values(
    data.reduce((acc: any, deal: any) => {
      acc[deal.risk] = acc[deal.risk] || {
        risk: deal.risk,
        count: 0,
      };
      acc[deal.risk].count++;
      return acc;
    }, {})
  );

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={riskData}>
        <XAxis dataKey="risk" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#4f46e5" />
      </BarChart>
    </ResponsiveContainer>
  );
}