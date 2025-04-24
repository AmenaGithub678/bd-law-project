import React from 'react';

const NoLawyer = ({ lawyerInvalidId }) => {
  return (
    <div className='text-center mx-auto'>
      <h1 className='text-[#0F0F0F] font-bold text-2xl my-4'>No Lawyer Found!!!</h1>

      <p className='text-gray-700 text-lg'>
        No Lawyer Found with this License No - <span className='font-semibold'>{lawyerInvalidId}</span>
      </p>

      <button
        onClick={() => window.location.href = '/'}
        className='btn btn-soft btn-secondary bg-[#0EA106] text-white rounded-3xl my-5'
      >
        View All Lawyer
      </button>
    </div>
  );
};

export default NoLawyer;
