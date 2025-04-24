import React from 'react';
import errorImg from '../assets/Error.png'
import { Link, useNavigation } from 'react-router';
import Nav from '../Component/Nav';

const Contact = () => {


    const navigation = useNavigation();

    if (navigation.state === 'loading') {
      return (
        <div className="flex justify-center items-center min-h-screen">
          <span className="loading loading-bars loading-lg"></span>
        </div>
      );
    }


    return (

        
        <div>



<Nav/>

           <div className='flex justify-center items-center
           min-h-[calc(100vh-80px)]'>
           <img src={errorImg} className='max-w-full max-h-screen'/>
           </div>
           <div className=' text-center '>
            <h2 className='text-[#FCF259] text-5xl font-semibold'>Opps! Page Not Found.</h2>
            <p className='text-[#2f3237] text-2xl font-medium my-4'>The page You are looking is not exist!!!!</p>
            <Link to='/'>
            <button className="btn btn-soft btn-secondary bg-[#0EA106] text-white 
             rounded-3xl my-5">Go Back Home</button>
            </Link>

          
           </div>
        </div>
    );
};

export default Contact;