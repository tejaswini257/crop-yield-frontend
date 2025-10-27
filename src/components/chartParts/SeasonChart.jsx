// src/components/chartParts/SeasonChart.jsx
import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function SeasonChart({ data }) {
  if (!data) return null;
  const labels = data.labels;
  const values = data.datasets?.[0]?.data || [];
  const chartData = { labels, datasets: [{ data: values, backgroundColor: ["#1976d2","#00c49f","#ffbb28","#ff8042"] }]};
  return <div style={{ height: 260 }}><Doughnut data={chartData} options={{ maintainAspectRatio:false }} /></div>;
}
