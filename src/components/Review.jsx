import { useState } from 'react';
import React from 'react';
const Review = () => {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    const [userdata, setUserdata] = useState({
        name: '',
        password: '',
    });

    const handleOnchange = (e) => {
        const { name, value } = e.target;

        setUserdata((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleName = (e) => {
        const value = e.target.value;

        setName(value);
    };
    const handlePassword = (e) => {
        const value = e.target.value;

        setPassword(value);
    };

    useEffect(() => {
        console.log(`${name}  ,rerendering happening`);

        return () => {
            setName('');
        };
    }, [name]);

    return (
        <div>
            <form>
                <input type='text' name='name' value={name} onChange={handleName} />
                <input type='password' name='password' value={password} onChange={handlePassword} />
                <button type='submit'></button>
            </form>
        </div>
    );
};

export default Review;
