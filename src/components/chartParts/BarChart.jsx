// src/components/chartParts/BarChart.jsx
import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function BarChart({ data }) {
  if (!data) return null;
  const chartData = { labels: data.labels, datasets: data.datasets.map((ds, idx) => ({ ...ds, backgroundColor: ["rgba(25,118,210,0.6)","rgba(255,152,0,0.6)","rgba(76,175,80,0.6)"][idx%3] })) };
  return <div style={{ height: 300 }}><Bar data={chartData} options={{ maintainAspectRatio:false }} /></div>;
}
