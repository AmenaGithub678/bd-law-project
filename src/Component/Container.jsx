import React, { useEffect, useState } from 'react';
import LawCard from './LawCard';


const Container = ({lawyers}) => {
    // console.log(lawyers)

    const [displayLaweyers,setDisplayLaweyers] = useState([])
    const [showAll,setShowAll]=useState(false)

 useEffect(()=>{
    if(showAll){
        setDisplayLaweyers(lawyers)
    }
    else{
        setDisplayLaweyers(lawyers.slice(0,6))
    }
    },[showAll,lawyers])

    return (
        <div className='pt-25 w-11/12 mx-auto'>
        <div className=' text-center items-center '>
        <h1 className='text-[#0F0F0F] text-4xl font-medium'>Our Best Lawyers</h1>
        <p className='font-normal text-base text-[#0F0F0FCC] mt-4'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
     </div>
    <div className='py-14'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-8'>
           {        
  displayLaweyers.map(lawyer => 
    <LawCard key={lawyer.id} lawyer={lawyer} />
  )
}

        </div>
        </div>

        <div className='text-center flex items-center justify-center'>
    <button onClick={()=>{setShowAll(!showAll)
        if(showAll)window.scrollTo(0,200)}
    } className="btn bg-[#0EA106] rounded-2xl text-[#FFFFFF]
text-lg">{showAll ? 'show less Lawyer':'Show All Lawyer'}</button>
</div>

        </div>
    );
};

export default Container;