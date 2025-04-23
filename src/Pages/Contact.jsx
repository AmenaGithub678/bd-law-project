import React from 'react';
import errorImg from '../assets/Error.png'

const Contact = () => {
    return (
        <div>
           <div className='flex justify-center items-center
           min-h-[calc(100vh-80px)]'>
           <img src={errorImg} className='max-w-full max-h-screen'/>
           </div>
           <div className=' text-center '>
            <h2 className='text-[#FCF259] text-5xl font-semibold'>Opps! Page Not Found.</h2>
            <p className='text-[#2f3237] text-2xl font-medium my-4'>The page You are looking is not exist!!!!</p>
           </div>
        </div>
    );
};

export default Contact;