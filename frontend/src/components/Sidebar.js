import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  Divider
} from "@mui/material";
import { Link } from "react-router-dom";

const drawerWidth = 240;

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#1976d2",
          color: "white",
        },
      }}
    >
      <Toolbar>
        <Typography variant="h6">
          Hospital AI
        </Typography>
      </Toolbar>

      <Divider />

      <List>

        <ListItemButton component={Link} to="/dashboard">
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={Link} to="/patients">
          <ListItemText primary="Patients" />
        </ListItemButton>

        <ListItemButton component={Link} to="/doctors">
          <ListItemText primary="Doctors" />
        </ListItemButton>

        <ListItemButton component={Link} to="/appointments">
          <ListItemText primary="Appointments" />
        </ListItemButton>

        <ListItemButton component={Link} to="/ehr">
          <ListItemText primary="EHR" />
        </ListItemButton>

        <ListItemButton component={Link} to="/prescriptions">
          <ListItemText primary="Prescriptions" />
        </ListItemButton>

        <ListItemButton component={Link} to="/ai">
          <ListItemText primary="AI Prediction" />
        </ListItemButton>

      </List>
    </Drawer>
  );
}

export default Sidebar;