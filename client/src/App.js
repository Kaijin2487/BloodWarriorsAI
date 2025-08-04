import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './components/Login';

// Patient Components
import PatientDashboard from './components/patient/PatientDashboard';
import TransfusionSchedule from './components/patient/TransfusionSchedule';
import PatientHealth from './components/patient/PatientHealth';
import PatientHistory from './components/patient/PatientHistory';

// Donor Components
import DonorDashboard from './components/donor/DonorDashboard';
import DonationHistory from './components/donor/DonationHistory';
import BloodRequests from './components/donor/BloodRequests';
import DonorRewards from './components/donor/DonorRewards';

// Doctor Components
import DoctorDashboard from './components/doctor/DoctorDashboard';
import DoctorPatients from './components/doctor/DoctorPatients';
import CommunityQueries from './components/doctor/CommunityQueries';
import TransfusionNotes from './components/doctor/TransfusionNotes';

// Hospital Components
import HospitalDashboard from './components/hospital/HospitalDashboard';
import BloodInventory from './components/hospital/BloodInventory';
import HospitalRequests from './components/hospital/HospitalRequests';
import DonorActivity from './components/hospital/DonorActivity';

// Shared Components
import Chatbot from './components/Chatbot';
import CommunityForum from './components/CommunityForum';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Role-based Route Component
const RoleRoute = ({ role, children }) => {
  return (
    <ProtectedRoute allowedRoles={[role]}>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Patient Routes */}
            <Route
              path="/patient/dashboard"
              element={
                <RoleRoute role="patient">
                  <PatientDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/schedule"
              element={
                <RoleRoute role="patient">
                  <TransfusionSchedule />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/health"
              element={
                <RoleRoute role="patient">
                  <PatientHealth />
                </RoleRoute>
              }
            />
            <Route
              path="/patient/community"
              element={
                <RoleRoute role="patient">
                  <CommunityForum />
                </RoleRoute>
              }
            />
                                    <Route
                          path="/patient/chatbot"
                          element={
                            <RoleRoute role="patient">
                              <Chatbot />
                            </RoleRoute>
                          }
                        />
                        <Route
                          path="/patient/history"
                          element={
                            <RoleRoute role="patient">
                              <PatientHistory />
                            </RoleRoute>
                          }
                        />

            {/* Donor Routes */}
            <Route
              path="/donor/dashboard"
              element={
                <RoleRoute role="donor">
                  <DonorDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/donor/history"
              element={
                <RoleRoute role="donor">
                  <DonationHistory />
                </RoleRoute>
              }
            />
            <Route
              path="/donor/requests"
              element={
                <RoleRoute role="donor">
                  <BloodRequests />
                </RoleRoute>
              }
            />
            <Route
              path="/donor/community"
              element={
                <RoleRoute role="donor">
                  <CommunityForum />
                </RoleRoute>
              }
            />
                                    <Route
                          path="/donor/chatbot"
                          element={
                            <RoleRoute role="donor">
                              <Chatbot />
                            </RoleRoute>
                          }
                        />
                        <Route
                          path="/donor/rewards"
                          element={
                            <RoleRoute role="donor">
                              <DonorRewards />
                            </RoleRoute>
                          }
                        />

            {/* Doctor Routes */}
            <Route
              path="/doctor/dashboard"
              element={
                <RoleRoute role="doctor">
                  <DoctorDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/doctor/patients"
              element={
                <RoleRoute role="doctor">
                  <DoctorPatients />
                </RoleRoute>
              }
            />
            <Route
              path="/doctor/queries"
              element={
                <RoleRoute role="doctor">
                  <CommunityQueries />
                </RoleRoute>
              }
            />
            <Route
              path="/doctor/notes"
              element={
                <RoleRoute role="doctor">
                  <TransfusionNotes />
                </RoleRoute>
              }
            />

            {/* Hospital Routes */}
            <Route
              path="/hospital/dashboard"
              element={
                <RoleRoute role="hospital">
                  <HospitalDashboard />
                </RoleRoute>
              }
            />
            <Route
              path="/hospital/inventory"
              element={
                <RoleRoute role="hospital">
                  <BloodInventory />
                </RoleRoute>
              }
            />
            <Route
              path="/hospital/requests"
              element={
                <RoleRoute role="hospital">
                  <HospitalRequests />
                </RoleRoute>
              }
            />
            <Route
              path="/hospital/donors"
              element={
                <RoleRoute role="hospital">
                  <DonorActivity />
                </RoleRoute>
              }
            />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App; 