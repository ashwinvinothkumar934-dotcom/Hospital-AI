import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

import {
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
  Box,
} from "@mui/material";

function Appointments() {

  const emptyAppointment = {
    patient_id: "",
    doctor_id: "",
    appointment_date: "",
    reason: "",
    status: "Scheduled",
  };

  const [appointments, setAppointments] = useState([]);

  const [patients, setPatients] = useState([]);

  const [doctors, setDoctors] = useState([]);

  const [appointment, setAppointment] = useState(emptyAppointment);

  const [open, setOpen] = useState(false);

  const [editing, setEditing] = useState(false);

  const [selectedId, setSelectedId] = useState(null);

  const [search, setSearch] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    loadAppointments();
    loadPatients();
    loadDoctors();
  }, []);

  const showMessage = (
    message,
    severity = "success"
  ) => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const loadAppointments = async () => {

    try {

      const response = await api.get("/appointments");

      setAppointments(response.data);

    } catch {

      showMessage(
        "Unable to load appointments",
        "error"
      );

    }

  };

  const loadPatients = async () => {

    try {

      const response = await api.get("/patients");

      setPatients(response.data);

    } catch {}

  };

  const loadDoctors = async () => {

    try {

      const response = await api.get("/doctors");

      setDoctors(response.data);

    } catch {}

  };

  const handleOpen = () => {

    setEditing(false);

    setSelectedId(null);

    setAppointment(emptyAppointment);

    setOpen(true);

  };

  const handleClose = () => {

    setOpen(false);

    setAppointment(emptyAppointment);

  };

  const saveAppointment = async () => {

    try {

      if (editing) {

        await api.put(
          `/appointments/${selectedId}`,
          appointment
        );

        showMessage(
          "Appointment Updated Successfully"
        );

      }

      else {

        await api.post(
          "/appointments",
          appointment
        );

        showMessage(
          "Appointment Added Successfully"
        );

      }

      handleClose();

      loadAppointments();

    }

    catch {

      showMessage(
        "Operation Failed",
        "error"
      );

    }

  };

  const editAppointment = (row) => {

    setEditing(true);

    setSelectedId(row.id);

    setAppointment({
      patient_id: row.patient_id,
      doctor_id: row.doctor_id,
      appointment_date: row.appointment_date.slice(0, 16),
      reason: row.reason,
      status: row.status,
    });

    setOpen(true);

  };

  const deleteAppointment = async (id) => {

    if (!window.confirm("Delete this appointment?"))
      return;

    try {

      await api.delete(`/appointments/${id}`);

      showMessage(
        "Appointment Deleted Successfully"
      );

      loadAppointments();

    }

    catch {

      showMessage(
        "Delete Failed",
        "error"
      );

    }

  };

  const filteredAppointments = appointments.filter((a) =>
    a.reason.toLowerCase().includes(search.toLowerCase()) ||
    a.status.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Appointment Management
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        mb={2}
      >

        <TextField
          label="Search Appointment"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          sx={{ width: 350 }}
        />

        <Button
          variant="contained"
          color="success"
          onClick={handleOpen}
        >
          Add Appointment
        </Button>

      </Box>

      <Paper>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>ID</TableCell>

              <TableCell>Patient ID</TableCell>

              <TableCell>Doctor ID</TableCell>

              <TableCell>Date & Time</TableCell>

              <TableCell>Reason</TableCell>

              <TableCell>Status</TableCell>

              <TableCell>Action</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {filteredAppointments.map((item) => (

              <TableRow key={item.id}>

                <TableCell>{item.id}</TableCell>

                <TableCell>{item.patient_id}</TableCell>

                <TableCell>{item.doctor_id}</TableCell>

                <TableCell>{item.appointment_date}</TableCell>

                <TableCell>{item.reason}</TableCell>

                <TableCell>{item.status}</TableCell>

                <TableCell>

                  <Button
                    size="small"
                    onClick={() => editAppointment(item)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => deleteAppointment(item.id)}
                  >
                    Delete
                  </Button>

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </Paper>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>
          {editing ? "Edit Appointment" : "Add Appointment"}
        </DialogTitle>

        <DialogContent>

          <TextField
            select
            margin="dense"
            fullWidth
            label="Patient"
            value={appointment.patient_id}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                patient_id: Number(e.target.value),
              })
            }
          >
            {patients.map((patient) => (
              <MenuItem
                key={patient.id}
                value={patient.id}
              >
                {patient.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            margin="dense"
            fullWidth
            label="Doctor"
            value={appointment.doctor_id}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                doctor_id: Number(e.target.value),
              })
            }
          >
            {doctors.map((doctor) => (
              <MenuItem
                key={doctor.id}
                value={doctor.id}
              >
                {doctor.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            type="datetime-local"
            margin="dense"
            fullWidth
            label="Appointment Date"
            InputLabelProps={{ shrink: true }}
            value={appointment.appointment_date}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                appointment_date: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Reason"
            value={appointment.reason}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                reason: e.target.value,
              })
            }
          />

          <TextField
            select
            margin="dense"
            fullWidth
            label="Status"
            value={appointment.status}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                status: e.target.value,
              })
            }
          >
            <MenuItem value="Scheduled">
              Scheduled
            </MenuItem>

            <MenuItem value="Completed">
              Completed
            </MenuItem>

            <MenuItem value="Cancelled">
              Cancelled
            </MenuItem>
          </TextField>

        </DialogContent>

        <DialogActions>

          <Button onClick={handleClose}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={saveAppointment}
          >
            {editing ? "Update" : "Save"}
          </Button>

        </DialogActions>

      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false,
          })
        }
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

    </MainLayout>
  );
}

export default Appointments;