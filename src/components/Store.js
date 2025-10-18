import { configureStore } from '@reduxjs/toolkit';
import CounterReducer from './ReduxToolkit/Slice/CounterSlice';
import TodoReducer from './ReduxToolkit/Slice/TodoSlice';
import UserReducer from './ReduxToolkit/Slice/UserSlice';
import { countReducer } from './Redux/CounterRedux/Reducers';
import { userReducer } from './Redux/UserRedux/UserReducer';
import ProductReducer from './ReduxToolkit/Slice/ProductSlice';
import postsReducer from './ReduxToolkit/Slice/PostSlice';
import cardReducer from './ReduxToolkit/Slice/CardSlice';
import authReducer from './ReduxSaga/Slice/authSlice';
import productCardReducer from './ReduxToolkit/Slice/ProductCartSlice';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './ReduxSaga/Sagas/rootSaga';
import productReducer from './ReduxSaga/Slice/productSlice';
import UserlistReducer from './Review/redux/UserlistSlice';

const sagaMiddleware = createSagaMiddleware();

const Store = configureStore({
    reducer: {
        counter: CounterReducer,
        todos: TodoReducer,
        users: UserReducer,
        //counter: countReducer,
        //users: userReducer,
        //products: ProductReducer,
        posts: postsReducer,
        card: cardReducer,
        auth: authReducer,
        product: productReducer,
        userlist: UserlistReducer,
        productCards: productCardReducer,
    },
    middleware:  (getDefaultMiddleware) => getDefaultMiddleware(),
});


export default Store;
