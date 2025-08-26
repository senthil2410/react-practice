import React, { useState, useTransition } from "react";

const Transitionhook=()=>
{
    const [name,setName]=useState('');

    const [lists,setLists]=useState([]);
    const[isPending,startTransition]=useTransition();

    const handleChange=(e)=>
    {
        const value=e.target.value;
        setName(value);
         
        startTransition(()=>
        {
           const items=[];

           for(let i=0;i<1000;i++)
           {
            items.push(value)
           }

           setLists(items)
        }
      );
    };

    return(
        <div>

            <h3>Use Transition -Multiple items </h3>
            <input 
               type="text" 
                value={name}
                onChange={handleChange}
             />

             {isPending ? (
                 <h1>Loading....</h1>

             ):
             lists.map((list,index)=>
             (
               <div key={index}>{list}</div>
             ))
             }


        </div>
    )
}

export default Transitionhook;