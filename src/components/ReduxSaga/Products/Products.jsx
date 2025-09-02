import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductsRequest } from '../Slice/productSlice';

function Products() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector((state) => state.product);

    const handleFetchProducts = () => {
        dispatch(fetchProductsRequest());
    };

    return (
        <div>
            <button onClick={handleFetchProducts}>Products</button>
            <ul>
                {items?.map((product) => (
                    <li key={product.id}>{product.title}</li>
                ))}
            </ul>
            {loading && <p>Loading products</p>}
            {error && <p>Error: {error}</p>}
        </div>
    );
}

export default Products;
