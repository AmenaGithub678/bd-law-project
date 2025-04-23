import React from 'react';
import { PiMatrixLogoThin } from "react-icons/pi";
import './LawCard.css'
import { Link } from 'react-router';

const LawCard = ({lawyer}) => {
    // console.log(lawyer)
    const { name, licenseNumber, image, experience,expertise, id } = lawyer || {};

    return (
      <div> 
<div className="card card-side bg-base-100 shadow-sm px-12">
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
    <p className='text-[#0F0F0F99] font-medium text-lg'>{expertise}</p>
    <p className='flex text-[#0F0F0FB3] text-base font-medium '><span ><PiMatrixLogoThin className='font-extrabold' size={30}/></span>License No: {licenseNumber}</p>
    <div className="card-actions ">
      <Link to={`/lawyer-details/${id}`}>
      <button className="btn w-full rounded-2xl text-[#176AE5] font-bold text-base border-[#176AE533] bg-white hover:bg-[#AEEA94]">View Details</button>
      </Link>
    </div>
  </div>
</div>

</div> 


    );
};

export default LawCard;