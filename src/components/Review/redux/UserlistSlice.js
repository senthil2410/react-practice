import { createSlice } from '@reduxjs/toolkit';

const UserlistSlice = createSlice({
    name: 'user',
    initialState: { data: null, loading: false, error: null },

    reducers: {
        fetchUserStart(state) {
            state.loading = true;
            state.error = null;
        },

        fetchUserSuccess(state, action) {
            state.loading = false;
            state.data = action.payload;
        },

        fetchUserFailure(state, action) {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchUserStart, fetchUserSuccess, fetchUserFailure } = UserlistSlice.actions;

export default UserlistSlice.reducer;
