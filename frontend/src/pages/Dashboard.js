import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography
} from "@mui/material";

import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

function Dashboard() {

  const [stats, setStats] = useState({
    total_patients: 0,
    total_doctors: 0,
    total_appointments: 0,
    total_ehr_records: 0,
    scheduled_appointments: 0,
    completed_appointments: 0,
    cancelled_appointments: 0
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get("/dashboard/summary");

      console.log("Dashboard Response:", response.data);

      setStats(response.data);

    } catch (error) {
      console.log("Dashboard Error:", error);

      if (error.response) {
        console.log(error.response.data);
      }
    }
  };

  return (
    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        AI Hospital Dashboard
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Total Patients
              </Typography>

              <Typography variant="h3">
                {stats.total_patients}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Total Doctors
              </Typography>

              <Typography variant="h3">
                {stats.total_doctors}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Total Appointments
              </Typography>

              <Typography variant="h3">
                {stats.total_appointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Total EHR Records
              </Typography>

              <Typography variant="h3">
                {stats.total_ehr_records}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Scheduled Appointments
              </Typography>

              <Typography variant="h4">
                {stats.scheduled_appointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Completed Appointments
              </Typography>

              <Typography variant="h4">
                {stats.completed_appointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Cancelled Appointments
              </Typography>

              <Typography variant="h4">
                {stats.cancelled_appointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </MainLayout>
  );
}

export default Dashboard;