import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contex/AuthContext";

import Login from "./components/Login";
import SignAuth from "./components/SignAuth";
import Dashboard from "./components/Dashboard";
import CreateProject from "./components/CreateProject";

// Componente de protección de rutas privadas
const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignAuth />} />

        {/* Rutas privadas */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/createproject"
          element={
            <PrivateRoute>
              <CreateProject />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
