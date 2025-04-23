import React from 'react';
import LawCard from './LawCard';


const Container = ({lawyers}) => {
    console.log(lawyers)
    return (
        <div className='py-14'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-8'>
           {
  lawyers.map(lawyer => 
    <LawCard key={lawyer.id} lawyer={lawyer} />
  )
}

        </div>
        </div>
    );
};

export default Container;