import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Register = () => {
    const [show, setShow] = useState(false)
    const { createUser, updateUser, setUser,googleLogin } = useContext(AuthContext)

    const location=useLocation()
    const navigate=useNavigate()
    const handleRegister = (e) => {
        e.preventDefault()
        // console.log('clicked');
        const form = e.target
        const name = form.name.value
        const email = form.email.value
        const image = form.image.value
        const password = form.password.value


        createUser(email, password)
            .then(result => {
                toast.success('Registration Successfully')
                const user = result.user
                // console.log(user);

                updateUser({ displayName: name, photoURL: image })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: image })
                        navigate('/')
                    }).catch(err => {
                        toast.warning('Account created, but profile update failed.',err);
                        setUser(user)
                    })
            }).catch(error => {
                const errorCode = error.code;

                // 3. Check the error code directly
                if (errorCode === 'auth/email-already-in-use') {
                    toast('This email is already registered. Please try logging in or using a different email.');
                } else if (errorCode === 'auth/weak-password') {
                    toast('Password should be at least 6 characters.');
                } else {
                    // Handle other unexpected errors
                    toast('Registration failed. Please try again.');
                }
            })

        form.reset()
    }
    const handleGoogleLogin=()=>{
        googleLogin()
        .then((result)=>{
            toast.success('Login Successfully')
            const user=result.user
            // console.log(user);
            setUser(user)
            //create user in the database
            navigate(`${location.state ? location.state : '/'}`)
            const newUser={
                name:result.user.displayName,
                email:result.user.email,
                image:result.user.photoURL,
            }
            fetch('http://localhost:3000/users',{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                body:JSON.stringify(newUser)
            })
            .then(res=>res.json())
            .then(data=>{
                console.log('Data after user save',data);
            })
        }).catch(error=>{
            const errorCode = error.code;
            toast.error(errorCode)
            // console.log(errorCode);
            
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
                        <h1 className="text-3xl font-bold">Registration now!</h1>
                        <p>Already have an account? <Link to='/login' className='gradient-text'>Login Now</Link></p>
                    </div>
                    <form onSubmit={handleRegister}>
                        <fieldset className="fieldset">
                            <label className="label">Name</label>
                            <input type="text" className="input" placeholder="Name" name='name' />
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" name='email' />
                            <label className="label">Image-URL</label>
                            <input type="text" className="input" placeholder="smsowkothasan@gmail.com" name='image' />
                            <label className="label">Password</label>

                            <div className='relative'>
                                <input type={show ? 'text' : "password"} className="input" placeholder="Password" name='password' />
                                <button className='absolute top-3.5 right-6' onClick={handleToggleShowPassword}>{show ? <FaEyeSlash /> : <FaEye />}</button>
                            </div>
                            <button className="btn btn-neutral mt-4">Register</button>

                        </fieldset>
                    </form>
                    <div className="flex items-center text-gray-800 text-sm font-semibold">
                        <div className="flex-1 border-t border-gray-300"></div>
                        <span className="px-3 text-white">OR</span>
                        <div className="flex-1 border-t border-gray-300"></div>
                    </div>
                    <div>
                        {/* Google */}
                        <button onClick={handleGoogleLogin} className="btn w-full bg-white text-black border-[#e5e5e5]">
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Login with Google
                        </button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Register;