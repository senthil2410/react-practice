import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const Tooltip = ({ reference, children, content }) => {
    const [position, setPosition] = useState({
        top: 0,
        left: 0,
    });

    useEffect(() => {
        const rect = reference.current.getBoundingClientRect();
        setPosition({
            top: rect.top + window.scrollY + 10,
            left: rect.left + window.scrollX,
        });
    }, [reference]);

    return createPortal(
        <div
            style={{
                position: 'absolute',
                top: position.bottom,
                left: position.left,
                padding: '5px',
            }}
        >
            {content}
        </div>,
        document.body,
    );
};

export default Tooltip;
