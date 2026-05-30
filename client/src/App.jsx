import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { JobProvider } from './context/JobContext';

// Pages
import Home from './pages/Home';
import JobListings from './pages/JobListings';
import JobDetail from './pages/JobDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployerDashboard from './pages/EmployerDashboard';
import CandidateDashboard from './pages/CandidateDashboard';
import PostJob from './pages/PostJob';
import Apply from './pages/Apply';
import JobApplicants from './pages/JobApplicants';

// Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <JobProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/jobs" element={<JobListings />} />
                  <Route path="/jobs/:id" element={<JobDetail />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Protected Candidate Routes */}
                  <Route element={<ProtectedRoute allowedRoles={['CANDIDATE']} />}>
                    <Route path="/dashboard/candidate" element={<CandidateDashboard />} />
                    <Route path="/apply/:id" element={<Apply />} />
                  </Route>

                  {/* Protected Employer Routes */}
                  <Route element={<ProtectedRoute allowedRoles={['EMPLOYER']} />}>
                    <Route path="/dashboard/employer" element={<EmployerDashboard />} />
                    <Route path="/post-job" element={<PostJob />} />
                    <Route path="/dashboard/employer/jobs/:jobId/applicants" element={<JobApplicants />} />
                  </Route>
                </Routes>
              </main>
              <Footer />
            </div>
          </JobProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;