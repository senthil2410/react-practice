import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, reset } from '../Slice/CounterSlice';
// import { increment } from "../../Redux/CounterRedux/ActionCreators";
// import { decrement } from "../../Redux/CounterRedux/ActionCreators";
// import { reset } from "../../Redux/CounterRedux/ActionCreators";

const Counter = () => {
    const inputref = useRef();
    const dispatch = useDispatch();
    const count = useSelector((state) => state.counter.count);

    return (
        <div>
            <h3>Counter-Redux</h3>
            <p>
                <strong>{count}</strong>
            </p>
            <input type='number' ref={inputref} placeholder='Enter the number' />
            <button
                type='button'
                onClick={() => dispatch(increment(Number(inputref.current.value)))}
            >
                Increment
            </button>
            <button
                type='button'
                onClick={() => dispatch(decrement(Number(inputref.current.value)))}
            >
                Decrement
            </button>
            <button type='button' onClick={() => dispatch(reset())}>
                Reset
            </button>
        </div>
    );
};

export default Counter;
