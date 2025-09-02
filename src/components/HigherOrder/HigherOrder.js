import axios from 'axios';
import React, { useEffect, useState } from 'react';

const higherOrder = (ProductList, url) => {
    return function FetchproductData(props) {
        const api_url = url;
        const [data, setData] = useState([]);

        useEffect(() => {
            const fetchData = async () => {
                try {
                    const response = await axios(url);
                    const data = response.data;
                    setData(data);
                } catch (err) {
                    console.error(err);
                }
            };

            fetchData();
        }, [api_url]);

        return <ProductList Data={data} {...props} />;
    };
};

export default higherOrder;
