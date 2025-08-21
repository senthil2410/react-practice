import React, { useRef, useState } from "react";

const ErrorDom=()=>
{
     const[show,setShow]=useState(false);
     const textref=useRef();

     return(
        <div>
            <button onClick={()=>setShow(!show)}>Toggle</button>
            <button onClick={()=>textref.current.remove()}>Remove the DOM</button>
            {show && <p ref={textref}>Dom access using Ref</p>}
            
        </div>

     )
}

export default ErrorDom;