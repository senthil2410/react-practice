import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import axios from "axios";
import { UserDataError } from "../ErrorHandling/ErrorBoundary";

const Layout=()=>
{
    const [data,setData]=useState([]);
    const[activeusers,setActiveusers]=useState([]);
    const [index, setIndex] = useState(3);
    const [error,setError]=useState("");
    const container = useRef();

    useEffect(()=>
    {

        const fetchUsers=async()=>
        {
            try{
                 const res = await axios.get("https://jsonplaceholder.typicode.com/users");
                   const users = res.data.map((user) => user.name);
                  setData(users);
                  setActiveusers(users.slice(0,3));
            }
            catch(err)
            {
                setError(err);
                 
            }

        };

        fetchUsers();

    },[]);

     if(error)
     {
        throw new UserDataError("Failed to fetch User Details",error)
     }

    useLayoutEffect(()=>
    {
        const element = container.current;
        element.scrollTop = element.scrollHeight;

    },[activeusers]);

    const handleIncrement=()=>
    {
        const next=index+1;
        if(next<=data.length)
        {
            setActiveusers(data.slice(0,next));
            setIndex(next);
        }
    }

    return(
        <div>
            <div
             ref={container}
             style={{
                height:"80px",
                width:"60%",
                overflowY:"auto",
                margin:"20px",
                padding:"10px"
             }}
             >
                <ul>
                    {activeusers.map((user,indexvalue)=>
                        (
                            <li key={indexvalue}>
                            {user}
                            </li>
                        )
                    )}
                </ul>
             </div>
             <button onClick={handleIncrement} disabled={index>=data.length}>More Users</button>
        </div>
    )
}

export default Layout;