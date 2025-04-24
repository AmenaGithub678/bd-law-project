import React from 'react';

const NoLawyer = () => {
    return (
        <div className='text-center mx-auto'>
            <h1 className='text-[#0F0F0F] font-bold text-2xl my-4'>No Lawyer Found!!!</h1>
            <p>No Lawyer Found with this License No -

            </p>

            <button onClick={() => window.location.href = '/'}className='btn btn-soft btn-secondary bg-[#0EA106] text-white 
             rounded-3xl my-5'>View All Lawyer</button>
        </div>
    );
};

export default NoLawyer;