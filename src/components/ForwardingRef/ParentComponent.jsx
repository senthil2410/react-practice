import React, { useRef } from 'react';
import TextInput from './TextInput';

const ParentComponent = () => {
    const inputref = useRef();

    const handleClick = () => {
        inputref.current.focus();
    };

    return (
        <>
            <TextInput label='Feedback' placeholder='please Enter your feedback' ref={inputref} />
            <button onClick={handleClick}>FOCUS</button>
        </>
    );
};
export default ParentComponent;
