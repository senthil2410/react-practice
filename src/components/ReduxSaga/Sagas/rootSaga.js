import { all, fork } from 'redux-saga/effects';
import { watchLoginRequest } from '../User/userSaga';
import { watchFetchProducts } from '../Products/productSaga';

export default function* rootSaga() {
    yield all([fork(watchLoginRequest), fork(watchFetchProducts)]);
}
