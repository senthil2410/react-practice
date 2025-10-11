import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import UserDetails from "./UserDetails";
import axios from "axios";
import { useParams } from "react-router-dom";
import { UserDataError } from "../ErrorHandling/ErrorBoundary";


const UserDetailsWrapper=Loader(UserDetails);

const UserProfile=()=>
{
    const { userId } = useParams();
    const [user,setUser]=useState(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>
    {
        const fetchUser=async()=>
        {
            try{
                const response =await axios.get(`https://dummyjson.com/users/${userId}`)
                setUser(response.data);
            }
            catch(err)
            {
                setError(err);
                console.error("There is an error while fetching data", err);
            }
            finally
            {
                setLoading(false);
            }
           
        }
        fetchUser();

    },[userId])

    if(error)
    {
        throw new UserDataError("Failed to fetch User Details",error)
    }

    return <UserDetailsWrapper isLoading={loading} user={user} />
}

export default UserProfile;

