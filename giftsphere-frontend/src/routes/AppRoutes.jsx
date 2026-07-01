import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import OrgDashboard from "../pages/Organization/OrgDashboard";
import HRDashboard from "../pages/HR/HRDashboard";
import EmployeeDashboard from "../pages/Employee/EmployeeDashboard";

import CreatePoll from "../pages/HR/CreatePoll";
import PollResults from "../pages/HR/PollResults";
import AssignKits from "../pages/HR/AssignKits";

import VotePoll from "../pages/Employee/VotePoll";
import TrackOrders from "../pages/Employee/TrackOrders";

import PrivateRoute from "./PrivateRoute";
import ManageHR from "../pages/Organization/ManageHR";
import ManageEmployees from "../pages/HR/ManageEmployee";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Organization */}
        <Route
          path="/org"
          element={
            <PrivateRoute role="ORGANIZATION">
              <OrgDashboard />
            </PrivateRoute>
          }
        />
        <Route path="/org/manage-hr" element={<ManageHR />} />

        {/* HR Routes */}
        <Route
          path="/hr"
          element={
            <PrivateRoute role="HR">
              <HRDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/hr/create-poll"
          element={
            <PrivateRoute role="HR">
              <CreatePoll />
            </PrivateRoute>
          }
        />

        <Route
          path="/hr/poll-results"
          element={
            <PrivateRoute role="HR">
              <PollResults />
            </PrivateRoute>
          }
        />

        <Route
          path="/hr/assign-kits"
          element={
            <PrivateRoute role="HR">
              <AssignKits />
            </PrivateRoute>
          }
        />
        <Route path="/hr/manage-employees" element={<ManageEmployees />} />

        {/* Employee Routes */}
        <Route
          path="/employee"
          element={
            <PrivateRoute role="EMPLOYEE">
              <EmployeeDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/employee/vote"
          element={
            <PrivateRoute role="EMPLOYEE">
              <VotePoll />
            </PrivateRoute>
          }
        />

        <Route
          path="/employee/orders"
          element={
            <PrivateRoute role="EMPLOYEE">
              <TrackOrders />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
