import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, updateTodo, deleteTodo, toggleTodo } from '../Slice/TodoSlice';

const Todos = () => {
    const [text, setText] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [edit, setEdit] = useState('');
    const dispatch = useDispatch();
    const { todos } = useSelector((state) => state.todos);

    const handleAdd = () => {
        if (text.trim() === '') {
            return;
        }

        dispatch(
            addTodo({
                id: Date.now(),
                activity: text,
                isCompleted: false,
            }),
        );

        setText('');
    };

    const handleEdit = (todo) => {
        setEditingId(todo.id);
        setEdit(todo.activity);
    };

    const handleUpdate = () => {
        if (edit.trim() === '') {
            return;
        }

        dispatch(
            updateTodo({
                id: editingId,
                activity: edit,
                isCompleted: todos.find((t) => t.id === editingId)?.isCompleted,
            }),
        );

        setEditingId(null);
        setEdit('');
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEdit('');
    };

    return (
        <div>
            <h2>Todo List</h2>

            <div>
                <input
                    type='text'
                    placeholder='Enter task'
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button onClick={handleAdd}>Add</button>
            </div>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {editingId === todo.id ? (
                            <div>
                                <input
                                    type='text'
                                    value={edit}
                                    onChange={(e) => setEdit(e.target.value)}
                                />
                                <button onClick={handleUpdate}>save</button>
                                <button onClick={cancelEdit}>cancel</button>
                            </div>
                        ) : (
                            <div>
                                <span
                                    style={{
                                        textDecoration: todo.isCompleted ? 'line-through' : 'none',
                                    }}
                                >
                                    {todo.activity}
                                </span>
                                <button onClick={() => handleEdit(todo)}>Edit</button>

                                <button onClick={() => dispatch(toggleTodo({ id: todo.id }))}>
                                    Complete
                                </button>

                                <button onClick={() => dispatch(deleteTodo({ id: todo.id }))}>
                                    Delete
                                </button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todos;
