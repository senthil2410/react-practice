import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, cartSelectors, deleteItem, selectItemCount } from '../Slice/CardSlice';
import { useState } from 'react';

const Card = () => {
    const dispatch = useDispatch();
    const items = useSelector(cartSelectors.selectAll);
    const totalItems = useSelector(selectItemCount);

    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);

    const handleAdd = () => {
        if (name && price > 0) {
            dispatch(
                addItem({
                    id: Date.now().toString(),
                    name,
                    price: parseFloat(price),
                }),
            );
            setName('');
            setPrice(0);
        }
    };

    return (
        <div>
            <h3>Card</h3>
            <h5>Total product :{totalItems}</h5>
            <input type='text' value={name} onChange={(e) => setName(e.target.value)} />
            <input type='number' value={price} onChange={(e) => setPrice(e.target.value)} />
            <button onClick={handleAdd}>Add</button>

            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        <div>{item.name}</div>
                        <div>{item.price}</div>
                        <button onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Card;
