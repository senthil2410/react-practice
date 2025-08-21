import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const ErrorComponent=()=>
{

    const  navigate=useNavigate()
    const [error,setError]=useState(0);
     
    const[email,setEmail]=useState("");
   
     const handleEmail=()=>
     {
         const storage=localStorage.getItem("users");

         const existingUser=JSON.parse(storage);

          const validate =existingUser.find((value)=>value===email)
         
         if(validate)
         {
             alert("Sucessfull");
             navigate("/product");

         }
         else
         {
            setError(error+1);
           
         }
         
     }

      if(error>3)
    {
             throw new Error("Some thing went wrong");
    }

     return(
        <div>
            <input type="email"
                   placeholder="Enter the email"
                   value={email}
                   onChange={(e)=>setEmail(e.target.value)}
            />
            <button type="button" onClick={handleEmail}  >submit</button>
        </div>
     )
    
}

 export default ErrorComponent ;      