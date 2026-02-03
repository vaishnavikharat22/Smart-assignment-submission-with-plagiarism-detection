import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import CreateAssignment from './pages/CreateAssignment';
import AssignmentView from './pages/AssignmentView';

// Wrapper to redirect based on role
const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'TEACHER') return <Navigate to="/teacher-dashboard" />;
  if (user.role === 'STUDENT') return <Navigate to="/student-dashboard" />;
  return <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', background: 'var(--background-color)' }}>
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route path="/" element={<DashboardRedirect />} />
              
              <Route path="/student-dashboard" element={
                <ProtectedRoute allowedRoles={['STUDENT']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />

               <Route path="/teacher-dashboard" element={
                <ProtectedRoute allowedRoles={['TEACHER']}>
                  <TeacherDashboard />
                </ProtectedRoute>
              } />

              <Route path="/create-assignment" element={
                 <ProtectedRoute allowedRoles={['TEACHER']}>
                   <CreateAssignment />
                 </ProtectedRoute>
              } />

              <Route path="/assignment/:id" element={
                 <ProtectedRoute allowedRoles={['STUDENT', 'TEACHER']}>
                   <AssignmentView />
                 </ProtectedRoute>
              } />

            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
