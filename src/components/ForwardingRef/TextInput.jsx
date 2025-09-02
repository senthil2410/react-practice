import React, { forwardRef } from 'react';

const TextInput = forwardRef(({ label, placeholder }, ref) => {
    return (
        <div>
            <label htmlFor={label}>{label}</label>
            <input placeholder={placeholder} ref={ref} />
        </div>
    );
});

export default TextInput;
