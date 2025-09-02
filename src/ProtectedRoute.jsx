import React, { useContext } from 'react';
import AuthContext from './components/context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedroles }) => {
    const { user } = useContext(AuthContext);

    if (!user) {
        return <Navigate to='/login' />;
    } else if (allowedroles && !allowedroles.includes(user.role)) {
        return <h2>Acces denied for this route</h2>;
    }

    return children;
};

export default ProtectedRoute;
