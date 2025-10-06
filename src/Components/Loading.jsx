import React from 'react';
import { HashLoader } from 'react-spinners';

const Loading = () => {
    return (
        <div className='flex justify-center items-center h-[calc(100vh-273px)] text-4xl'>
            <HashLoader/>
        </div>
    );
};

export default Loading;