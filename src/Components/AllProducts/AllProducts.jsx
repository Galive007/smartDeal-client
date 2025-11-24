import ProductCard from '../Home/ProductCard';
import MyContainer from '../MyContainer/MyContainer';
import { useEffect, useState } from 'react';
// import useAuth from '../Hooks/useAuth';


const AllProducts = () => {
    // const {user}=useAuth
    const [products,setProducts]=useState([])

    useEffect(()=>{
        
            fetch('http://localhost:3000/products')
                .then(res => res.json())
                .then(data => {
                    setProducts(data)
                })
            },[])
            // console.log('data paichi', products);

    return (
        <MyContainer>
            <div className='text-center gradient-text text-2xl mb-5'>All Products</div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-10'>
                {
                    products.map(product=><ProductCard key={product._id} product={product}></ProductCard>)
                }
            </div>
        </MyContainer>
    );
};

export default AllProducts;