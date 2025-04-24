import React from 'react';
import Nav from '../Component/Nav';
import Footer from '../Component/Footer';
import { Outlet, useNavigation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

const MainLayouts = () => {
  const navigation = useNavigation(); // 💡 this tracks route changes

  return (
    <>
      <Nav />

      {/* Spinner appears when navigating */}
      {navigation.state === 'loading' && (
        <div className="flex justify-center items-center py-4">
          <span className="loading loading-bars loading-lg"></span>
        </div>
      )}

      <div className="min-h-[calc(100vh-302px)]">
        <Outlet />
        <Toaster position="top-right" reverseOrder={false} />
      </div>

      <Footer />
    </>
  );
};

export default MainLayouts;
