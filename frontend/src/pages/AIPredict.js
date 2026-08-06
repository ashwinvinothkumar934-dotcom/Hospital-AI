import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

import {
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  CircularProgress,
  Card,
  CardContent,
  Alert,
} from "@mui/material";

function AIPrediction() {

  const [symptoms, setSymptoms] = useState("");

  const [loading, setLoading] = useState(false);

  const [prediction, setPrediction] = useState(null);

  const [prescription, setPrescription] = useState(null);

  const [error, setError] = useState("");

  const predictDisease = async () => {

    if (!symptoms.trim()) {

      setError("Please enter symptoms");

      return;

    }

    setLoading(true);

    setError("");

    setPrediction(null);

    setPrescription(null);

    try {

      const symptomList = symptoms
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== "");

      const response = await api.post(
        "/ai/predict",
        {
          symptoms: symptomList,
        }
      );

      setPrediction(response.data);

      const disease =
        response.data.disease ||
        response.data.prediction;

      if (disease) {

        const prescriptionResponse =
          await api.get(
            `/ai/prescription/${disease}`
          );

        setPrescription(
          prescriptionResponse.data
        );

      }

    } catch {

      setError("Prediction Failed");

    }

    setLoading(false);

  };

  return (

    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        AI Disease Prediction
      </Typography>

      <Paper
        sx={{
          p: 3,
          mb: 3,
        }}
      >

        <Typography
          variant="body1"
          mb={2}
        >
          Enter symptoms separated by commas.
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Symptoms"
          placeholder="Example: fever, cough, headache"
          value={symptoms}
          onChange={(e) =>
            setSymptoms(e.target.value)
          }
        />

        <Box mt={3}>

          <Button
            variant="contained"
            size="large"
            onClick={predictDisease}
            disabled={loading}
          >
            Predict Disease
          </Button>

        </Box>

      </Paper>

      {loading && (

        <Box
          textAlign="center"
          mt={4}
        >
          <CircularProgress />
        </Box>

      )}

      {error && (

        <Alert
          severity="error"
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>

      )}

      {prediction && (

        <Card sx={{ mb: 3 }}>

          <CardContent>

            <Typography variant="h5">
              Prediction Result
            </Typography>

            <Typography mt={2}>
              <strong>Disease:</strong>{" "}
              {prediction.disease ||
                prediction.prediction}
            </Typography>

            {prediction.confidence && (

              <Typography mt={1}>
                <strong>Confidence:</strong>{" "}
                {prediction.confidence}
              </Typography>

            )}

          </CardContent>

        </Card>

      )}

      {prescription && (

        <Card>

          <CardContent>

            <Typography variant="h5">
              Recommended Prescription
            </Typography>

            {prescription.medicines && (
              <Typography mt={2}>
                <strong>Medicines:</strong>{" "}
                {Array.isArray(prescription.medicines)
                  ? prescription.medicines.join(", ")
                  : prescription.medicines}
              </Typography>
            )}

            {prescription.dosage && (
              <Typography mt={1}>
                <strong>Dosage:</strong>{" "}
                {prescription.dosage}
              </Typography>
            )}

            {prescription.precautions && (
              <Typography mt={1}>
                <strong>Precautions:</strong>{" "}
                {Array.isArray(prescription.precautions)
                  ? prescription.precautions.join(", ")
                  : prescription.precautions}
              </Typography>
            )}

            {prescription.notes && (
              <Typography mt={1}>
                <strong>Notes:</strong>{" "}
                {prescription.notes}
              </Typography>
            )}

          </CardContent>

        </Card>

      )}

    </MainLayout>

  );

}

export default AIPrediction;