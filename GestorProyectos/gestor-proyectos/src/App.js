import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import SingAuth from './components/SingAuth';
import Dashboard from './components/Dashboard';
import CreateProject from './components/CreateProject';


//Componente para proteger las rutas
const PrivateRouter = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/singauth" element={<SingAuth />} />
        <Route path="/" element={
          <PrivateRouter>
            <Dashboard />
          </PrivateRouter>
        } />

        <Route path="/createproject" element={
          <PrivateRouter>
            <CreateProject />
          </PrivateRouter>
        } />

      </Routes>
    </Router>
  )
}
export default App;