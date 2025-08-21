import React, { Profiler } from "react"; 
import Products from "../Products";
import Signin from "../Signin";



const Performance=()=>
{

    const onRender=(id,phase,actualDuration,baseDuration,startTime,commitTime)=>
    {
         console.log(id);
         console.log(phase);
         console.log(actualDuration);

        console.log(baseDuration);
        console.log(startTime);
        console.log(commitTime);
         
    }
   
    return(
        <div>
            <Profiler id="product" onRender={onRender}>
                <Products />
            </Profiler>

            <Profiler id="signup" onRender={onRender}>
                <Profiler id="product1" onRender={onRender}>
                   <Products />
                </Profiler>
                <Signin />
            </Profiler>
        </div>
    )
}

export default Performance;
