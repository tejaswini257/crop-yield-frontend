// src/components/chartParts/WeatherChart.jsx
import React from "react";
import { Line } from "react-chartjs-2";
export default function WeatherChart({ data }) {
  if (!data) return null;
  const chartData = { labels: data.labels, datasets: data.datasets.map((d, i) => ({ ...d, borderColor: ["#1976d2","#ff9800"][i%2], fill:false }))};
  return <div style={{ height: 260 }}><Line data={chartData} options={{ maintainAspectRatio:false }} /></div>;
}
