import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, deleteUser, editUser } from '../Slice/UserSlice';
//import { addUser,deleteUser,editUser } from "../../Redux/UserRedux/UserCreators";

const Users = () => {
    const [user, setUser] = useState({
        name: '',
        email: '',
    });
    const [editId, setEditId] = useState(null);
    const userDetails = useSelector((state) => state.users?.usersDetails || []);

    const dispatch = useDispatch();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editId) {
            dispatch(
                editUser({
                    id: editId,
                    user: user,
                }),
            );
            setEditId(null);
        } else {
            dispatch(
                addUser({
                    id: Date.now(),
                    ...user,
                }),
            );
        }
        setUser({ name: '', email: '' });
    };
    const formFields = [
        {
            name: 'name',
            type: 'text',
            placeholder: 'Enter the name',
            value: user.name,
        },
        {
            name: 'email',
            type: 'email',
            placeholder: 'Enter the email',
            value: user.email,
        },
    ];

    const handleEdit = (userdata) => {
        setUser({ name: userdata.name, email: userdata.email });
        setEditId(userdata.id);
    };

    const handleDelete = (id) => {
        dispatch(deleteUser({ id }));
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                {formFields.map((field, index) => (
                    <input
                        input={index}
                        name={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={field.value}
                        onChange={handleChange}
                    />
                ))}
                <button type='submit'>{editId ? 'Update-User' : 'Add-User'}</button>
            </form>
            <table cellPadding='15px' cellSpacing='4px' style={{ border: '4px solid black' }}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {userDetails.map((userDetail) => (
                        <tr key={userDetail.id}>
                            <td>{userDetail.id}</td>
                            <td>{userDetail.name}</td>
                            <td>{userDetail.email}</td>
                            <td>
                                <button onClick={() => handleEdit(userDetail)}>Edit</button>
                            </td>
                            <td>
                                <button onClick={() => handleDelete(userDetail.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Users;
