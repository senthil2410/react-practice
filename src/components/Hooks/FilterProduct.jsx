import React, { useDeferredValue, useState } from 'react';
import useFetch from './Fetch';

const FilteredProduct = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const deferValue = useDeferredValue(searchTerm);

    const { data, error } = useFetch('https://fakestoreapi.com/products');

    const filterProduct = data
        ? data.filter((product) => product.title.toLowerCase().includes(deferValue.toLowerCase()))
        : [];

    return (
        <div>
            <h3>Serach product using useDeferred hook</h3>

            {error && <p>There is error while fetching the product data </p>}

            {deferValue !== searchTerm && <p style={{ color: 'red' }}>Loading Product .... </p>}

            <input type='text' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            <ul>
                {filterProduct.map((product) => (
                    <div key={product.id}>
                        <p>{product.title}</p>
                        <p>
                            <strong>{product.price}</strong>
                        </p>
                        <p>{product.description}</p>
                    </div>
                ))}
            </ul>
        </div>
    );
};

export default FilteredProduct;
