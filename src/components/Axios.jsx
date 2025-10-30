import axios from 'axios';
import React, { useEffect, useState } from 'react';


const Axios = () => {
    const [name, setName] = useState('');
    const [userData, setUserData] = useState([]);

    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[error,setError]=useState("");

    const [users,setUsers]=useState([]);

    const api_url = 'https://jsonplaceholder.typicode.com/users';

    const publicaxios=axios;

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await publicaxios.get(api_url, { timeout: 5000 });
                setUserData(response.data);
            } catch (err) {
                if (err.code === 'ECONNABORTED') {
                    console.log('Response time over');
                } else {
                    console.log('Error while Feching the data');
                }
            }
        };
        fetchUser();
    }, [publicaxios]);

    const addUserData = async () => {
        try {
            await publicaxios.post(
                api_url,
                {
                    name: name,
                },
                {
                    timeout: 5000,
                },
            );

            console.log('User data is added sucessfully');

            setUserData((prev) => [
                ...prev,
                { id: prev.length + 1, name: name, email: 'kumar@gmail.com' },
            ]);
        } catch (err) {
            if (err.code === 'ECONNABORTED') {
                console.log('Response time over');
            } else {
                console.log('There is some error while posting the data in url');
            }
        }
    };

    const deleteUser = async (id) => 
    {
        try {
            await publicaxios.delete(`${api_url}/${id}`, { timeout: 1000 });
            console.log('User data is deleted sucessfully');
            setUserData((prev) => prev.filter((user) => user.id !== id));
        } catch (err) {
            if (err.code === 'ECONNABORTED') {
                console.log('Response time over');
            } else {
                console.log('There is some error while deleting the data in url');
            }
        }
    };

    const axiosInstance=axios.create({
            baseURL:"http://localhost:8000/puser",
            timeout:10000,
        });
    
        axiosInstance.interceptors.request.use((config)=>
        {
            const token=localStorage.getItem('token');
    
            if(token)
            {
                config.headers['Authorization']=`Bearer ${token}`
            }
    
            return config;
        },
        (error)=>
        {
            return Promise.reject(error)
        }
       )
    
       axiosInstance.interceptors.response.use((response)=>
        {
            return response
        },
        (error)=>
        {
            if(error.response)
            {
                const { status } = error.response;
    
                if (status === 401) {
                    console.warn('Unauthorized');
                    localStorage.removeItem('token');
                    window.location.href = '/axios';
                }
                
            }
            return Promise.reject(error);
        }
         )

    const handleSubmit=async(e)=>
    {
        try
        {
        e.preventDefault();
        const response = await axiosInstance.post('/login', { email, password });
        console.log(response.data)
        const { token } = response.data.result;
        localStorage.setItem('token', token);
        }
        catch(err)
        {
         console.log(err)
         setError("Login Failed");
        }
    }

    const getUsers=async()=>
    {
        try{
           const response = await axiosInstance.get('/getuserdetails');
           setUsers(response.data.result.users); 
           console.log(response.data.result.users);
        }
        catch(err)
        {
            console.log("Error",err);
        }
    }

    return (
        <div className='axios-container'>
            <h3>Axios Methods</h3>

            <input
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='Enter the user name'
            />
            <button type='button' onClick={addUserData}>
                Add User
            </button>

            {userData.map((user) => (
                <div key={user.id}>
                    <h3>Name :{user.name}</h3>
                    <p>Email :{user.email}</p>

                    <button type='button' onClick={() => deleteUser(user.id)}>
                        Delete-User
                    </button>
                </div>
            ))}

            <form onSubmit={handleSubmit}>
                <input
                 type='email'
                 placeholder='Enter the email'
                 value={email}
                 onChange={(e)=>setEmail(e.target.value)}
                 />

                 <input
                  type='password'
                  placeholder='Enter the password'
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  />

                  <button type='submit'>Login</button>
            </form>
            {error&&<p data-testid="error">{error}</p>}

            <button onClick={getUsers}>GET-USERS</button>

            <h2>Users List </h2>
            <ul>
                {users.map((user) => (
                <li key={user._id}>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                </li>
                ))}
            </ul>
        </div>
    );
};

export default Axios;
