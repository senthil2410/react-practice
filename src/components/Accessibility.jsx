import React, { useId } from 'react';

const Accessibility = () => {
    const id = useId();

    console.log(id);

    return (
        <form>
            <label htmlFor={id + 'firstname'}>Name</label>
            <input id={id + 'firstname'} type='text' />
            <hr />
            <label htmlFor={id + 'password'}>Password</label>
            <input id={id + 'password'} type='password' />
        </form>
    );
};
export default Accessibility;
