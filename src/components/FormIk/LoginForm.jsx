import React from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";


const LoginForm=()=>
{
    const validate=(values)=>
    {
        const errors={};

        if(!values.email)
        {
            errors.email="Email is Required";
        }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
        {
            errors.email="Invalid Email Format";
        }
        if(!values.password)
        {
            errors.password="Password is Required";
        }
        else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(values.password))
        {
            errors.password="Invalid Password Format"
        }
        return errors;
    }

    const handleSubmit=(values,{resetForm})=>
    {
        alert(`${values.email} logged in`);

        resetForm();
    }

    return(
        <div>
            <h2>Login</h2>

            <Formik
            initialValues={{email:"",password:""}}
            validate={validate}
            onSubmit={handleSubmit}
            >

            {({isSubmitting})=>(
                <Form>
                    <div>
                        <label>Email:</label>
                        <Field type="email" name="email" placeholder="Enter the email"/>
                        <ErrorMessage name="email" component="div" style={{color:"red"}}/>
                        
                    </div>
                    <div>
                        <label>Password:</label>
                        <Field type="password" name="password" placeholder="Enter the password"/>
                        <ErrorMessage name="password" component="div" style={{color:"red"}}/>
                        
                    </div>
                    <button type="submit" disabled={isSubmitting}>Login</button>
                </Form>
            )}
            </Formik>
        </div>
    )
}
export default LoginForm;