import React, { useContext } from 'react';
import AuthContext from './components/context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div>
            <h2>{user.username}</h2>
            <p>Role: {user.role}</p>
            <button onClick={logout}>logout</button>
        </div>
    );
};

export default Dashboard;
