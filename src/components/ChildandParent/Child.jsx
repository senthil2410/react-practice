import React from 'react';

const Child = ({ handleIncrement, handleDecrement, user, setUser }) => {
    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    return (
        <div>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>

            <form>
                <input
                    type='text'
                    name='username'
                    placeholder='Username'
                    value={user.username}
                    onChange={handleChange}
                />
            </form>
        </div>
    );
};

export default Child;
