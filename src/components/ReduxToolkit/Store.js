import { configureStore } from '@reduxjs/toolkit';
import CounterReducer from './Counter/CounterSlice';
import TodoReducer from './Todos/TodoSlice';
import UserReducer from './Users/UserSlice';
import { countReducer } from '../Redux/CounterRedux/Reducers';
import { userReducer } from '../Redux/UserRedux/UserReducer';
import ProductReducer from './Product/ProductSlice';
import postsReducer from './Posts/PostSlice';
import cardReducer from './Card/CardSlice';

const Store = configureStore({
  reducer: {
    counter: CounterReducer,
    todos: TodoReducer,
    users: UserReducer,
    //counter: countReducer,
    //users: userReducer,
    products: ProductReducer,
    posts: postsReducer,
    card: cardReducer,
  },
});

export default Store;
