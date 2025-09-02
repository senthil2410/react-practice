import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, loading: false, error: null },
    reducers: {
        loginRequest: (state) => {
            state.loading = true;
        },
        loginSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.error = null;
        },
        loginFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            state.user = null;
        },
    },
});

export const { loginRequest, loginFailed, loginSuccess } = authSlice.actions;

export default authSlice.reducer;
