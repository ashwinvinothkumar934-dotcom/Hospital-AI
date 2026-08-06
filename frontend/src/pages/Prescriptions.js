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

function Prescriptions() {

  const emptyPrescription = {
    patient_id: "",
    doctor_id: "",
    diagnosis: "",
    medicines: "",
    dosage: "",
    notes: "",
    prescribed_date: "",
  };

  const [prescriptions, setPrescriptions] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [prescription, setPrescription] = useState(
    emptyPrescription
  );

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
    loadPrescriptions();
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

  const loadPrescriptions = async () => {

    try {

      const response = await api.get("/prescriptions");

      setPrescriptions(response.data);

    } catch {

      showMessage(
        "Unable to load prescriptions",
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

    setPrescription(emptyPrescription);

    setOpen(true);

  };

  const handleClose = () => {

    setOpen(false);

    setPrescription(emptyPrescription);

  };

  const savePrescription = async () => {

    try {

      if (editing) {

        await api.put(
          `/prescriptions/${selectedId}`,
          prescription
        );

        showMessage(
          "Prescription Updated Successfully"
        );

      } else {

        await api.post(
          "/prescriptions",
          prescription
        );

        showMessage(
          "Prescription Added Successfully"
        );

      }

      handleClose();

      loadPrescriptions();

    } catch {

      showMessage(
        "Operation Failed",
        "error"
      );

    }

  };

  const editPrescription = (row) => {

    setEditing(true);

    setSelectedId(row.id);

    setPrescription({
      patient_id: row.patient_id,
      doctor_id: row.doctor_id,
      diagnosis: row.diagnosis,
      medicines: row.medicines,
      dosage: row.dosage,
      notes: row.notes || "",
      prescribed_date: row.prescribed_date.slice(0, 16),
    });

    setOpen(true);

  };

  const deletePrescription = async (id) => {

    if (!window.confirm("Delete this prescription?"))
      return;

    try {

      await api.delete(`/prescriptions/${id}`);

      showMessage(
        "Prescription Deleted Successfully"
      );

      loadPrescriptions();

    }

    catch {

      showMessage(
        "Delete Failed",
        "error"
      );

    }

  };

  const filteredPrescriptions = prescriptions.filter((item) =>
    item.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
    item.medicines.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Prescription Management
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        mb={2}
      >

        <TextField
          label="Search Prescription"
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
          Add Prescription
        </Button>

      </Box>

      <Paper>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>ID</TableCell>

              <TableCell>Patient ID</TableCell>

              <TableCell>Doctor ID</TableCell>

              <TableCell>Diagnosis</TableCell>

              <TableCell>Medicines</TableCell>

              <TableCell>Dosage</TableCell>

              <TableCell>Action</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {filteredPrescriptions.map((item) => (

              <TableRow key={item.id}>

                <TableCell>{item.id}</TableCell>

                <TableCell>{item.patient_id}</TableCell>

                <TableCell>{item.doctor_id}</TableCell>

                <TableCell>{item.diagnosis}</TableCell>

                <TableCell>{item.medicines}</TableCell>

                <TableCell>{item.dosage}</TableCell>

                <TableCell>

                  <Button
                    size="small"
                    onClick={() => editPrescription(item)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => deletePrescription(item.id)}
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
        maxWidth="md"
      >

        <DialogTitle>
          {editing ? "Edit Prescription" : "Add Prescription"}
        </DialogTitle>

        <DialogContent>

          <TextField
            select
            fullWidth
            margin="dense"
            label="Patient"
            value={prescription.patient_id}
            onChange={(e) =>
              setPrescription({
                ...prescription,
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
            fullWidth
            margin="dense"
            label="Doctor"
            value={prescription.doctor_id}
            onChange={(e) =>
              setPrescription({
                ...prescription,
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
            fullWidth
            margin="dense"
            label="Diagnosis"
            value={prescription.diagnosis}
            onChange={(e) =>
              setPrescription({
                ...prescription,
                diagnosis: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Medicines"
            value={prescription.medicines}
            onChange={(e) =>
              setPrescription({
                ...prescription,
                medicines: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Dosage"
            value={prescription.dosage}
            onChange={(e) =>
              setPrescription({
                ...prescription,
                dosage: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Notes"
            multiline
            rows={3}
            value={prescription.notes}
            onChange={(e) =>
              setPrescription({
                ...prescription,
                notes: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            type="datetime-local"
            label="Prescribed Date"
            InputLabelProps={{ shrink: true }}
            value={prescription.prescribed_date}
            onChange={(e) =>
              setPrescription({
                ...prescription,
                prescribed_date: e.target.value,
              })
            }
          />

        </DialogContent>

        <DialogActions>

          <Button onClick={handleClose}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={savePrescription}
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

export default Prescriptions;