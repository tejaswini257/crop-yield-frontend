// src/components/chartParts/LineChart.jsx
import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function LineChart({ data }) {
  if (!data) return null;
  const chartData = { labels: data.labels, datasets: data.datasets.map((ds, idx) => ({ ...ds, borderColor: ["#1976d2","#ff9800","#4caf50"][idx%3], fill: false })) };
  return <div style={{ height: 300 }}><Line data={chartData} options={{ maintainAspectRatio:false }} /></div>;
}
