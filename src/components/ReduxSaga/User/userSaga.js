import { call, put, takeLatest } from 'redux-saga/effects';
import { loginRequest, loginSuccess, loginFailed } from '../Slice/authSlice';

const fetchUserData = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 1) {
                resolve({ id: 1, name: 'senthil' });
            } else {
                reject(new Error('User not Found'));
            }
        }, 3000);
    });
};

export function* fetchUser(action) {
    try {
        const user = yield call(fetchUserData, action.payload);
        yield put(loginSuccess(user));
    } catch (error) {
        yield put(loginFailed(error.message));
    }
}

export function* watchLoginRequest() {
    yield takeLatest(loginRequest.type, fetchUser);
}
