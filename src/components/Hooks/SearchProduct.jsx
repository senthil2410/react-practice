import axios from 'axios';
import React, { Fragment, useEffect, useState, useTransition } from 'react';
import useFetch from './Fetch';

const SearchProduct = () => {
    const [searchterm, setSearchterm] = useState('');
    const [filtereddata, setFiltereddata] = useState([]);
    const [isPending, transition] = useTransition();

    const { data } = useFetch('https://fakestoreapi.com/products');
    console.log(data);

    useEffect(() => {
        setFiltereddata(data);
        console.log(data);
    }, [data]);

    const handleSearch = (event) => {
        const value = event.target.value;
        setSearchterm(value);

        transition(() => {
            const filtered = data?.filter((product) =>
                product.title.toLowerCase().includes(value.toLowerCase()),
            );

            setFiltereddata(filtered);
        });
    };

    return (
        <div>
            <input
                type='text'
                placeholder='Search the Product'
                value={searchterm}
                onChange={handleSearch}
            />

            {isPending && <p>Filtering Product...</p>}

            {filtereddata?.length > 0 ? (
                filtereddata.map((product, index) => (
                    <Fragment key={index}>
                        <h1>{product.title}</h1>
                        <p>{product.description}</p>
                    </Fragment>
                ))
            ) : (
                <h3>No Product data not found</h3>
            )}
        </div>
    );
};

export default SearchProduct;
