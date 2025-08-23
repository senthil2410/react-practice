import React from "react";

const ProductList=({Data})=>
{
        return(
            <div>
                <ul>
                {
                    Data?.map((product)=>
    
                    (
                        <li key={product.id}>
                            
                            <h3>{product.name}</h3>
                            <p>{product.description}</p>
                            <p>{product.category}</p>
                            <p>{product.price}</p>
                            <p>{product.discount}</p>

                         </li>
                    ))
                }
                </ul>
            </div>
        )
}

export default ProductList;