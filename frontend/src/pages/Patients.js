import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

import {
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
  Box,
  IconButton
} from "@mui/material";

import {
  DataGrid
} from "@mui/x-data-grid";

import {
  Add,
  Edit,
  Delete,
  Refresh
} from "@mui/icons-material";

function Patients() {

  const emptyPatient = {
    name: "",
    age: "",
    gender: "",
    phone: ""
  };

  const [patients, setPatients] = useState([]);

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);

  const [editing, setEditing] = useState(false);

  const [search, setSearch] = useState("");

  const [patient, setPatient] = useState(emptyPatient);

  const [selectedId, setSelectedId] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    loadPatients();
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

  const loadPatients = async () => {

    setLoading(true);

    try {

      const response = await api.get("/patients");

      setPatients(response.data);

    } catch (error) {

      showMessage(
        "Failed to load patients",
        "error"
      );

    }

    setLoading(false);

  };

  const handleOpen = () => {

    setEditing(false);

    setSelectedId(null);

    setPatient(emptyPatient);

    setOpen(true);

  };

  const handleClose = () => {

    setOpen(false);

    setPatient(emptyPatient);

  };

  const savePatient = async () => {

    try {

      if (
        patient.name === "" ||
        patient.gender === "" ||
        patient.phone === ""
      ) {

        showMessage(
          "Fill all fields",
          "warning"
        );

        return;

      }

      if (editing) {

        await api.put(
          `/patients/${selectedId}`,
          patient
        );

        showMessage(
          "Patient Updated Successfully"
        );

      }

      else {

        await api.post(
          "/patients",
          patient
        );

        showMessage(
          "Patient Added Successfully"
        );

      }

      handleClose();

      loadPatients();

    }

    catch {

      showMessage(
        "Operation Failed",
        "error"
      );

    }

  };

  const editPatient = (row) => {

    setEditing(true);

    setSelectedId(row.id);

    setPatient({
      name: row.name,
      age: row.age,
      gender: row.gender,
      phone: row.phone
    });

    setOpen(true);

  };

  const deletePatient = async (id) => {

    if (!window.confirm("Delete this patient?"))
      return;

    try {

      await api.delete(`/patients/${id}`);

      showMessage(
        "Patient Deleted Successfully"
      );

      loadPatients();

    }

    catch {

      showMessage(
        "Delete Failed",
        "error"
      );

    }

  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.toLowerCase().includes(search.toLowerCase()) ||
    p.gender.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 80,
    },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
    },
    {
      field: "age",
      headerName: "Age",
      width: 100,
    },
    {
      field: "gender",
      headerName: "Gender",
      width: 120,
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton
            color="primary"
            onClick={() => editPatient(params.row)}
          >
            <Edit />
          </IconButton>

          <IconButton
            color="error"
            onClick={() =>
              deletePatient(params.row.id)
            }
          >
            <Delete />
          </IconButton>
        </>
      ),
    },
  ];

  return (

    <MainLayout>

      <Typography
        variant="h4"
        gutterBottom
      >
        Patients Management
      </Typography>

      <Box
        display="flex"
        justifyContent="space-between"
        mb={2}
      >

        <TextField
          label="Search Patient"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          sx={{ width: 350 }}
        />

        <Box>

          <Button
            variant="contained"
            startIcon={<Refresh />}
            sx={{ mr: 2 }}
            onClick={loadPatients}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            color="success"
            startIcon={<Add />}
            onClick={handleOpen}
          >
            Add Patient
          </Button>

        </Box>

      </Box>

      <Paper
        sx={{
          height: 600,
          width: "100%"
        }}
      >
        <DataGrid
          rows={filteredPatients}
          columns={columns}
          loading={loading}
          pageSizeOptions={[5, 10, 20]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          disableRowSelectionOnClick
        />
      </Paper>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>
          {editing ? "Edit Patient" : "Add Patient"}
        </DialogTitle>

        <DialogContent>

          <TextField
            margin="dense"
            fullWidth
            label="Name"
            value={patient.name}
            onChange={(e) =>
              setPatient({
                ...patient,
                name: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            type="number"
            label="Age"
            value={patient.age}
            onChange={(e) =>
              setPatient({
                ...patient,
                age: Number(e.target.value),
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Gender"
            value={patient.gender}
            onChange={(e) =>
              setPatient({
                ...patient,
                gender: e.target.value,
              })
            }
          />

          <TextField
            margin="dense"
            fullWidth
            label="Phone"
            value={patient.phone}
            onChange={(e) =>
              setPatient({
                ...patient,
                phone: e.target.value,
              })
            }
          />

        </DialogContent>

        <DialogActions>

          <Button
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={savePatient}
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

export default Patients;