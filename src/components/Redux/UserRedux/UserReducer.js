import { ADDUSER, EDITUSER, DELETEUSER } from './UserTypes';

const initialState = {
    usersDetails: [],
};

export const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADDUSER:
            return {
                ...state,
                usersDetails: [...state.usersDetails, action.payload],
            };

        case EDITUSER:
            return {
                ...state,
                usersDetails: state.usersDetails.map((user) =>
                    user.id === action.payload.id ? { ...user, ...action.payload.user } : user,
                ),
            };

        case DELETEUSER:
            return {
                ...state,
                usersDetails: state.usersDetails.filter((user) => user.id !== action.payload.id),
            };

        default:
            return state;
    }
};
