import { useRef } from 'react';

const UncontrolledForm = () => {
    const emailref = useRef();

    const handleSubmitWithoutRef = (e) => {
        e.preventDefault();
        console.log(e.target.elements.name.value);
        alert(e.target.elements.name.value);
    };

    const handleSubmitWithRef = (e) => {
        e.preventDefault();
        console.log(emailref.current);
        alert(emailref.current.value);
    };

    return (
        <div>
            <form onSubmit={handleSubmitWithoutRef}>
                <input type='text' name='name' defaultValue='without useref' />
                <button type='submit'>Submit</button>
            </form>

            <form onSubmit={handleSubmitWithRef}>
                <input type='name' ref={emailref} />
                <button type='submit'>Submit</button>
            </form>
        </div>
    );
};

export default UncontrolledForm;
