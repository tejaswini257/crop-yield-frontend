// src/components/ChartsComponent.jsx
import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import LineChartPart from "./chartParts/LineChart";
import BarChartPart from "./chartParts/BarChart";
import SeasonChartPart from "./chartParts/SeasonChart";
import WeatherChartPart from "./chartParts/WeatherChart";
import WeatherSummary from "./chartParts/WeatherSummary";

export default function ChartsComponent({ lineData, barData, seasonData, weatherData, weatherSummary }) {
  return (
    <div style={{ marginTop: 24 }}>
      {/* Line chart full width */}
      <Card sx={{ mb: 3 }} data-chart="true">
        <CardContent>
          <Typography variant="h6">Yield Trend (Last 5 years)</Typography>
          {lineData ? <LineChartPart data={lineData} /> : <Typography color="text.secondary">No trend data</Typography>}
        </CardContent>
      </Card>

      {/* Two charts in one row: Bar + Season */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card data-chart="true">
            <CardContent>
              <Typography variant="h6">Crop Comparison</Typography>
              {barData ? <BarChartPart data={barData} /> : <Typography color="text.secondary">No crop comparison data</Typography>}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card data-chart="true">
            <CardContent>
              <Typography variant="h6">Seasonal Average</Typography>
              {seasonData ? <SeasonChartPart data={seasonData} /> : <Typography color="text.secondary">No season data</Typography>}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Weather summary + chart */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6">Weather — Today</Typography>
          {weatherSummary ? <WeatherSummary data={weatherSummary} /> : <Typography color="text.secondary">No weather summary</Typography>}
          {weatherData ? <WeatherChartPart data={weatherData} /> : <Typography color="text.secondary">No weather chart</Typography>}
        </CardContent>
      </Card>
    </div>
  );
}
