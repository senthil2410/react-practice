import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

  const inputFields = 
    [
        { name: 'price', label: 'Enter the Price', type: 'number' },
        { name: 'stock', label: 'Enter the Stock', type: 'number' },
    ];

const UpdateProduct = () => 
{
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({ price: '', stock: '' });


    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm({
            ...form,
            [name]: value
        });
        };

    const handleUpdate = async (event) =>
    {
        event.preventDefault();

        const token = localStorage.getItem('token');

        if (!token)
        {
            console.log('Not authorized ');
            navigate('/login');
        }

        try {
            const res = await axios.put(
                `http://localhost:8000/product/updateproduct/${id}`,
                {
                    price: Number(form.price),
                    stock: Number(form.stock),
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );

            console.log(res.data);
        } 
        catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <form onSubmit={handleUpdate} aria-label='update-product'>
                {inputFields.map(({ name, label, type }) => (
                       
                        <input
                            type={type}
                            name={name}
                            value={form[name]}
                            onChange={handleChange}
                            placeholder={label}
                            required
                        />
                    
                ))}

                <button type='submit'>Update Product</button>
            </form>
        </div>
    );
};

export default UpdateProduct;
