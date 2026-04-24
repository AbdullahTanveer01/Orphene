"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { reportSeries, trendSeries } from "@/lib/mock-data";

export function TrendChart() {
  return (
    <div className="orphene-card h-64 p-4">
      <h3 className="mb-3 text-sm font-medium">PPI Trend</h3>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={trendSeries}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff22" />
          <XAxis dataKey="time" stroke="#f4d7cd" />
          <YAxis stroke="#f4d7cd" />
          <Tooltip />
          <Line dataKey="ppi" stroke="#f39a73" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ReportChart() {
  return (
    <div className="orphene-card h-64 p-4">
      <h3 className="mb-3 text-sm font-medium">Weekly Risk Score</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={reportSeries}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff22" />
          <XAxis dataKey="day" stroke="#f4d7cd" />
          <YAxis stroke="#f4d7cd" />
          <Tooltip />
          <Bar dataKey="score" fill="#c36aa6" radius={8} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
