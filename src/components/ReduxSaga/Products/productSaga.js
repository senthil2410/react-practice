import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import {
    fetchProductsFailure,
    fetchProductsSuccess,
    fetchProductsRequest,
} from '../Slice/productSlice';

const fetchProductApi = () => {
    return axios.get('https://fakestoreapi.com/products');
};

export function* fetchProductsSaga() {
    try {
        const response = yield call(fetchProductApi);
        yield put(fetchProductsSuccess(response.data));
    } catch (error) {
        yield put(fetchProductsFailure(error.message));
    }
}

export function* watchFetchProducts() {
    yield takeLatest(fetchProductsRequest.type, fetchProductsSaga);
}
