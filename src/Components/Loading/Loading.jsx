import React from 'react';

import { DotLoader } from 'react-spinners';
import MyContainer from '../MyContainer/MyContainer';

const Loading = () => {
    return (
        <MyContainer>
            <div className='flex justify-center items-center mt-[400px] max-h-screen'>
                <DotLoader />
            </div>
        </MyContainer>
    );
};

export default Loading;