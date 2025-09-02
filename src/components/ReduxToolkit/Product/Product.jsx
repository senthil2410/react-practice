import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from '../Slice/ProductSlice';
import { Link } from 'react-router-dom';

const Product = () => {
    const dispatch = useDispatch();
    const { loading, productList, error } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProduct());
    }, [dispatch]);

    if (loading) return <h1>Loading....</h1>;

    if (error) return <h1>There is an error: {error}</h1>;

    return (
        <ul>
            {productList.map((item) => (
                <li key={item.id}>
                    <h3>{item.id}</h3>
                    <Link to={`/redux/productdetails/${item.id}`}>{item.title}</Link>
                </li>
            ))}
        </ul>
    );
};

export default Product;
