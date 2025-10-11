import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductList=()=>
{
    const[products,setProducts]=useState([]);

    useEffect(()=>
    {
        const fetchProducts=async()=>
        {
            try{
               const res = await axios.get("http://localhost:8000/product/allproducts");
               setProducts(res.data.result.allProducts);

            }
            catch(err)
            {
                console.error("Error fetching products", err);
            }
        }
        fetchProducts()
    },[])

    return(
        <ul>
            {products.map(product=>
                (
                    <li key={product._id}>
                        <h4>{product.name}</h4>
                        <p>Price:{product.price}</p>
                        <p>Error:{product.category}</p>
                    </li>

               ))}
        </ul>
    )
}

export default ProductList;