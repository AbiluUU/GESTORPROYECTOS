import React from 'react';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { useAuth, AuthProvider } from './context/AuthContext';



import Login from './components/Login';

import SignAuth from './components/SignAuth'; // componente para registro

import Dashboard from './components/Dashboard';

import CreateProject from './components/CreateProject';

import EditProject from './components/EditProject'; // <-- Importar aquí



const PrivateRoute = ({ children }) => {

 const { currentUser, loading } = useAuth();



 if (loading) return <p>Cargando...</p>;



 return currentUser ? children : <Navigate to="/login" />;

};



function App() {

 return (

  <AuthProvider>

   <Router>

    <Routes>

     {/* Rutas públicas */}

     <Route path="/login" element={<Login />} />

     <Route path="/signup" element={<SignAuth />} /> {/* Aquí cambio signauth por signup */}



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

      path="/create-project"

      element={

       <PrivateRoute>

        <CreateProject />

       </PrivateRoute>

      }

     />

     {/* Nueva ruta para editar proyecto */}

     <Route

      path="/edit-project/:id"

      element={

       <PrivateRoute>

        <EditProject />

       </PrivateRoute>

      }

     />

    </Routes>

   </Router>

  </AuthProvider>

 );

}



export default App;