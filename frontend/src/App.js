import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import EHR from "./pages/EHR";
import Prescriptions from "./pages/Prescriptions";
import AIPredict from "./pages/AIPredict";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/patients" element={<Patients />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route path="/appointments" element={<Appointments />} />

        <Route path="/ehr" element={<EHR />} />

        <Route path="/prescriptions" element={<Prescriptions />} />

        <Route path="/ai" element={<AIPredict />} />

            </Routes>
    </BrowserRouter>
  );
}

export default App;