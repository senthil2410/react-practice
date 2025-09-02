import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../Fetch';

const UserDetails = () => {
    const { id } = useParams();
    const url = `https://jsonplaceholder.typicode.com/users${id}`;
    const { data } = useFetch(url);
    console.log(data);

    return (
        <div>
            <h1>{data?.name}</h1>
            <p>{data?.username}</p>
            <p>{data?.email}</p>
            <p>{data?.address.city}</p>
            <p>{data?.address.pincode}</p>
            <p>{data?.phone}</p>
        </div>
    );
};

export default UserDetails;
