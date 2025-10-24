
import React, { useState } from 'react'
import { validation } from '../../utils/validation'
import useLocalStorage from '../Hooks/localStorage'

const fields=[
    {name:'name',placeholder:"Enter the name",type:"text"},
    {name:"email",placeholder:"Enter the email",type:"email"},
    {name:"password",placeholder:"Enter the password",type:"password"},
    {name:"phone",placeholder:"Enter the phone-number",type:"phone"}
]

const FormValidation = () => {

    const [formData,setFormData]=useState(
        {
            name:"",
            email:"",
            password:"",
            phone:""
        }
    )
    const[errors,setErrors]=useState({});
     const [storedValue, setStoredValue] = useLocalStorage("user", { name: "" });

    const handleChange=(e)=>
    {
        const{name,value}=e.target;
        setFormData((prev)=>(
            {
                ...prev,
                [name]:value
            }
        ))

        setErrors((prev)=>
        ({
            ...prev,
            [name]:validation(name,value)
        }))
    }

    const handleSubmit=(e)=>
    {
        e.preventDefault();

        const errorData={};

        fields.forEach(({name})=>
        {
            const error=validation(name,formData[name]);
            if(error)
            {
                errorData[name]=error;
            }
        })
        setErrors(errorData); 

        if(Object.keys(errorData).length===0)
        {
            alert("Forms Submitted");
            setStoredValue({name:formData.email})

        }
    }

  return (
    <>
    <h1>{storedValue?.name || ""}</h1>
    <form onSubmit={handleSubmit}>
        {fields.map(({name,placeholder,type})=>
        (
            <div key={name}>
                <input
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  value={formData[name]}
                  onChange={handleChange}

                />
                {
                    errors[name]&&(
                        <div style={{color:"red", marginTop:4}}>{errors[name]}</div>
                    )
                }
            </div>
        ))}
        <button type='submit'>Submit</button>

    </form>
    </>
  )
}

export default FormValidation
