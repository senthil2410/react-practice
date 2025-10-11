import React from "react";

export class UserDataError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UserDataError';
  }
}

class UserDataErrorBoundary extends React.Component
{
     constructor(props)
     {
        super(props);
        this.state={hasError:false,errorMessage: '',}
     }
      static getDerivedStateFromError(error)
     {
         if (error instanceof UserDataError) 
         {
            return{hasError:true,errorMessage: error.message}
         }

         return null;
     }

     componentDidCatch(error,info)
     {
        if (error instanceof UserDataError) 
        {
            console.error("Failed to load user details");
        }

     }

     render()
     {
        if(this.state.hasError)
        {
            return(
                <div style={{color:"red"}}>
                    
                    <h1>{this.state.errorMessage}</h1>
                </div>
            )
        }
        return this.props.children;

     }
}

export default UserDataErrorBoundary;