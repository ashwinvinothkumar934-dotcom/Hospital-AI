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
  Snackbar,
  Alert,
  Box
} from "@mui/material";

function Doctors() {

  const emptyDoctor = {
    name: "",
    specialization: "",
    experience: "",
    phone: "",
    email: "",
    availability: ""
  };

  const [doctors, setDoctors] = useState([]);

  const [doctor, setDoctor] = useState(emptyDoctor);

  const [open, setOpen] = useState(false);

  const [editing, setEditing] = useState(false);

  const [selectedId, setSelectedId] = useState(null);

  const [search, setSearch] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  const showMessage = (
    message,
    severity = "success"
  ) => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const loadDoctors = async () => {

    try {

      const response = await api.get("/doctors");

      setDoctors(response.data);

    } catch {

      showMessage(
        "Unable to load doctors",
        "error"
      );

    }

  };

  const handleOpen = () => {

    setEditing(false);

    setSelectedId(null);

    setDoctor(emptyDoctor);

    setOpen(true);

  };

  const handleClose = () => {

    setOpen(false);

    setDoctor(emptyDoctor);

  };

  const saveDoctor = async () => {

    try {

      if (editing) {

        await api.put(
          `/doctors/${selectedId}`,
          doctor
        );

        showMessage(
          "Doctor Updated Successfully"
        );

      }

      else {

        await api.post(
          "/doctors",
          doctor
        );

        showMessage(
          "Doctor Added Successfully"
        );

      }

      handleClose();

      loadDoctors();

    }

    catch {

      showMessage(
        "Operation Failed",
        "error"
      );

    }

  };

  const editDoctor = (row) => {

    setEditing(true);

    setSelectedId(row.id);

    setDoctor({
      name: row.name,
      specialization: row.specialization,
      experience: row.experience,
      phone: row.phone,
      email: row.email,
      availability: row.availability
    });

    setOpen(true);

  };

  const deleteDoctor = async (id) => {

    if (!window.confirm("Delete this doctor?"))
      return;

    try {

      await api.delete(`/doctors/${id}`);

      showMessage(
        "Doctor Deleted Successfully"
      );

      loadDoctors();

    }

    catch {

      showMessage(
        "Delete Failed",
        "error"
      );

    }

  };

  const filteredDoctors = doctors.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization.toLowerCase().includes(search.toLowerCase()) ||
    d.phone.toLowerCase().includes(search.toLowerCase()) ||
    d.email.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Doctors Management
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        mb={2}
      >

        <TextField
          label="Search Doctor"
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
          Add Doctor
        </Button>

      </Box>

      <Paper>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>ID</TableCell>

              <TableCell>Name</TableCell>

              <TableCell>Specialization</TableCell>

              <TableCell>Experience</TableCell>

              <TableCell>Phone</TableCell>

              <TableCell>Email</TableCell>

              <TableCell>Availability</TableCell>

              <TableCell>Action</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {filteredDoctors.map((doctor) => (

              <TableRow key={doctor.id}>

                <TableCell>{doctor.id}</TableCell>

                <TableCell>{doctor.name}</TableCell>

                <TableCell>{doctor.specialization}</TableCell>

                <TableCell>{doctor.experience}</TableCell>

                <TableCell>{doctor.phone}</TableCell>

                <TableCell>{doctor.email}</TableCell>

                <TableCell>{doctor.availability}</TableCell>

                <TableCell>

                  <Button
                    size="small"
                    onClick={() =>
                      editDoctor(doctor)
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() =>
                      deleteDoctor(doctor.id)
                    }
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
          {editing ? "Edit Doctor" : "Add Doctor"}
        </DialogTitle>

        <DialogContent>

          <TextField
            margin="dense"
            fullWidth
            label="Doctor Name"
            value={doctor.name}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                name: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Specialization"
            value={doctor.specialization}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                specialization: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            type="number"
            label="Experience (Years)"
            value={doctor.experience}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                experience: Number(e.target.value),
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Phone"
            value={doctor.phone}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                phone: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Email"
            value={doctor.email}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                email: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Availability"
            value={doctor.availability}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                availability: e.target.value,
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
            onClick={saveDoctor}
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

export default Doctors;