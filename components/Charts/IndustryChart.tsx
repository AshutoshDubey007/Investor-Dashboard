"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444"];

export default function IndustryChart({ data }: any) {
  const industryData = Object.values(
    data.reduce((acc: any, deal: any) => {
      acc[deal.industry] = acc[deal.industry] || {
        name: deal.industry,
        value: 0,
      };
      acc[deal.industry].value++;
      return acc;
    }, {})
  );

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={industryData} dataKey="value" nameKey="name">
          {industryData.map((_: any, index: number) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}