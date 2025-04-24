import React from 'react';
import { useLoaderData, useParams, useNavigate } from 'react-router';
import { addAppointment } from '../utils'; 
import NoLawyer from './NoLawyer';

const LawyerDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();


  
  // Find the single lawyer based on ID
  const singleLawyer = data.find((lawyer) => lawyer.id === parseInt(id));

  if (!singleLawyer) {
    return <NoLawyer lawyerInvalidId={id} />;
  }
  const { name, licenseNumber, image, experience, expertise, consultationFee, availableDays } = singleLawyer || {};

  // Handle Appointment Booking
  const handleAppointment = () => {
    addAppointment(singleLawyer);
    navigate('/about');
  };

  return (
    <div className="my-4">
      <div className="text-center p-18 rounded-2xl bg-[#0F0F0F0D] w-11/12 mx-auto">
        <h1 className="text-[#141414] font-extrabold text-3xl">Lawyer’s Profile Details</h1>
        <p className="text-[#141414B3] font-medium text-base">
          A lawyer provides legal advice, prepares legal documents, and represents clients in court. They help people solve legal issues related to contracts, property, family, crime, business.
        </p>
      </div>

      {/* Lawyer's Profile Card */}
      <div className="card card-side bg-base-100 shadow-sm mx-auto w-11/12 my-8">
        <figure>
          <img className="w-[120px] rounded-3xl py-4 px-2" src={image} />
        </figure>
        <div className="card-body">
          <div className="flex gap-4">
            <button className="btn rounded-3xl btn-active btn-accent">Available</button>
            <button className="rounded-3xl btn btn-info">{experience} Years Experience</button>
          </div>
          <h2 className="card-title text-[#0F0F0F] font-extrabold text-2xl">{name}</h2>
          <p className="flex items-center gap-4 text-[#0F0F0F99] font-medium text-lg">
            {expertise}
            <span className="flex items-center text-[#0F0F0FB3] text-base font-medium">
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
          <p className="text-[#0F0F0F] font-medium text-lg">Consultation Fee: {consultationFee} Taka</p>
        </div>
      </div>

      {/* Book Appointment Button */}
      <div>
        <div className="card w-11/12 mx-auto bg-base-100 card-xl shadow-sm">
          <div className="card-body text-center">
            <h2 className="text-[#0F0F0F] font-bold text-2xl">Book an Appointment</h2>
            
            <button onClick={handleAppointment} className="btn btn-soft btn-secondary bg-[#0EA106] text-white md:w-[100%] rounded-3xl mt-2">
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDetails;
