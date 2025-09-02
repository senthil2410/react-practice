import React, { useEffect, useState } from 'react';
import useFetch from '../Hooks/Fetch';
import Modal from './Modal';
const AlertBox = () => {
    const [open, setOpen] = useState(false);

    const { data } = useFetch('https://jsonplaceholder.typicode.com/users');

    const [userData, setUserData] = useState([]);

    const [id, setid] = useState(null);
    useEffect(() => {
        if (data) {
            setUserData(data);
        }
    }, [data]);

    const handleDelete = (id) => {
        setOpen(true);
        setid(id);
    };
    const handleRemove = () => {
        setUserData((prev) => prev.filter((user) => user.id !== id));
        setOpen(false);
    };

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {userData?.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <button onClick={() => handleDelete(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {open && (
                <Modal isOpen={open} onClose={() => setOpen(false)}>
                    <>
                        <p>Are sure to delte the content?</p>
                        <button onClick={() => handleRemove()}>Yes</button>
                        <button onClick={() => setOpen(false)}> No</button>
                    </>
                </Modal>
            )}
        </div>
    );
};

export default AlertBox;
