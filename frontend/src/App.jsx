import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// We will create these pages soon
import LandingPage from './pages/public/LandingPage';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import ProtectedRoute from './components/ProtectedRoute';

import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';
import MyPrescriptions from './pages/patient/MyPrescriptions';
import MedicalHistory from './pages/patient/MedicalHistory';
import LabReports from './pages/patient/LabReports';
import PatientProfile from './pages/patient/PatientProfile';

import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import PatientDetails from './pages/doctor/PatientDetails';
import CreatePrescription from './pages/doctor/CreatePrescription';
import DoctorPrescriptions from './pages/doctor/DoctorPrescriptions';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageDoctors from './pages/admin/ManageDoctors';
import AddDoctor from './pages/admin/AddDoctor';
import ManagePatients from './pages/admin/ManagePatients';
import ManageAppointments from './pages/admin/ManageAppointments';
import ManageReports from './pages/admin/ManageReports';
import Analytics from './pages/admin/Analytics';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 flex flex-col">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Patient Routes */}
              <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']} />}>
                <Route path="dashboard" element={<PatientDashboard />} />
                <Route path="book-appointment" element={<BookAppointment />} />
                <Route path="appointments" element={<MyAppointments />} />
                <Route path="prescriptions" element={<MyPrescriptions />} />
                <Route path="medical-history" element={<MedicalHistory />} />
                <Route path="lab-reports" element={<LabReports />} />
                <Route path="profile" element={<PatientProfile />} />
                <Route index element={<Navigate to="/patient/dashboard" replace />} />
              </Route>

              {/* Doctor Routes */}
              <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']} />}>
                <Route path="dashboard" element={<DoctorDashboard />} />
                <Route path="appointments" element={<DoctorAppointments />} />
                <Route path="patients/:id" element={<PatientDetails />} />
                <Route path="prescriptions/create/:appointmentId" element={<CreatePrescription />} />
                <Route path="prescriptions" element={<DoctorPrescriptions />} />
                <Route index element={<Navigate to="/doctor/dashboard" replace />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="doctors" element={<ManageDoctors />} />
                <Route path="doctors/add" element={<AddDoctor />} />
                <Route path="patients" element={<ManagePatients />} />
                <Route path="appointments" element={<ManageAppointments />} />
                <Route path="reports" element={<ManageReports />} />
                <Route path="analytics" element={<Analytics />} />
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <ToastContainer position="top-right" autoClose={3000} />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
