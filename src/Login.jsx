import React, { useContext, useState } from 'react';
import AuthContext from './components/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from './components/context/ThemeContext';

const Login = () => {
    const [user, setUser] = useState({
        username: '',
        password: '',
    });

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const { theme, toggleTheme } = useContext(ThemeContext);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setUser((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const sucess = login(user.username, user.password);
        if (sucess) {
            navigate('/dashboard');
        } else {
            alert('Invalid credientails');
        }
    };

    const formdata = [
        {
            name: 'username',
            type: 'text',
            placeholder: 'Enter the username',
            value: user.username,
        },
        {
            name: 'password',
            type: 'password',
            placeholder: 'Enter the password',
            value: user.password,
        },
    ];

    return (
        <div
            style={{
                backgroundColor: theme === 'dark' ? 'black' : 'white',
                color: theme === 'dark' ? 'white' : 'black',
                height: '100vh',
            }}
        >
            <button type='button' onClick={toggleTheme} aria-label="theme" >
                theme
            </button>
            <form onSubmit={handleSubmit} aria-label='login-form'>
                {formdata.map((form,index) => (
                    <input
                        key={index}
                        name={form.name}
                        type={form.type}
                        placeholder={form.placeholder}
                        value={form.value}
                        onChange={handleChange}
                    />
                ))}

                <button type='submit'>lOGIN</button>
            </form>
        </div>
    );
};

export default Login;
