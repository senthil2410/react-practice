import axios from "axios";

export const fetchPosts = async (page = 1, limit = 10, searchTerm="")=>
{
      const skip = (page - 1) * limit;

        try{

         const url = searchTerm? "https://dummyjson.com/posts/search": "https://dummyjson.com/posts";
         const params = { limit, skip,q:searchTerm };

         const response = await axios.get(url, { params });

          const data = response.data;

          return{
            posts:data.posts,
             totalCount: data.total || 0,
          }

    }
    catch(err)
    {
        console.error("There is an error while fetching the data",err);
        throw err;
    }

}