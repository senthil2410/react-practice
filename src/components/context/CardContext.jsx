import React, { createContext, useCallback, useState } from "react";

export const CardContext=createContext();

export const CardProvider=({children})=>
{
   const [card,setCard]=useState([]);
  
   const addtoCard=useCallback((product)=>
   {
       
      setCard((prev)=>
      {
        const existing=prev.find((item)=>item.id===product.id);
        if(existing)
        {
          return  prev.map((item)=>
          (
               item.id===product.id?{...item,quantity:item.quantity+1}:item
           ));
        }
        return  [...prev,{...product,quantity:1}]
      })
         alert("Product added Sucessfully");
    },[]);

    return(
      <CardContext.Provider value={{addtoCard,card}}>
        {children}
      </CardContext.Provider>
    )
  }



  
    


