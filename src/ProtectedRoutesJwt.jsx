import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedRouteJwt = ({ children, allowedroles }) => {
    const token = localStorage.getItem("token");
     console.log(token);

    if (!token) {
    
        return <Navigate to="/login" />;
    }

    let user;

    try {
        user = jwtDecode(token);
    } 
    catch {
        return <Navigate to="/login" />;
    }

    if (allowedroles && !allowedroles.includes(user.role)) {
        return <h2>Access Denied: not allowed</h2>;
    }

    return children;
};

export default ProtectedRouteJwt;
