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

function EHR() {

  const emptyEHR = {
    patient_id: "",
    doctor_id: "",
    diagnosis: "",
    prescription: "",
    lab_results: "",
    doctor_notes: "",
    visit_date: "",
  };

  const [records, setRecords] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [ehr, setEhr] = useState(emptyEHR);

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
    loadEHR();
    loadPatients();
    loadDoctors();
  }, []);

  const showMessage = (message, severity = "success") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const loadEHR = async () => {
    try {
      const response = await api.get("/ehr");
      setRecords(response.data);
    } catch {
      showMessage("Unable to load EHR", "error");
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
    setEhr(emptyEHR);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEhr(emptyEHR);
  };

  const saveEHR = async () => {
    try {

      if (editing) {

        await api.put(`/ehr/${selectedId}`, ehr);

        showMessage("EHR Updated Successfully");

      } else {

        await api.post("/ehr", ehr);

        showMessage("EHR Added Successfully");

      }

      handleClose();

      loadEHR();

    } catch {

      showMessage("Operation Failed", "error");

    }
  };

  const editEHR = (row) => {

    setEditing(true);

    setSelectedId(row.id);

    setEhr({
      patient_id: row.patient_id,
      doctor_id: row.doctor_id,
      diagnosis: row.diagnosis,
      prescription: row.prescription,
      lab_results: row.lab_results || "",
      doctor_notes: row.doctor_notes || "",
      visit_date: row.visit_date.slice(0, 16),
    });

    setOpen(true);

  };

  const deleteEHR = async (id) => {

    if (!window.confirm("Delete this EHR record?"))
      return;

    try {

      await api.delete(`/ehr/${id}`);

      showMessage(
        "EHR Deleted Successfully"
      );

      loadEHR();

    }

    catch {

      showMessage(
        "Delete Failed",
        "error"
      );

    }

  };

  const filteredRecords = records.filter((record) =>
    record.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
    record.prescription.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Electronic Health Records
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        mb={2}
      >

        <TextField
          label="Search EHR"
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
          Add EHR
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

              <TableCell>Prescription</TableCell>

              <TableCell>Visit Date</TableCell>

              <TableCell>Action</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {filteredRecords.map((record) => (

              <TableRow key={record.id}>

                <TableCell>{record.id}</TableCell>

                <TableCell>{record.patient_id}</TableCell>

                <TableCell>{record.doctor_id}</TableCell>

                <TableCell>{record.diagnosis}</TableCell>

                <TableCell>{record.prescription}</TableCell>

                <TableCell>{record.visit_date}</TableCell>

                <TableCell>

                  <Button
                    size="small"
                    onClick={() => editEHR(record)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => deleteEHR(record.id)}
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
          {editing ? "Edit EHR" : "Add EHR"}
        </DialogTitle>

        <DialogContent>

          <TextField
            select
            fullWidth
            margin="dense"
            label="Patient"
            value={ehr.patient_id}
            onChange={(e) =>
              setEhr({
                ...ehr,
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
            value={ehr.doctor_id}
            onChange={(e) =>
              setEhr({
                ...ehr,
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
            value={ehr.diagnosis}
            onChange={(e) =>
              setEhr({
                ...ehr,
                diagnosis: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Prescription"
            value={ehr.prescription}
            onChange={(e) =>
              setEhr({
                ...ehr,
                prescription: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Lab Results"
            multiline
            rows={2}
            value={ehr.lab_results}
            onChange={(e) =>
              setEhr({
                ...ehr,
                lab_results: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            label="Doctor Notes"
            multiline
            rows={3}
            value={ehr.doctor_notes}
            onChange={(e) =>
              setEhr({
                ...ehr,
                doctor_notes: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            margin="dense"
            type="datetime-local"
            label="Visit Date"
            InputLabelProps={{ shrink: true }}
            value={ehr.visit_date}
            onChange={(e) =>
              setEhr({
                ...ehr,
                visit_date: e.target.value,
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
            onClick={saveEHR}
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

export default EHR;