import React from 'react';

const CommonInput = ({ inputData, onChange, onInvalid }) => {
    console.log();

    return (
        <div className='form__group'>
            <label htmlFor={inputData.name}>{inputData.label}</label>
            <input
                type={inputData.type}
                id={inputData.name}
                value={inputData.value}
                name={inputData.name}
                placeholder={inputData.placeholder}
                pattern={inputData.pattern}
                required={inputData.required}
                onChange={onChange}
                onInvalid={onInvalid}
                className='form__input'
            />

            {inputData.error && <p className='form__error'>{inputData.error}</p>}
        </div>
    );
};

export default CommonInput;
