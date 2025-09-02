import React, { useRef } from 'react';
import phone from '../../assets/images/phone.jpeg';
import phone1 from '../../assets/images/phone1.jpeg';
import phone2 from '../../assets/images/phone2.jpeg';
const ImageScroller = () => {
    const firstImage = useRef();
    const secondImage = useRef();
    const thirdImage = useRef();

    const imageData = [
        {
            src: phone,
            alt: 'mobile',
            ref: firstImage,
        },
        {
            src: phone1,
            alt: 'mobile',
            ref: secondImage,
        },
        {
            src: phone2,
            alt: 'mobile',
            ref: thirdImage,
        },
    ];

    const handleFirstImage = () => {
        firstImage.current.scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest',
        });
    };

    const handleSecondImage = () => {
        secondImage.current.scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest',
        });
    };

    const handleThirdImage = () => {
        thirdImage.current.scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest',
        });
    };

    return (
        <div>
            <button onClick={handleFirstImage}>First image</button>
            <button onClick={handleSecondImage}>First image</button>
            <button onClick={handleThirdImage}>First image</button>

            {imageData.map((params) => (
                <div>
                    <img
                        src={params.src}
                        alt={params.alt}
                        ref={params.ref}
                        style={{ height: '500px', width: '500px' }}
                    />
                </div>
            ))}
        </div>
    );
};

export default ImageScroller;
