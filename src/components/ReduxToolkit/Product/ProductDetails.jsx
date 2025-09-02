import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../Slice/ProductSlice';

const ProductDetails = () => {
    const { id } = useParams();
    const { error, product, loading } = useSelector((state) => state.products);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProduct(id));
    }, [dispatch, id]);

    if (loading) return <h1>Loading....</h1>;

    if (error) return <h1>There is an error {error}</h1>;

    if (!product) return <h1>No product found.</h1>;

    return (
        <div>
            <h3>{product.title}</h3>
            <img src={product.image} alt={product.title} width='400px' height='400px' />
            <p>{product.description}</p>
            <p>
                <strong>price:{product.price}</strong>
            </p>
        </div>
    );
};

export default ProductDetails;
