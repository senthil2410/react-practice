import React from "react";
import { AuthProvider } from "./components/context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import { Route, Routes } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import { ThemeProvider } from "./components/context/ThemeContext";
const AuthRoutes=()=>
{
    return(
  <AuthProvider>
  <ThemeProvider>
    <Routes> 
       <Route path="/login" element={<Login />}/>
       <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
       <Route path="/admin" element={<ProtectedRoute allowedroles={["admin"]}><h1>Welcome to Admin page</h1></ProtectedRoute>} />
    </Routes>
  </ThemeProvider>
   </AuthProvider>
    )
}

export default AuthRoutes;