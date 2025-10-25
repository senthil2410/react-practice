
import axios from "axios";
import React, { useState } from "react";
import ProductList from "./ProductList";

const inputFields = [
  { name:'name', type:'text', placeholder:'Product Name' },
  { name:"category", type:'text', placeholder:'Category' },
  { name:"minPrice", type:'number', placeholder:'Min Price' },
  { name:'maxPrice', type:'number', placeholder:'Max Price' },
];

const FilterProducts=()=>
{
    const[filter,setFilter]=useState(
        {
            name:'',
            category:'',
            minPrice:'',
            maxPrice:''
        }
    )
    const[error,setError]=useState("");
    const [products,setProducts]=useState([]);


    const handleChange=(e)=>
    {
        const { name, value } = e.target;
        setFilter((prev) => ({ ...prev, [name]: value }));
    };

    const handleFilter=async()=>
    {
        try{
            const params = {
            name: filter.name || undefined,
            category: filter.category || undefined,
            minPrice: filter.minPrice ? Number(filter.minPrice) : undefined,
            maxPrice: filter.maxPrice ? Number(filter.maxPrice) : undefined,
            }

            const response=await axios.get('http://localhost:8000/product/filterproducts',
                {params})

            if(response.data.success)
            {
                setProducts(response.data.products);
                setError('');
            }
            else{
                setProducts([]);
                setError(response.data.message);
            }
        }
        catch(err){
            setProducts([]);
            setError('Internal Server Error');
            //console.error(err);
        }
    }
    console.log(products);

    return(
        <div>
            {inputFields.map((field) => (
                <input
                    key={field.name}
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={filter[field.name]}
                    onChange={handleChange}
                />
                ))}

            <button onClick={handleFilter}>Filter</button>

            <ProductList products={products} error={error} />
           
        </div>
    )


}

export default FilterProducts;