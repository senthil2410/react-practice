import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList=({products,error})=>
{
    
    // const[products,setProducts]=useState([]);

    // useEffect(()=>
    // {
    //     const fetchProducts=async()=>
    //     {
    //         try{
    //            const res = await axios.get("http://localhost:8000/product/allproducts");
    //            setProducts(res.data.result.allProducts);

    //         }
    //         catch(err)
    //         {
    //             console.error("Error fetching products", err);
    //         }
    //     }
    //     fetchProducts()
    // },[])

    if(error)
    {
        return <h1>{error}</h1>
    }
     if (!products || products.length === 0) 
    {
        return <p>No products found.</p>;
    }
        
    return(
        <ul>
            {products.map(product=>
                (
                    <li key={product._id}>
                        <h4>{product.name}</h4>
                        <p>Price:{product.price}</p>
                        <p>Category:{product.category}</p>
                    </li>

               ))}
        </ul>
    )
}

export default ProductList;