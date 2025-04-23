import React from 'react';
import { PiMatrixLogoThin } from "react-icons/pi";
import { useLoaderData, useParams } from 'react-router';

const LawyerDetails = ()=> {

const data =useLoaderData()
// console.log(data)
const {id}=useParams()
// console.log(id)

const singleLawyer = data.find(data=>data.id ===parseInt(id))
console.log(singleLawyer)

const { name, licenseNumber, image, experience,expertise,consultationFee,availableDays } = singleLawyer || {};
    return (
        <div className='my-4'>
        <div className='text-center p-18 rounded-2xl bg-[#0F0F0F0D] w-11/12 mx-auto '>
            <h1 className='text-[#141414] font-extrabold text-3xl'>Lawyer’s Profile Details</h1>
            <p className='text-[#141414B3] font-medium text-base
            '>A lawyer provides legal advice, prepares legal documents, and represents clients in court. They help people solve legal issues related to contracts, property, family, crime, business.</p>
        </div>


        <div className="card card-side bg-base-100 shadow-sm mx-auto w-11/12 my-8">
  <figure>
  <img className='w-[120px] rounded-3xl py-4 px-2 '
      src={image}/>
  </figure>
  <div className="card-body">
     <div  className='flex gap-4 '>
    <button className="btn rounded-3xl btn-active btn-accent">Available</button>
    <button className=" rounded-3xl btn btn-info">{experience} Years Experience</button>
    </div>
    <h2 className="card-title text-[#0F0F0F] font-extrabold text-2xl">{name}</h2>

<p className="flex items-center gap-4 text-[#0F0F0F99] font-medium text-lg">
  {expertise}
  <span className="flex items-center text-[#0F0F0FB3] text-base font-medium">
    <PiMatrixLogoThin className="ml-4 mr-1 font-extrabold" size={24} />
    License No: {licenseNumber}
  </span>
</p>

<div className="flex flex-wrap gap-2">
        {availableDays.map((day, index) => (
          <button key={index} className="btn btn-dash btn-warning">
            {day}
          </button>
        ))}
      </div>


 <p className='text-[#0F0F0F] font-medium text-lg'>Consultation Fee: <span className='text-gray-500'>Take {consultationFee}</span></p>    
    
  </div>
</div>

        </div>
    );
};

export default LawyerDetails;