import React from 'react';
import './count-character.js';
const CustomElement = () => {
    return (
        <>
            <input type='text' id='count-character'></input>
            <character-counter for='count-character'></character-counter>
        </>
    );
};

export default CustomElement;
