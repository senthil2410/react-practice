import React, { useState } from 'react';
import FunctionalErrorBoundary from './FunctionalErrorBoundary';
import ProductData from './ProductData';

const ErrorChecking = () => {
    const [productId, setProductId] = useState(19);

    const handleIncrement = () => {
        setProductId((prev) => prev + 1);
    };
    const handleDecrement = () => {
        setProductId((prev) => prev - 1);
    };

    return (
        <div>
            <FunctionalErrorBoundary resetKeys={[productId]}>
                <ProductData productId={productId} />
            </FunctionalErrorBoundary>

            <button type='button' onClick={handleIncrement}>
                Next
            </button>
            <button type='button' onClick={handleDecrement}>
                Previous
            </button>
        </div>
    );
};
export default ErrorChecking;
