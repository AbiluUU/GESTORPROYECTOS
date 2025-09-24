import { createContext, useContext, useState, useEffect } from "react";

import {

 onAuthStateChanged,

 createUserWithEmailAndPassword,

 signInWithEmailAndPassword,

 signOut,

} from "firebase/auth";

import { auth } from "../firebase";



// Crear el contexto

const AuthContext = createContext();



// Hook para usar el contexto

export const useAuth = () => {

 return useContext(AuthContext);

};



// Proveedor de autenticación

export const AuthProvider = ({ children }) => {

 const [currentUser, setCurrentUser] = useState(null);

 const [loading, setLoading] = useState(true);



 // Funciones de autenticación

 const signup = (email, password) => {

  return createUserWithEmailAndPassword(auth, email, password);

 };



 const login = (email, password) => {

  return signInWithEmailAndPassword(auth, email, password);

 };



 const logout = () => {

  return signOut(auth);

 };



 // Detectar cambios de estado de autenticación

 useEffect(() => {

  const unsubscribe = onAuthStateChanged(auth, (user) => {

   setCurrentUser(user);

   setLoading(false);

  });



  return unsubscribe;

 }, []);



 const value = {

  currentUser,

  signup,

  login,

  logout,

 };



 return (

  <AuthContext.Provider value={value}>

   {!loading && children}

  </AuthContext.Provider>

 );

};