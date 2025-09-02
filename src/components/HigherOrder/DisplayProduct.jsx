import React from 'react';
import ProductList from './ProductList';
import higherOrder from './HigherOrder';

const DisplayProduct = () => {
    const ProductData = higherOrder(
        ProductList,
        'https://fake-store-api.mock.beeceptor.com/api/products',
    );

    return (
        <div>
            <ProductData />
        </div>
    );
};

export default DisplayProduct;
