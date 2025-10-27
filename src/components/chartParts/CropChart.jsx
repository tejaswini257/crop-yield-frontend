import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from "recharts";

const CropChart = ({ data }) => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="crop" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="yield" fill="#8884d8" name="Crop Yield" />
        </BarChart>
      </ResponsiveContainer>
      <h3 style={{ textAlign: "center", marginTop: "10px" }}>Crop Yield Comparison</h3>
    </div>
  );
};

export default CropChart;
