import React from 'react';
import Nav from '../Component/Nav';
import Footer from '../Component/Footer';
import { Outlet } from 'react-router';

const MainLayouts = () => {
    return (
        <>
       
        <Nav/>
        <div className=' min-h-[calc(100vh-302px)]'>
        <Outlet/>
        </div>
        <Footer/>
        
     
        </>
    );
};

export default MainLayouts;