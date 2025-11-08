import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Login = () => {
    const [show, setShow] = useState(false)
    const { signInUser } = useContext(AuthContext)
    const location=useLocation()
    const navigate=useNavigate()
    const handleLogin = (e) => {
        e.preventDefault()
        const form = e.target
        const email = form.email.value
        const password = form.password.value
        // console.log({ email, password });

        signInUser(email,password)
        .then((result)=>{
            const user=result.user
            toast.success('Login Successfully',user)
            // console.log(user); 
            navigate(`${location.state ? location.state : '/'}`)
        })
        .catch(error=>{
            const errorMessage=error.message
            // console.log(errorMessage);
            toast.error(errorMessage)
        })
    }
    const handleToggleShowPassword = (e) => {
        e.preventDefault()
        setShow(!show)
    }
    return (
        <div className='min-h-screen flex items-center'>
            <div className="card bg-base-100 w-full border-2 mx-auto max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <div className='text-center space-y-2'>
                        <h1 className="text-3xl font-bold">Login</h1>
                        <p>Don't have an account? <Link to='/register' className='gradient-text'>Register Now</Link></p>
                    </div>
                    <form onSubmit={handleLogin}>
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" name='email' />
                            <label className="label">Password</label>
                            <div className='relative'>
                                <input type={show ? 'text' : "password"} className="input" placeholder="Password" name='password' />
                                <button className='absolute top-3.5 right-6' onClick={handleToggleShowPassword}>{show ? <FaEyeSlash /> : <FaEye />}</button>
                            </div>
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Login</button>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;