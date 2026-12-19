
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Home from './pages/Home/Home';
import Jobs from './pages/Jobs/Jobs';
import JobDetails from './pages/JobDetails/JobDetails';
import Companies from './pages/Companies/Companies';
import CompanyDetails from './pages/CompanyDetails/CompanyDetails';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Login from './pages/Auth/Login/Login';
import Register from './pages/Auth/Register/Register';
import ForgotPassword from './pages/Auth/ForgotPassword/ForgotPassword';
import VerifyEmail from './pages/Auth/VerifyEmail/VerifyEmail';
import Dashboard from './pages/Candidate/Dashboard/Dashboard';
import Profile from './pages/Candidate/Profile/Profile';
import Resume from './pages/Candidate/Resume/Resume';
import SavedJobs from './pages/Candidate/SavedJobs/SavedJobs';
import Applications from './pages/Candidate/Applications/Applications';
import Notifications from './pages/Candidate/Notifications/Notifications';
import Settings from './pages/Candidate/Settings/Settings';
import EmployerDashboard from './pages/Employer/Dashboard/Dashboard';
import CompanyProfile from './pages/Employer/CompanyProfile/CompanyProfile';
import CreateJob from './pages/Employer/CreateJob/CreateJob';
import ManageJobs from './pages/Employer/ManageJobs/ManageJobs';
import Applicants from './pages/Employer/Applicants/Applicants';
import EmployerNotifications from './pages/Employer/Notifications/Notifications';
import EmployerSettings from './pages/Employer/Settings/Settings';
import AdminDashboard from './pages/Admin/Dashboard/Dashboard';
import EmployerApprovals from './pages/Admin/EmployerApprovals/EmployerApprovals';
import UserManagement from './pages/Admin/UserManagement/UserManagement';
import JobModeration from './pages/Admin/JobModeration/JobModeration';
import AdminReports from './pages/Admin/Reports/Reports';

function AppContent() {
  const location = useLocation();

  const isDashboardRoute =
    location.pathname.startsWith('/candidate') ||
    location.pathname.startsWith('/employer') ||
    location.pathname.startsWith('/admin');

    return (
      <>
        {!isDashboardRoute && <Navbar />}

        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/candidate/dashboard" element={<Dashboard />} />
        <Route path="/candidate/profile" element={<Profile />} />
        <Route path="/candidate/resume" element={<Resume />} />
        <Route path="/candidate/saved-jobs" element={<SavedJobs />} />
        <Route path="/candidate/applications" element={<Applications />} />
        <Route path="/candidate/notifications" element={<Notifications />} />
        <Route path="/candidate/settings" element={<Settings />} />
        <Route path="/employer/dashboard" element={<EmployerDashboard />} />
        <Route path="/employer/company" element={<CompanyProfile />} />
        <Route path="/employer/jobs/create" element={<CreateJob />} />
        <Route path="/employer/jobs" element={<ManageJobs />} />
        <Route path="/employer/applicants" element={<Applicants />} />
        <Route path="/employer/notifications" element={<EmployerNotifications />} />
        <Route path="/employer/settings" element={<EmployerSettings />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/employers" element={<EmployerApprovals />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/jobs" element={<JobModeration />} />
        <Route path="/admin/reports" element={<AdminReports />} />
      </Routes>

        {!isDashboardRoute && <Footer />}
      </>
    )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
