import React, { Suspense } from 'react';
import MyContainer from '../MyContainer/MyContainer';
import { Search } from 'lucide-react';
import Banner from './Banner';
import LatestProducts from './LatestProducts';
import { HashLoader } from 'react-spinners';

const latestProductsPromise = fetch('http://localhost:3000/latest-products').then(res => res.json())

const Home = () => {
    return (
        <>
            <Banner />
            <MyContainer>
                <div className='text-center mb-4'>
                    <h1 className='font-bold text-3xl'>Recent <span className='gradient-text'>Products</span></h1>
                </div>
                <Suspense fallback={<h1><HashLoader /></h1>}>
                    <LatestProducts latestProductsPromise={latestProductsPromise}>
                    </LatestProducts>
                </Suspense>
            </MyContainer>

        </>
    );
};

export default Home;