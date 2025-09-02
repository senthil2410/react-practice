import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CardContext } from './context/CardContext';
import '../assets/styles/ProductDetails.css';

const ProductDetails = () => {
    const { state } = useLocation();
    const { product } = state || {};
    const [discount, setDiscount] = useState();

    const { addtoCard } = useContext(CardContext);

    useMemo(() => {
        console.log('memo runs');
        const amount = (product.price * 20) / 100;
        setDiscount(amount);
    }, [product]);

    return (
        <div className='details-container'>
            <div className='details-conatiner-image'>
                <img src={product.image} alt={product.title} />
            </div>

            <div className='details-container-content'>
                <h2>{product.title}</h2>
                <p>
                    <b>Price :</b>
                    {product.price}
                </p>
                <p>
                    <b>Discount :</b>
                    {discount}
                </p>
                <p>
                    <b>Category :</b>
                    {product.category}
                </p>
                <p>
                    <b>Description :</b>
                    {product.description}
                </p>
                <button onClick={() => addtoCard(product)}>Add to card</button>
            </div>
        </div>
    );
};

export default ProductDetails;
