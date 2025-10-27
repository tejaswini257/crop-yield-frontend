import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  MenuItem,
  Grid,
  Typography,
} from "@mui/material";
import api from "../api";

const FormComponent = ({ onPredict }) => {
  const [form, setForm] = useState({
    Crop: "",
    Season: "",
    State_Name: "",
    District_Name: "",
    Crop_Year: "",
    Area: "",
  });

  const [crops, setCrops] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/crops").then((res) => setCrops(res.data.crops));
    api.get("/seasons").then((res) => setSeasons(res.data.seasons));
    api.get("/states").then((res) => setStates(res.data.states));
  }, []);

  useEffect(() => {
    if (form.State_Name) {
      api
        .get(`/districts?state=${form.State_Name}`)
        .then((res) => setDistricts(res.data.districts));
    }
  }, [form.State_Name]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    setLoading(true);
    try {
      const payload = { features: form };
      const res = await api.post("/predict", payload);
      onPredict(res.data.predicted_yield, form);
    } catch (err) {
      alert("Prediction failed");
    }
    setLoading(false);
  };

  return (
    <Card sx={{ p: 2, mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Crop Yield Prediction
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField fullWidth select label="Crop" name="Crop" value={form.Crop} onChange={handleChange}>
              {crops.map((crop) => (
                <MenuItem key={crop} value={crop}>{crop}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField fullWidth select label="Season" name="Season" value={form.Season} onChange={handleChange}>
              {seasons.map((s) => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField fullWidth select label="State" name="State_Name" value={form.State_Name} onChange={handleChange}>
              {states.map((st) => (
                <MenuItem key={st} value={st}>{st}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField fullWidth select label="District" name="District_Name" value={form.District_Name} onChange={handleChange}>
              {districts.map((d) => (
                <MenuItem key={d} value={d}>{d}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField fullWidth label="Year" name="Crop_Year" type="number" value={form.Crop_Year} onChange={handleChange} />
          </Grid>

          <Grid item xs={6}>
            <TextField fullWidth label="Area (Hectares)" name="Area" type="number" value={form.Area} onChange={handleChange} />
          </Grid>

          <Grid item xs={12}>
            <Button fullWidth variant="contained" onClick={handlePredict} disabled={loading}>
              {loading ? "Predicting..." : "Predict Yield"}
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default FormComponent;
