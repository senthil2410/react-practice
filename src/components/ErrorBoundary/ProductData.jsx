import axios from "axios";
import React, { useEffect, useState } from "react";

const ProductData=({productId})=>
{
    const [data,setData]=useState([]);
    const [error,setError]=useState(null);


    useEffect(()=>
    {
        const fetchData=async()=>
        {
            try{
                const product=await axios(`https://fakestoreapi.com/products/${productId}`);
                if(!product.data)
                {
                    throw new Error("no data found");
                    
                }
                setData(product.data);
                setError(null);
            }
            catch(err)
            {
                console.log(err);
                setError(err);
        
            }
            
        }
           fetchData();
        
    },[productId]);

    if(error)
    {
        throw error;
    }

    return(
        <div className="product-container">
            <h1>{data.title}</h1>
            <p>{data.description}</p>
        </div>
    )
 
}

export default ProductData;