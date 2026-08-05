import { useEffect, useState } from "react";
import api from "../services/api";
import MainLayout from "../layouts/MainLayout";

import {
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

function Patients() {
  const [patients, setPatients] = useState([]);

  const [open, setOpen] = useState(false);

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
  });

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const response = await api.get("/patients");
      setPatients(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addPatient = async () => {
    try {
      await api.post("/patients", patient);

      setOpen(false);

      setPatient({
        name: "",
        age: "",
        gender: "",
        phone: "",
      });

      loadPatients();

    } catch (error) {
      console.log(error);
    }
  };

  const deletePatient = async (id) => {

    if (!window.confirm("Delete this patient?")) return;

    try {

      await api.delete(`/patients/${id}`);

      loadPatients();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <MainLayout>

      <Typography variant="h4" gutterBottom>
        Patients
      </Typography>

      <Button
        variant="contained"
        onClick={() => setOpen(true)}
        sx={{ mb: 2 }}
      >
        Add Patient
      </Button>

      <Paper>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>ID</TableCell>

              <TableCell>Name</TableCell>

              <TableCell>Age</TableCell>

              <TableCell>Gender</TableCell>

              <TableCell>Phone</TableCell>

              <TableCell>Action</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {patients.map((p) => (

              <TableRow key={p.id}>

                <TableCell>{p.id}</TableCell>

                <TableCell>{p.name}</TableCell>

                <TableCell>{p.age}</TableCell>

                <TableCell>{p.gender}</TableCell>

                <TableCell>{p.phone}</TableCell>

                <TableCell>

                  <Button
                    color="error"
                    onClick={() => deletePatient(p.id)}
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
        onClose={() => setOpen(false)}
      >

        <DialogTitle>

          Add Patient

        </DialogTitle>

        <DialogContent>

          <TextField
            fullWidth
            label="Name"
            margin="dense"
            value={patient.name}
            onChange={(e) =>
              setPatient({
                ...patient,
                name: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            label="Age"
            margin="dense"
            value={patient.age}
            onChange={(e) =>
              setPatient({
                ...patient,
                age: Number(e.target.value),
              })
            }
          />

          <TextField
            fullWidth
            label="Gender"
            margin="dense"
            value={patient.gender}
            onChange={(e) =>
              setPatient({
                ...patient,
                gender: e.target.value,
              })
            }
          />

          <TextField
            fullWidth
            label="Phone"
            margin="dense"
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

          <Button onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={addPatient}
          >
            Save
          </Button>

        </DialogActions>

      </Dialog>

    </MainLayout>
  );
}

export default Patients;