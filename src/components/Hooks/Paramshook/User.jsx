import React, { useEffect, useState } from "react";
import useFetch from "../Fetch";
import { Link } from "react-router-dom";


const User=()=>
{
    const {data}=useFetch("https://jsonplaceholder.typicode.com/users");

    const [userData, setUserData] = useState([]);

      useEffect(() => 
      {
         if (data) 
         {
            setUserData(data);
         }
      }, [data]);

      return(
        <div>
        {
          userData.map(user=>
          (
            <li key={user.id}>
                <Link to={`/userdetails/${user.id}`}>{user.name}</Link>
            </li>
          ))
        }      
        </div>
      )
}

export default User;