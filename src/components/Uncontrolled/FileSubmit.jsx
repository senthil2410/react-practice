import React, { useRef } from "react";

const FileSubmit=()=>
{
   const fileRef=useRef();

    const  handleSubmit=(e)=>
    {
        e.preventDefault();
        const file=fileRef.current.files[0];

        console.log(file.name);
        console.log(file.type);

        if(file.type==="image/jpeg")
         {
              alert("File is Submitted Sucessfully");
              return;
        }
       alert("Invalid file format");
    }

    return(
        
        <form onSubmit={handleSubmit}>
            <input type="file" ref={fileRef}/>
            <button type="submit">Submit</button>
        </form>
    )
}

export default FileSubmit;