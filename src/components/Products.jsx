import React, { useEffect, useState } from "react";


const Products=()=>
{
     const[products,setProducts]=useState([]);

    useEffect(()=>
    {

           fetch("https://fakestoreapi.com/products")
            .then(res=>res.json())
            .then(data=>setProducts(data))
            .catch(error => console.error("There is some server error:", error));


        return ()=>
        {
            setProducts([]);
        }
          
    },[]);

     if (!products) 
    {
        return <p>Loading product...</p>;
    }

    return(
        <div>
           <h2>Product </h2>

           {
            products.map((product,index)=>
            (
               <div key={index}>
                <h2>{product.title}</h2>
                 <p>{product.description}</p>
                 <img src={product.image}/>
                </div>
            )
            )
           }
                   
        </div>
    );
}

export default Products;