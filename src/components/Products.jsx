import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardContext } from './context/CardContext';
import AddToCard from './AddToCard';
import '../assets/styles/Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);

    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const { addtoCard } = useContext(CardContext);
    const [cartOpen, setcartOpen] = useState(false);
    const [addproduct, setAddProduct] = useState({ title: '', price: '' });

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((error) => console.error('There is some server error:', error));

        return () => {
            setProducts([]);
        };
    }, []);

    const handleProductDetails = (product) => {
        navigate('/productdetail', { state: { product } });
    };

    if (!products) {
        return <p>Loading product...</p>;
    }

    const handleChange = (event) => {
        const searchterm = event.target.value;

        setSearch(searchterm);
    };

    const handleProduct = () => {
        const updateProduct = {
            title: addproduct.title,
            price: addproduct.price,
        };
        console.log('hello');

        fetch('https://fakestoreapi.com/products', {
            method: 'POST',

            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updateProduct),
        })
            .then((res) => res.json())

            .then((data) => {
                alert('product data updated');
                setProducts([...products, data]);
            })
            .catch(console.error);
    };

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <>
            <div className='navbar'>
                <h2>Product </h2>
                <input
                    type='text'
                    className='search'
                    value={search}
                    placeholder='Search the product here'
                    onChange={handleChange}
                />
                <button
                    type='button'
                    onClick={() => setcartOpen((prev) => !prev)}
                    className='cardbutton'
                >
                    cart
                </button>
            </div>
            <div className='product-list-container'>
                <AddToCard isOpen={cartOpen} setOpen={setcartOpen} />

                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product, index) => (
                        <li key={index} className='product-list-content'>
                            <h2>{product.title}</h2>
                            <img src={product.image} />
                            <button type='button' onClick={() => handleProductDetails(product)}>
                                Product
                            </button>
                            <button type='button' onClick={() => addtoCard(product)}>
                                Add to card
                            </button>
                        </li>
                    ))
                ) : (
                    <h2>No products found</h2>
                )}
            </div>

            <div className='add-product'>
                <input
                    type='text'
                    placeholder='Enter the product'
                    value={addproduct.title}
                    onChange={(e) => setAddProduct({ ...addproduct, title: e.target.value })}
                />
                <input
                    type='number'
                    placeholder='Enter the Price'
                    value={addproduct.price}
                    onChange={(e) => setAddProduct({ ...addproduct, price: e.target.value })}
                />
                <button type='button' onClick={handleProduct}>
                    Add-product
                </button>
            </div>
        </>
    );
};

export default Products;
