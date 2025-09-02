import React, { useState } from 'react';
import Child from './Child';

Child;

const Parent = () => {
    const [count, setCount] = useState(0);
    const [user, setUser] = useState({ username: '' });

    const handleIncrement = () => {
        setCount(count + 1);
    };
    const handleDecrement = () => {
        setCount(count - 1);
    };

    return (
        <>
            <h3>Changing the parent state based on parent child component </h3>
            <h3>{count}</h3>

            <p>
                <strong>{user.email}</strong>
            </p>
            <p>
                <strong>{user.username}</strong>
            </p>

            <Child
                handleIncrement={handleIncrement}
                handleDecrement={handleDecrement}
                user={user}
                setUser={setUser}
            />
        </>
    );
};
export default Parent;
