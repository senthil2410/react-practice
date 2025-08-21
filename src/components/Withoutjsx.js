import { createElement } from "react";

import mobile from "../assets/images/phone.jpeg"


const productinfo=({product})=>
{
    return createElement(
       'div',
       null,

     createElement(
        'h2',
        {className:"product"},
         product
      ),

        createElement(
            'img',
            { className:"image",
              src:mobile,
              alt:"cricketer image", 
              style:{height:"400px",width:"400px", borderRadius:"8px"}}
            
        ),

      createElement(
        'input',
        {className:"feedback",
         type:"text", 
         style:{padding:"5px",width:"300px",height:"40px"},
         placeholder:"Please submit your feedback"}
      )

    );
}


const WithOutjsx=()=>
{
    return createElement(
        productinfo,
        {product:"Mobile Phone-oneplus"}

    )
}
export default WithOutjsx;