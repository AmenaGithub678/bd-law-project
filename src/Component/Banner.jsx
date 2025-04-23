import React from 'react';
import bannerImg from '../assets/banner-img-1.png'
const Banner = () => {
    return (
       <div
        className="hero w-11/12 mx-auto py-4 ">
      <img src={bannerImg} alt='Banner Img' className='rounded-2xl'/>
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
            <div className="md:max-w-5xl">
              <h1 className="mb-5 text-2xl md:text-5xl font-bold">It avoids subjective claims or exaggeration that might raise red flags legally</h1>
              <p className="mb-5 tex-lg ">
              Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
              </p>
            </div>
          </div>
        </div>
    );
};

export default Banner;