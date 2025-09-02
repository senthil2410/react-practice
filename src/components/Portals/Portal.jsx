import React, { useRef, useState } from 'react';
import Tooltip from './Tooltip';
const Portal = () => {
    const [showTool, setShowTool] = useState(false);
    const buttonref = useRef();

    return (
        <div>
            <button
                ref={buttonref}
                onMouseEnter={() => setShowTool(true)}
                onMouseLeave={() => setShowTool(false)}
            >
                Button
            </button>
            {showTool && <Tooltip reference={buttonref} content='plesae click the button' />}
        </div>
    );
};

export default Portal;
