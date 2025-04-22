import React from 'react';
import Nav from '../Component/Nav';
import Footer from '../Component/Footer';
import { Outlet } from 'react-router';

const MainLayouts = () => {
    return (
        <>
        <Nav/>
        <Outlet/>
        <Footer/>
        </>
    );
};

export default MainLayouts;