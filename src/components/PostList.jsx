import React, { memo } from "react";

const PostList=memo(({posts,onRemove})=>
{
    if(posts.length===0)
    {
        return <p>No posts Found</p>
    }
    return(
        <table border="1" cellPadding="5">
            <thead>
                <tr>
                     <th>ID</th>
                     <th>Author</th>
                     <th>Title</th>
                     <th>Body</th>
                     <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {
                    posts.map((post)=>(
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.userId}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                             <td>
                                <button onClick={()=>onRemove(post.id)}>Remove</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    );

});

export default  PostList;