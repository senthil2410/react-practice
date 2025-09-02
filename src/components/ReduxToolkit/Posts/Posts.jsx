import React from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPost, deletePost } from '../Slice/PostSlice';

const Posts = () => {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.posts.posts);
    const error = useSelector((state) => state.posts.error);
    const status = useSelector((state) => state.posts.status);

    const [newPost, setNewPost] = useState({ title: '', body: '' });

    const handlePost = () => {
        const { title, body } = newPost;
        if (title && body) {
            dispatch(addPost({ title, body }));
            setNewPost({ title: '', body: '' });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewPost((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleDelete = (id) => {
        dispatch(deletePost(id));
    };

    return (
        <div>
            <input type='text' name='title' value={newPost.title} onChange={handleChange} />
            <textarea
                name='body'
                value={newPost.body}
                onChange={handleChange}
                placeholder='Enter the content here'
            />
            <button onClick={handlePost}>Add-Post</button>

            {status === 'pending' && <p>Loading...</p>}
            {status === 'failed' && <p>Error : {error}</p>}

            <div>
                {posts.length === 0 && <p>No post avaible</p>}
                {posts.map((post) => (
                    <div key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <button onClick={() => handleDelete(post.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Posts;
