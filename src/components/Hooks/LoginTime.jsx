import React, { useEffect, useState } from 'react';
import useFetch from './Fetch';

const LoginTime = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginTime, setLoginTime] = useState(0);
    const [totalTime, setTotalTime] = useState(0);
    const [sessiontime, setSessionTime] = useState(0);

    const handleLogin = () => {
        if (!isLoggedIn) {
            setIsLoggedIn(true);
            setLoginTime(Date.now());
            setSessionTime(0);
        }
    };

    const handleLogout = () => {
        if (isLoggedIn) setIsLoggedIn(false);
        const time = Math.floor((Date.now() - loginTime) / 1000);
        setTotalTime((prev) => prev + time);
        setLoginTime(0);
    };
    useEffect(() => {
        let timer;
        if (isLoggedIn) {
            timer = setInterval(() => {
                const time = Math.floor((Date.now() - loginTime) / 1000);
                setSessionTime(time);
            }, 1000);
        }

        return () => {
            clearInterval(timer);
        };
    }, [isLoggedIn, loginTime]);

    return (
        <div>
            <button onClick={handleLogin}>login</button>
            <button onClick={handleLogout} disabled={!isLoggedIn}>
                logout
            </button>
            <p>
                <strong>Session Time</strong>
                {sessiontime}
            </p>
            <p>
                <strong>Total Time</strong>
                {totalTime}
            </p>
        </div>
    );
};

export default LoginTime;
