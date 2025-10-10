import React from 'react';

const UserDetails = ({ user }) => {
    return (
        <div>
            <h1>Name {user.name}</h1>
            <p>Email {user.email}</p>
            <p>Compnay {user.company.name}</p>
            <p>Department {user.company.department}</p>
        </div>
    );
};

export default UserDetails;
