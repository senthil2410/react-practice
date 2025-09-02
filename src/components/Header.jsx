import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <nav>
            <Link to='/products'>Go to Products</Link>
            <Link to='/signup'>Signin</Link>
        </nav>
    );
};

export default Header;
