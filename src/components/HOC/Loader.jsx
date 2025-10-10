import React  from "react";

const Loader=(WrappedComponent)=>
{

    return function LoaderComponent(props)
    {
        const { isLoading } = props; 

        if(isLoading)
        {
            return <h1>Loading....</h1>
        }
       
        return <WrappedComponent {...props}/>
    }
}

export default Loader;

