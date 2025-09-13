import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import Login from './components/auth/Login.tsx';
import Register from './components/auth/register.tsx';
import Dashboard from './components/dashboard/Dashboard.tsx';

const AuthRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('token');
  if (token) {
    return <Navigate to="/dashboard" />;
  }
  return <>{children}</>;
};


const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
};

function App() {

  return (
      <Router>
        <AuthProvider>
            <Routes>


              <Route path="/login" element={
                <AuthRoute>
                  <Login />
                </AuthRoute>
              } />
              <Route path="/register" element={
                <AuthRoute>
                  <Register />
                </AuthRoute>
              } />

            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Navigate to="/dashboard" />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                 
                    <Dashboard />
           
                </ProtectedRoute>
              } 
            />
             
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </AuthProvider>
      </Router>
  )
}

export default App
