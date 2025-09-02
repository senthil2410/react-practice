import { createSlice } from '@reduxjs/toolkit';

const UserSlice = createSlice({
    name: 'users',
    initialState: {
        usersDetails: [],
    },
    reducers: {
        addUser: (state, action) => {
            state.usersDetails.push(action.payload);
        },
        editUser: (state, action) => {
            state.usersDetails = state.usersDetails.map((user) =>
                user.id === action.payload.id ? { ...user, ...action.payload.user } : user,
            );
        },
        deleteUser: (state, action) => {
            state.usersDetails = state.usersDetails.filter((user) => user.id !== action.payload.id);
        },
    },
});

export const { addUser, editUser, deleteUser } = UserSlice.actions;

export default UserSlice.reducer;
