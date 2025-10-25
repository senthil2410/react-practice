import React, { createContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (username, password) => {
        if (username === 'admin' && password === 'admin737373') {
            const user = { username, role: 'admin' };

            setUser(user);
            localStorage.setItem('user', JSON.stringify(user));
            return true;
        } else if (username === 'user' && password === 'user737373') {
            const user = { username, role: 'user' };

            setUser(user);
            localStorage.setItem('user', JSON.stringify(user));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export default AuthContext;
