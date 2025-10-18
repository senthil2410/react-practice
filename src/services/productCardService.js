import axios from "axios"

export const fetchProductCard=async()=>
{
    try
    {
     const  response=await axios.get(`https://dummyjson.com/carts`);
     return response.data;
    }
    catch(err)
    {
      console.error("There is an Error While fetching card Details",err);
     throw err;
    }
    
}