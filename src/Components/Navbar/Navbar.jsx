import React, { useContext } from 'react';
import { Link } from 'react-router';
import MyContainer from '../MyContainer/MyContainer';
import MyLink from '../MyLink/MyLink';
import { AuthContext } from '../../Contexts/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
   

    const { user, signoutUser } = useContext(AuthContext)
    // console.log(user);
     const links = <div className='flex flex-col items-start lg:items-center lg:flex-row gap-5 font-semibold'>
        <MyLink to='/'>Home</MyLink>
        <MyLink to='/allProducts'>All Products</MyLink>
        {
            user && <>
                <MyLink to='/myProducts'>My Products</MyLink>
                <MyLink to='/myBids'>My Bids</MyLink>
                <MyLink to='/createAProduct'>Create A Product</MyLink>
            </>
        }
    </div>

    const handleLogout = () => {
        signoutUser()
            .then(() => {
                toast.success('LogOut Successfully')
            }).catch((error) => {
                const errorMessage = error.message
                toast.error(errorMessage)
            })
    }

    return (
        <MyContainer>
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <Link to='/'><h1 className='text-3xl font-bold'>Smart<span className='gradient-text'>Deals</span></h1></Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end gap-3">
                    {user ? <>
                        <Link onClick={handleLogout} className='btn gradient-animate-btn px-8 py-2'>Logout</Link>
                    </> : <>
                        <Link to='/login' className='btn gradient-animate-btn px-8 py-2'>Login</Link>
                        <Link to='/register' className='btn gradient-animate-btn px-8 py-2'>Registration</Link>
                    </>}
                </div>
            </div>
        </MyContainer>
    )
};

export default Navbar;


// <MyContainer>
//     <div className='flex justify-between items-center flex-col md:flex-row py-5'>
//         <div className='flex justify-center items-center '>
//             <Link to='/'>
//                 <h1 className='text-3xl font-bold'>Smart<span className='gradient-text'>Deals</span></h1>
//             </Link>
//         </div>
//         <div className='nav flex items-center gap-6 mb-3 md:mb-0'>
//             <MyLink to='/' className='text-white'>Home</MyLink>
//             <MyLink to='/allProducts' className='text-white'>All Products</MyLink>
//             {/* <MyLink to='/profile' className='text-secondary'>My Profile</MyLink> */}
//             {/* <NavLink to='/career'>Career</NavLink> */}
//         </div>
//         <div className='login-btn flex items-center gap-3 mb-3 md:mb-0'>
//             <Link to='/auth/login' className='btn gradient-animate-btn px-8 py-2'>Login</Link>
//             {/* <img className='w-12 rounded-full' src={`${user ? user.photoURL : NavImg}`} alt="" title={user ? user.displayName : "Guest"} />

//             {user ?
//                 <>
//                     <button  onClick={handleLogout}
//                         className='btn bg-primary text-base-100 px-8 py-2'>Logout</button>
//                 </>
//                 :
//                 <>
//                     <Link to='/auth/login' className='btn bg-primary text-base-100 px-8 py-2'>Login</Link>
//                 </>
//             } */}
//         </div>
//     </div>
// </MyContainer>