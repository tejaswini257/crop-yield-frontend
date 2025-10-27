import { Card, CardContent, Typography } from "@mui/material";

const ResultCard = ({ result }) => {
  if (!result) return null;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">Predicted Yield</Typography>
        <Typography variant="h4" color="green" fontWeight="bold">
          {result} Tons / Hectare
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ResultCard;
