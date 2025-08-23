import axios from "axios";
import React, { useEffect, useState } from "react";

const useFetch=(url,id)=>
{
    const[data,setData]=useState(null);
    const[error,setError]=useState(null)

   const api_url = id ? `${url}/${id}` : url;
   
   useEffect(()=>
    {
        const fetchdata=async()=>
        {
            try
            {
                const response=await axios(api_url);
                console.log(response.data);
                
                setData(response.data);
                setError(null);
            }
            catch(err)
            {
                console.error(err);
                setError("Threre is some error in api ")
            }

        };
        fetchdata();
    },[url,id]);

    
    return {data,error};

}

export default useFetch;