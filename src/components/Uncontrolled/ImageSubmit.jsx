import React, { useRef } from 'react';

const ImageSubmit = () => {
    const fileRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        const file = fileRef.current.files[0];

        if(!file)
        {
            alert("No File Selected");
            return;
        }

        console.log(file.name);
        console.log(file.type);

        if (file.type === 'image/jpeg') {
            alert('File is Submitted Sucessfully');
            return;
        }
        alert('Invalid file format');
    };

    return (
        <form onSubmit={handleSubmit} aria-label='upload-form'>
            <label htmlFor='fileUpload'>Upload File:</label>
            <input  id="fileUpload" type='file' ref={fileRef} />
            <button type='submit'>Submit</button>
        </form>
    );
};

export default ImageSubmit;
