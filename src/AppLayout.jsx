import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';

const AppLayout = () => {
    return (
        <div style={{ display: 'flex', height: '100vh', flexDirection: 'column' }}>
            <header style={{ backgroundColor: 'gray', padding: '5px' }}>
                <Header /> 
            </header>
            <main style={{ flex: 1 }}>
                <Outlet />
            </main>
            <footer style={{ backgroundColor: 'gray', padding: '5px' }}>footer</footer>
        </div>
    );
};

export default AppLayout;
