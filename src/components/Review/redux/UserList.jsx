import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserStart, fetchUserSuccess, fetchUserFailure } from './UserlistSlice';


const UserList = () => {
    const [userId, setUserID] = useState(1);
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector((state) => state.userlist);

    useEffect(() => {
        if (!userId) {
            return;
        }

        const fetchUser = async () => {
            dispatch(fetchUserStart());
            try {
                const response = await axios(`https://fakestoreapi.com/users/${userId}`);

                dispatch(fetchUserSuccess(response.data));
            } 
            catch (error) {
                dispatch(fetchUserFailure(error.message));
            }
        };

        fetchUser();
    }, [dispatch, userId]);

    if (loading) return <div>Loading</div>;
    if (error) return <div>Error: {error}</div>;
    if (!data) return <div>No user data</div>;

    return (
        <div>
            <button onClick={() => setUserID(userId + 1)}>next-user</button>
            <h3>User ID{data.id}</h3>
            <p>Username{data.username}</p>
            <p>Email {data.email}</p>
        </div>
    );
};

export default UserList;
