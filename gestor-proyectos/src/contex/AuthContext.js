import { createContext,useContext,useState,useEffect, Children } from "react";
import { onAuthStateChanged,createUserWithEmailAndPassword,
    signInWithEmailAndPassword,signOut } from "firebase/auth";
import { auth } from "../firebase";

const AuthContex =createContext();
export const useAuth=()=>{
    return useContext(AuthContex);
}

export const AuthProvider=({Children})=>{
    const[currentUser,setCurrentUser]=useState(null);
    const[loading,setLoading]=useState(true);

    const signup=async(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password);
    };

    const login =(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password)
    };

    const logout=()=>{
        return signOut(auth);
    };
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(user)=>{
            setCurrentUser(user);
            setLoading(false);
        });
        return unsubscribe;
    },[]);
    const value={
        currentUser,
        signup,
        login,
        logout
    };

    return(
        <AuthContex.Provider value={value}>
            {!loading && Children}
        </AuthContex.Provider>
    );
 
};