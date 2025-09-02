import React, { useState } from 'react';
import CommonInput from './CommonInput';
import '../assets/styles/Signin.css';

const Signin = () => {
    const [user, setUser] = useState({
        email: '',
        password: '',
    });

    const [error, setError] = useState({
        email: '',
        password: '',
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setUser((prev) => ({
            ...prev,
            [name]: value,
        }));
        setError((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    const handleInvalid = (e) => {
        e.preventDefault();
        const { name, validationMessage } = e.target;

        setError((prev) => ({
            ...prev,
            [name]: validationMessage,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (user.password !== user.confirmPassword) {
            setError((prev) => ({
                ...prev,
                confirmPassword: 'Password do not match',
            }));
        }

        const users = localStorage.getItem('users');

        const userEmail = users ? JSON.parse(users) : [];

        const newEmail = { email: user.email, password: user.password };

        const existing = userEmail.find((existinguser) => existinguser === newEmail.email);

        console.log(existing);
        if (existing) {
            console.error('Email already exists');
            return;
        }
        userEmail.push(newEmail);

        localStorage.setItem('users', JSON.stringify(userEmail));

        console.log('form is submitted');
    };

    const inputFields = [
        {
            label: 'Email',
            type: 'email',
            name: 'email',
            value: user.email,
            placeholder: 'Enter the email',
            pattern: '^[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}$',

            required: true,
            error: error.email,
        },

        {
            label: 'Password',
            type: 'password',
            name: 'password',
            value: user.password,
            placeholder: 'Enter the password',

            pattern: '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}',
            required: true,
            error: error.password,
        },
        {
            label: 'Confirm Password',
            type: 'password',
            name: 'confirmPassword',
            value: user.confirmPassword,

            placeholder: 'Re-enter the password',
            pattern: '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}',
            required: true,
            error: error.confirmPassword,
        },
    ];

    return (
        <div className='signin'>
            <div className='signin__form'>
                <h2>Sign-in Form</h2>
                <form onSubmit={handleSubmit}>
                    {inputFields.map((form) => (
                        <CommonInput
                            key={form.name}
                            inputData={form}
                            onChange={handleChange}
                            onInvalid={handleInvalid}
                        />
                    ))}
                    <button type='submit' className='signin__form__button'>
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};
export default Signin;
