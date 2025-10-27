import React, { useEffect, useState, useCallback } from 'react';
import { MapContainer, TileLayer, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import api from '../api';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Sample coordinates for Indian states (you can expand this)
const stateCoordinates = {
    'Maharashtra': [19.7515, 75.7139],
    'Karnataka': [15.3173, 75.7139],
    'Tamil Nadu': [11.1271, 78.6569],
    'Gujarat': [23.0225, 72.5714],
    'Rajasthan': [27.0238, 74.2179],
    'Uttar Pradesh': [26.8467, 80.9462],
    'West Bengal': [22.9868, 87.8550],
    'Madhya Pradesh': [22.9734, 78.6569],
    'Andhra Pradesh': [15.9129, 79.7400],
    'Punjab': [31.1471, 75.3412],
    'Haryana': [29.0588, 76.0856],
    'Bihar': [25.0961, 85.3131],
    'Odisha': [20.9517, 85.0985],
    'Kerala': [10.8505, 76.2711],
    'Assam': [26.2006, 92.9376],
    'Chhattisgarh': [21.2787, 81.8661],
    'Jharkhand': [23.6102, 85.2799],
    'Himachal Pradesh': [31.1048, 77.1734],
    'Uttarakhand': [30.0668, 79.0193],
    'Goa': [15.2993, 74.1240],
    'Delhi': [28.7041, 77.1025],
    'Jammu and Kashmir': [34.0837, 74.7973],
    'Ladakh': [34.1526, 77.5771],
    'Puducherry': [11.9416, 79.8083],
    'Chandigarh': [30.7333, 76.7794],
    'Daman and Diu': [20.4283, 72.8397],
    'Dadra and Nagar Haveli': [20.1809, 73.0169],
    'Lakshadweep': [10.5667, 72.6417],
    'Andaman and Nicobar Islands': [11.7401, 92.6586],
    'Sikkim': [27.5330, 88.5122],
    'Manipur': [24.6637, 93.9063],
    'Mizoram': [23.1645, 92.9376],
    'Nagaland': [26.1584, 94.5624],
    'Tripura': [23.9408, 91.9882],
    'Meghalaya': [25.4670, 91.3662],
    'Arunachal Pradesh': [28.2180, 94.7278]
};

const MapComponent = ({ selectedState, selectedCrop, selectedSeason }) => {
  const [mapData, setMapData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMapData = useCallback(async () => {
    setLoading(true);
    try {
      // Get yield data for different states
      const states = Object.keys(stateCoordinates);
      const mapDataPromises = states.slice(0, 10).map(async (state) => {
        try {
          const response = await api.get('/bar', { 
            params: { 
              state: state,
              top_n: 1 
            } 
          });
          const avgYield = response.data.avg_yields?.[0] || 0;
          return {
            state,
            coordinates: stateCoordinates[state],
            avgYield: avgYield,
            crop: response.data.crops?.[0] || 'Unknown'
          };
        } catch (error) {
          return {
            state,
            coordinates: stateCoordinates[state],
            avgYield: 0,
            crop: 'No data'
          };
        }
      });

      const results = await Promise.all(mapDataPromises);
      setMapData(results.filter(item => item.avgYield > 0));
    } catch (error) {
      console.error('Error fetching map data:', error);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (selectedState || selectedCrop || selectedSeason) {
      fetchMapData();
    }
  }, [selectedState, selectedCrop, selectedSeason, fetchMapData]);

  const getMarkerColor = (yieldValue) => {
    if (yieldValue >= 4) return '#4CAF50'; // Green - High yield
    if (yieldValue >= 2) return '#FFC107'; // Yellow - Medium yield
    return '#F44336'; // Red - Low yield
  };

  const getMarkerSize = (yieldValue) => {
    return Math.max(8, Math.min(20, yieldValue * 3));
  };

  if (loading) {
    return (
      <Card sx={{ p: 2, mb: 2 }}>
        <CardContent>
          <Typography>Loading map data...</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ p: 2, mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          🌍 Regional Yield Distribution Map
        </Typography>
        <Box sx={{ height: '400px', width: '100%' }}>
          <MapContainer
            center={[20.5937, 78.9629]} // Center of India
            zoom={5}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {mapData.map((item, index) => (
              <CircleMarker
                key={index}
                center={item.coordinates}
                radius={getMarkerSize(item.avgYield)}
                color={getMarkerColor(item.avgYield)}
                fillColor={getMarkerColor(item.avgYield)}
                fillOpacity={0.6}
              >
                <Popup>
                  <div>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {item.state}
                    </Typography>
                    <Typography variant="body2">
                      Crop: {item.crop}
                    </Typography>
                    <Typography variant="body2">
                      Avg Yield: {item.avgYield.toFixed(2)} tons/hectare
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      <Chip 
                        label={item.avgYield >= 4 ? 'High Yield' : item.avgYield >= 2 ? 'Medium Yield' : 'Low Yield'}
                        size="small"
                        color={item.avgYield >= 4 ? 'success' : item.avgYield >= 2 ? 'warning' : 'error'}
                      />
                    </Box>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </Box>
        <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="🟢 High Yield (≥4 tons/ha)" size="small" color="success" />
          <Chip label="🟡 Medium Yield (2-4 tons/ha)" size="small" color="warning" />
          <Chip label="🔴 Low Yield (<2 tons/ha)" size="small" color="error" />
        </Box>
      </CardContent>
    </Card>
  );
};

export default MapComponent;
