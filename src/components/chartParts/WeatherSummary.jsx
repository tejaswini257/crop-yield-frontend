// src/components/chartParts/WeatherSummary.jsx
import React from "react";
import { Box, Typography } from "@mui/material";
export default function WeatherSummary({ data }) {
  if (!data) return null;
  return (
    <Box sx={{ display:"flex", gap:2, my:1 }}>
      <Typography>🌡 {data.temp}°C</Typography>
      <Typography>💧 {data.humidity}%</Typography>
      <Typography>🌬 {data.wind} m/s</Typography>
    </Box>
  );
}
