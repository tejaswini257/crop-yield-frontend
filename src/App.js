// src/App.js
import React, { useState } from "react";
import { Container, Typography } from "@mui/material";
import FormComponent from "./components/FormComponent";
import ResultCard from "./components/ResultCard";
import ChartsComponent from "./components/ChartsComponent";
import MapComponent from "./components/MapComponent";
import ReportGenerator from "./components/ReportGenerator";
import DataUploadComponent from "./components/DataUploadComponent";
import api from "./api";

function App() {
  const [result, setResult] = useState(null);
  const [lineData, setLineData] = useState(null);
  const [barData, setBarData] = useState(null);
  const [seasonData, setSeasonData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [weatherSummary, setWeatherSummary] = useState(null);
  const [formData, setFormData] = useState(null);

  const handlePredict = async (pred, form) => {
    setResult(pred);
    setFormData(form);
    // fetch charts in parallel where possible
    await Promise.allSettled([
      fetchLineChartData(form),
      fetchBarChartData(form),
      fetchSeasonChartData(form),
      fetchWeatherData(form),
    ]);
  };

  // Line chart — we keep calling /predict for last 5 years (you already had this)
  const fetchLineChartData = async (form) => {
    try {
      const selectedYear = parseInt(form.Crop_Year) || new Date().getFullYear();
      const years = [];
      const yields = [];
      for (let y = selectedYear - 4; y <= selectedYear; y++) {
        const payload = { features: { ...form, Crop_Year: y } };
        const res = await api.post("/predict", payload);
        years.push(y);
        yields.push(res.data.predicted_yield || 0);
      }
      setLineData({
        labels: years,
        datasets: [{ label: `Yield Trend (${form.Crop})`, data: yields }],
      });
    } catch (err) {
      console.error("Line chart error", err);
      setLineData(null);
    }
  };

  // Crop bar chart — uses backend /bar?state=...
  const fetchBarChartData = async (form) => {
    try {
      const state = form.State_Name || form.state || "";
      const res = await api.get(`/bar`, { params: { state } });
      if (res.data && Array.isArray(res.data.crops)) {
        setBarData({
          labels: res.data.crops,
          datasets: [{ label: `Avg Yield`, data: res.data.avg_yields }],
        });
      } else {
        setBarData(null);
      }
    } catch (err) {
      console.error("Bar chart error", err);
      setBarData(null);
    }
  };

  // Season chart — uses backend /season?state=...
  const fetchSeasonChartData = async (form) => {
    try {
      const state = form.State_Name || form.state || "";
      const res = await api.get(`/season`, { params: { state } });
      if (res.data && Array.isArray(res.data.seasons)) {
        setSeasonData({
          labels: res.data.seasons,
          datasets: [{ label: `Avg Yield by Season`, data: res.data.avg_yields }],
        });
      } else {
        setSeasonData(null);
      }
    } catch (err) {
      console.error("Season chart error", err);
      setSeasonData(null);
    }
  };

  // Weather — uses backend /weather?city=...
  const fetchWeatherData = async (form) => {
    try {
      const city = form.District_Name || form.district || "Nagpur";
      const res = await api.get(`/weather`, { params: { city } });
      if (res.data && res.data.hours) {
        setWeatherData({
          labels: res.data.hours,
          datasets: [{ label: "Temperature (°C)", data: res.data.temps }],
        });
        setWeatherSummary(res.data.summary || null);
      } else {
        setWeatherData(null);
        setWeatherSummary(null);
      }
    } catch (err) {
      console.error("Weather fetch error", err);
      setWeatherData(null);
      setWeatherSummary(null);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 3 }}>
      <Typography variant="h4" gutterBottom>🌾 Crop Yield Prediction Dashboard</Typography>

      <DataUploadComponent />
      <FormComponent onPredict={handlePredict} />
      <ResultCard result={result} />

      {/* ChartsComponent will internally check for data presence */}
      <ChartsComponent
        lineData={lineData}
        barData={barData}
        seasonData={seasonData}
        weatherData={weatherData}
        weatherSummary={weatherSummary}
      />

      {/* Map Component */}
      {formData && (
        <MapComponent
          selectedState={formData.State_Name}
          selectedCrop={formData.Crop}
          selectedSeason={formData.Season}
        />
      )}

      {/* Report Generator */}
      <ReportGenerator
        result={result}
        formData={formData}
        lineData={lineData}
        barData={barData}
        seasonData={seasonData}
        weatherData={weatherData}
        weatherSummary={weatherSummary}
      />
    </Container>
  );
}

export default App;
