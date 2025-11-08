import React from 'react';
import bgLeft from '../../assets/bg-hero-left.png'
import bgRight from '../../assets/bg-hero-right.png'
import { Search } from 'lucide-react';
import { Link } from 'react-router';
const Banner = () => {
    return (
        <div className='pb-5 lg:pb-16'>
            <div className='flex justify-center items-center bg-[linear-gradient(127deg,#FFE6FD_5.68%,#E0F8F5_92.19%)] py-8'>
                <div>
                    <img src={bgLeft} alt="" />
                </div>
                <div className='flex-1'>
                    <div className='w-auto lg:w-3/4 mx-auto text-center space-y-4'>
                        <h1 className='text-[#001931] font-bold text-2xl md:text-4xl lg:text-6xl'>Deal your <span className='gradient-text'>Products</span> <br />
                            in a <span className='gradient-text'>Smart</span> way !</h1>
                        <p className='text-[#627382] md:text-xl'>SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!</p>
                        <div className="flex items-center w-auto md:w-[512px] h-[39px] rounded-full mx-auto bg-white shadow-md overflow-hidden">
                            <input
                                type="text"
                                placeholder="Search for Products, Categories..."
                                className="flex-1 px-4 text-sm text-gray-700 placeholder-gray-400 outline-none"
                            />
                            <Link className="bg-gradient-to-l from-purple-500 to-indigo-500 text-white p-2 px-4 h-full flex items-center justify-center">
                                <Search className="w-4 h-4" />
                            </Link>
                        </div>
                        <div>
                            <Link to='/allProducts' className='btn gradient-animate-btn mr-0 mb-2 md:mb-0 md:mr-3'>Watch All Products</Link>
                            <button className='btn gradient-animate-btn'>Post an Product</button>
                        </div>
                    </div>
                </div>
                <div>
                    <img src={bgRight} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Banner;