import { ADDUSER, EDITUSER, DELETEUSER } from './UserTypes';

export const addUser = (user) => ({
    type: ADDUSER,
    payload: user,
});

export const editUser = (id, userData) => ({
    type: EDITUSER,
    payload: { id, user: userData },
});

export const deleteUser = (id) => ({
    type: DELETEUSER,
    payload: { id },
});
