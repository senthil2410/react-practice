import axios from "axios";
import { fetchPosts } from "../../services/postService";

jest.mock("axios");

describe("fetchPost Service",()=>
{
    beforeEach(()=>
    {
        jest.clearAllMocks();
    })

    test("returns the post without search params",async()=>
    {
        const mockData={
            posts:[{id:1,userId:1,body:"This post is about the cricket"},
                   {id:2,userId:1,body:"This post is about the footbal"}],
            total:2,
        }

        axios.get.mockResolvedValueOnce({data:mockData});

        const spy=jest.spyOn(axios,"get");

        const result=await fetchPosts(1,10,"");

        expect(spy).toHaveBeenCalledWith("https://dummyjson.com/posts",{params:{limit:10,skip:0,q:""}});

        expect(result).toEqual({
            posts:mockData.posts,
            totalCount:mockData.total
        })

        spy.mockRestore();

    });

    test("returns the post with search params",async()=>
    {
        const mockData={
            posts:[{id:1,userId:1,body:"This post is about the cricket"}],
            total:1,
        }

        axios.get.mockResolvedValueOnce({data:mockData});

        const spy=jest.spyOn(axios,"get");

        const result=await fetchPosts(1,10,"cricket");

        expect(spy).toHaveBeenCalledWith("https://dummyjson.com/posts/search",{params:{limit:10,skip:0,q:"cricket"}});

        expect(result).toEqual({
            posts:mockData.posts,
            totalCount:mockData.total
        })
        spy.mockRestore();

    });

    test("returns fetchPosts with default parameters", async () => {
        const mockData = { posts: [], total: 0 };

        axios.get.mockResolvedValueOnce({ data: mockData });

        const result = await fetchPosts(); 

        expect(result).toEqual({ posts: [], totalCount: 0 });
        expect(axios.get).toHaveBeenCalledWith(
            "https://dummyjson.com/posts",
            { params: { limit: 10, skip: 0, q: "" } }
        );
    });

    test("returns error when fetching fails", async () => {
        axios.get.mockRejectedValueOnce(new Error("Network Error"));
        const spy = jest.spyOn(axios, "get");

        await expect(fetchPosts(1, 10)).rejects.toThrow("Network Error");

        spy.mockRestore();
    });
    
    test("returns totalCount as O if we have not mentioned",async()=>
    {
         const mockData={
            posts:[{id:1,userId:1,body:"This post is about the cricket"}],
        }
        axios.get.mockResolvedValueOnce({ data: mockData });
        const spy = jest.spyOn(axios, "get");

        const result = await fetchPosts(1, 10);

         expect(spy).toHaveBeenCalledWith("https://dummyjson.com/posts",{params:{limit:10,skip:0,q:""}})

        expect(result).toEqual({
            posts:mockData.posts,
            totalCount:0
        })
       
        spy.mockRestore();

    })

})