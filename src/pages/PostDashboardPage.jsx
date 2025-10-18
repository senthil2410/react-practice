import React, { startTransition, useCallback, useEffect, useState } from "react";
import PostList from "../components/PostList";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router-dom";
import { fetchPosts } from "../services/postService";

const PostDashboard=()=>
{
    const[posts,setPosts]=useState([]);
    const[searchParams,setSearchParams]=useSearchParams();
    const [loading,setLoading]=useState(false);
    const[totalpages,setTotalPages]=useState(1);
    const itemsPerPage=10;

    const searchTerm = searchParams.get("q") || "";
    const page=parseInt(searchParams.get('page')||'1',10);

    useEffect(()=>
    {
        const getPosts=async()=>
            {
                setLoading(true);
                try{
                    const data = await fetchPosts(page, itemsPerPage, searchTerm);
                    setPosts(data.posts);
                    setLoading(false);
                    setTotalPages(Math.ceil(data.totalCount / itemsPerPage));
                }
                catch(err)
                {
                    console.error("Failed to fetch POsts",err);
                    setPosts([]);
                     setLoading(false);
                    setTotalPages(1);
                }
            }

            getPosts();
    },[page,searchTerm]);

    const handleSearchChange=useCallback((value)=>
    {
        startTransition(()=>
        {
             setSearchParams({ q: value, page: "1" });
        })
    },[setSearchParams]);

    const handlePageChange=useCallback(newpage=>
    {
        setSearchParams({ q:searchTerm, page: newpage.toString() });
    },[searchTerm,setSearchParams]);

    const handleRemove=useCallback(id=>
    {
        setPosts(prev=>
        {
            return prev.filter(post=>post.id!==id);
        })
    },[]);

    return(
        <div>
         <h1>List Of Books</h1>
         {
          loading?<h2>Loading.....</h2>:<>
         
        <SearchBar searchTerm={searchTerm} onChange={handleSearchChange}/>

        <PostList posts={posts} onRemove={handleRemove} />

        <Pagination 
            currentPage={page} 
            totalPages={totalpages} 
            onPageChange={handlePageChange}/>
         </>
        }
        </div>
    )

}

export default PostDashboard;