import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const initialState=
{
    posts:[],
    status:'idle',
    error:null

}
export const addPost=createAsyncThunk(
    'posts/addpost',
    async({title,body},{rejectWithValue})=>
    {
        try{
            const response=await axios.post('https://jsonplaceholder.typicode.com/posts',
                {            
                    title,
                    body
                }
            )
            return response.data;
        }
        catch(err)
        {
          return rejectWithValue(err.message);
        }
    }
);

export const deletePost=createAsyncThunk(
    'posts/deletepost',
    async(id,{rejectWithValue})=>
    {
        try
        {
            await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
            return id;
        }
        catch(err)
        {
            return rejectWithValue(err.message);
        }
    }
);

const postsSlice=createSlice(
    {
        name:"posts",
        initialState,
        reducers: 
        {},
       extraReducers:(builder)=>
       {
           builder
            .addCase(addPost.pending,(state)=>
            {
                state.status='pending';
            })
            .addCase(addPost.fulfilled,(state,action)=>
            {
                state.status="succedded";
                state.posts.push(action.payload);
            })
            .addCase(addPost.rejected,(state,action)=>
            {
                state.status='failed';
                state.error=action.error.message;
            })

            builder
             .addCase(deletePost.pending,(state)=>
            {
                 state.status = "pending";

            })
            .addCase(deletePost.fulfilled,(state,action)=>
            {
                state.status='succedded';
                state.posts=state.posts.filter((post) => post.id !== action.payload);
            })
            .addCase(deletePost.rejected,(state,action)=>
            {
                state.status='rejected';
                state.error=action.error.message;
            })
       }
    }
)
export default postsSlice.reducer;