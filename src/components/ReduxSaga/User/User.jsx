import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest } from '../Slice/authSlice';

const User = () => {
    const [id, setId] = useState(1);
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const error = useSelector((state) => state.auth.error);
    const loading = useSelector((state) => state.auth.loading);

    return (
        <div>
            <input
                type='number'
                placeholder='Enter the id'
                value={id}
                onChange={(e) => setId(Number(e.target.value))}
            />
            <button type='button' onClick={() => dispatch(loginRequest(id))}>
                {loading ? 'Fetching-User' : 'Fetch-User'}
            </button>
            {error && <p style={{ color: 'red' }}>There is some error while fetching data</p>}
            {user && <h1>{user.name}</h1>}
        </div>
    );
};

export default User;
