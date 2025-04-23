import React from 'react';
import CountUp from 'react-countup';

import doctorImg from '../assets/success-doctor.png'
import patientImg from '../assets/success-patients.png'
import reviewImg from '../assets/success-review.png'
import staffImg from '../assets/success-staffs.png'
const Counter = () => {
  return (
    <div className='my-25 w-11/12 mx-auto'>
      
      <div className=' content-center items-center text-center'>
          <h1 className='font-bold text-4xl text-[#0F0F0F]'>
          We Provide Best Law Services
          </h1>
          <p className='font-normal text-lg text-[#0F0F0F]'>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
      </div>
      
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-8'>
      
      
      <div className="card  bg-[#0F0F0F0D] card-md shadow-sm">
        <div className="card-body ">
         
          <img src={doctorImg} className='w-[50px]'/>
          <h2 className="card-title text-5xl text-[#0F0F0F] font-bold">  <CountUp end={199} 
           duration={2.75}
           delay={1}/>+</h2>
          <p className='text-xl font-medium text-[#0F0F0F99]'>Total Lawyer</p>
         
        </div>
      </div>
      
      <div className="card  bg-[#0F0F0F0D] card-md shadow-sm">
        <div className="card-body">
         
          <img src={patientImg} className='w-[50px]'/>
          <h2 className="card-title text-5xl text-[#0F0F0F] font-bold"><CountUp end={467} 
           duration={2.75}
           delay={1}/>+</h2>
          <p className='text-xl font-medium text-[#0F0F0F99]'>Total Reviews</p>
         
        </div>
      </div>
      
      <div className="card bg-[#0F0F0F0D] card-md shadow-sm">
        <div className="card-body">
       
          <img src={reviewImg} className='w-[50px]'/>
          <h2 className="card-title text-5xl text-[#0F0F0F]font-bold"> <CountUp end={1900}  duration={2.75}
           delay={1} />+</h2>
          <p className='text-xl font-medium text-[#0F0F0F99]'>Cases Initiated</p>
        
        </div>
      </div>
      
      <div className="card bg-[#0F0F0F0D] card-md shadow-sm">
        <div className="card-body">
         
          <img src={staffImg} className='w-[50px]'/>
          <h2 className="card-title text-5xl text-[#0F0F0F]font-bold"> <CountUp end={300}
           duration={2.75}
           delay={1}   />+</h2>
          <p className='text-xl font-medium text-[#0F0F0F99]'>Total Stuffs</p>
         
        </div>
      </div>
      </div>
      </div>
  );
};

export default Counter;






 


