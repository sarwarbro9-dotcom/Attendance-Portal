import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./Home";
import { AdminSignUp } from "./AdminSignUp";
import "antd/dist/reset.css";
import "./App.css";
import { Header } from "./Header";
import { StudentPortal } from "./StudentPortal";
import { AdminSignIn } from "./AdminSignIn";
import { AdminDashboard } from "./AdminDashboard";
import { SuperAdminSignIn } from "./SuperAdminSignIn";
import { AdminAccount } from "./AdminAccount";
import { SuperAdminSignUp } from "./SuperAdminSignUp";
import { SuperAdminDashboard } from "./SuperAdminDashboard";
import { AddingAdmin } from "./AddingAdmin";
import { AddingCourse } from "./AddingCourse";
import { SuperAdminAccount } from "./SuperAdminAccount";

function App() {
  return (
      <div className="app-container">
        <Header />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/student" element={<StudentPortal />} />
            <Route path="/AdminSignUp" element={<AdminSignUp />} />
            <Route path="/AdminSignIn" element={<AdminSignIn />} />
            <Route path="/AdminDashboard" element={<AdminDashboard />} />
            <Route path="/AdminAccount" element={<AdminAccount />} />
            <Route path="/SuperAdminSignIn" element={<SuperAdminSignIn />} />
            <Route path="/SuperAdminSignUp" element={<SuperAdminSignUp />} />
            <Route path="/SuperAdminDashboard" element={<SuperAdminDashboard />} />
            <Route path="/AddAdmin" element={<AddingAdmin />} />
            <Route path="/AddCourse" element={<AddingCourse />} />
            <Route path="/SuperAdminAccount" element={<SuperAdminAccount />} />
          </Routes>
        </div>
      </div>
  );
}

export default App;