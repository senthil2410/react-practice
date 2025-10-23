import React from 'react'; 
const Button=()=>
{
   const isFormValid=false;

    return <button disabled={!isFormValid}>Submit</button>
}

export default Button;