import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "./Counter/CounterSlice";
import TodoReducer from "./Todos/TodoSlice";
import UserReducer from "./Users/UserSlice";
import { countReducer } from "../Redux/CounterRedux/Reducers";
import { userReducer } from "../Redux/UserRedux/UserReducer";

const Store = configureStore({
  reducer: {
    counter: CounterReducer,
    todos: TodoReducer,
    users: UserReducer,
    //counter: countReducer,
    //users: userReducer,
  },
});

export default Store;
