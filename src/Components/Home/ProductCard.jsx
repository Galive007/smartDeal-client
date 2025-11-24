import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({product}) => {
    const {_id,image,title,price_min,price_max}=product
    // console.log(image);
    
    return (
        <div>
            <div className="rounded-2xl shadow-md border border-gray-200 overflow-hidden flex flex-col justify-between p-4">
                <div className=" w-full h-auto md:h-[200px] lg:h-[200px] ">
                    <img src={image} alt=""
                    className='md:h-[200px] lg:h-[200px] xl:h-[200px] w-full'/>
                </div>

                <div className="flex flex-col gap-2 px-4 py-3">
                    <h2 className="font-semibold text-[#001931] text-sm">
                        {title}
                    </h2>
                    <p className="text-purple-600 font-medium text-sm">$ {price_min} - {price_max}</p>

                    <Link to={`/productsDettails/${_id}`} className="mt-2 text-center text-sm text-purple-600 border border-purple-500 rounded-md py-1 hover:bg-purple-50 transition-all">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;