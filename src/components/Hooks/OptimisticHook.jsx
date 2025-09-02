import axios from 'axios';

import React, { useOptimistic, useState, useTransition } from 'react';

const OptimisticList = () => {
    const [user, setUser] = useState({
        username: '',
        email: '',
        password: '',
    });
    const [userData, setUserData] = useState([]);
    const [isPending, startTransition] = useTransition();
    const [optimisticUser, setOptimisticUser] = useOptimistic(userData, (state, newUser) => [
        ...state,
        newUser,
    ]);

    const handleAddUser = async (event) => {
        event.preventDefault();

        const newUser = {
            id: Date.now(),
            username: user.username,
            email: user.email,
            password: user.password,
        };

        startTransition(() => {
            setOptimisticUser(newUser);
        });

        try {
            await axios.post('https://fakestoreapi.com/users', {
                username: user.username,
                email: user.email,
                password: user.password,
            });
            setUserData((prev) => [...prev, newUser]);
            setUser({ username: '', email: '', password: '' });
        } catch (error) {
            console.log('There is some error while posting the data');
        }
    };

    const inputs = [
        { name: 'username', type: 'text', placeholder: 'Add Username' },
        { name: 'email', type: 'email', placeholder: 'Add Email' },
        { name: 'password', type: 'password', placeholder: 'Add Password' },
    ];

    return (
        <div>
            <form onSubmit={handleAddUser}>
                {inputs.map(({ name, type, placeholder }) => (
                    <input
                        key={name}
                        type={type}
                        name={name}
                        value={user[name]}
                        placeholder={placeholder}
                        onChange={(e) => setUser({ ...user, [name]: e.target.value })}
                    />
                ))}
                <button type='submit' disabled={isPending}>
                    {isPending ? 'Adding' : 'Submit'}
                </button>
            </form>

            {optimisticUser.map((user) => (
                <div key={user.id}>
                    <p>{user.username}</p>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
};

export default OptimisticList;
