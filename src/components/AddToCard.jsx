import React, { Fragment, useContext } from 'react';
import { CardContext } from './context/CardContext';
import '../assets/styles/AddToCard.css';

const AddToCard = ({ isOpen, setOpen }) => {
    const { card, addtoCard } = useContext(CardContext);

    console.log(card);

    return (
        <div
            className='addtocard-container '
            style={{ transform: isOpen ? 'translateX(0%)' : 'translateX(120%)' }}
        >
            <button type='button' onClick={() => setOpen(!isOpen)}>
                {' '}
                X
            </button>
            {card.map((product) => (
                <div key={product.id} className='addtocard'>
                    <div className='addtocard-container-image'>
                        <img src={product.image} alt={product.title} />
                    </div>
                    <div className='addtocard-conatiner-content'>
                        <p>{product.quantity}</p>
                    </div>

                    <button onClick={() => addtoCard(product)}>Add</button>
                </div>
            ))}
        </div>
    );
};

export default AddToCard;
