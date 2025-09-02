import React, { Fragment, useReducer, useState } from 'react';

const reducer = (state, action) => {
    switch (action.type) {
        case 'add':
            return [
                ...state,
                {
                    id: Date.now(),
                    task: action.task,
                },
            ];

        case 'remove':
            return state.filter((todo) => todo.id !== action.id);

        default:
            return [...state];
    }
};

const Todo = () => {
    const [text, setText] = useState('');
    const [state, dispatch] = useReducer(reducer, []);

    const addTodo = () => {
        if (text.trim() === '') {
            return;
        }

        dispatch({ type: 'add', task: text });
        setText('');
    };

    return (
        <div>
            <input
                type='text'
                value={text}
                placeholder='Enter the actividy'
                onChange={(e) => setText(e.target.value)}
            />

            <button type='button' onClick={addTodo}>
                Add acticity
            </button>

            <ul>
                {state.map((activity) => (
                    <Fragment key={activity.id}>
                        <li key={activity.id}>{activity.task}</li>
                        <button
                            type='button'
                            onClick={() => dispatch({ type: 'remove', id: activity.id })}
                        >
                            Delete
                        </button>
                    </Fragment>
                ))}
            </ul>
        </div>
    );
};

export default Todo;
