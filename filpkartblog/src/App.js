import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Product from './pages/Product';
import Footer from './components/Footer';
import Login from './pages/Login';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import SearchBar from './components/SearchBar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(
      localStorage.getItem("userToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token")
    );
  });

  useEffect(() => {
    const handleAuthChange = () => {
      const logged = Boolean(
        localStorage.getItem("userToken") ||
        localStorage.getItem("token") ||
        localStorage.getItem("auth_token")
      );
      setIsLoggedIn(logged);
    };

    window.addEventListener("authChange", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      window.removeEventListener("authChange", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  return (
    <div className='min-h-screen bg-[#f0f7ff] flex flex-col justify-between font-sans text-gray-800 w-full overflow-x-hidden selection:bg-blue-100 selection:text-blue-900'>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      
      {/* Top Application Navbar */}
      <Navbar />

      {/* Global Search Bar Overlay */}
      {isLoggedIn && <SearchBar />}
      
      {/* Main Dynamic Viewport (Optimized with responsive padding & safe-area spacing for WebApp) */}
      <main className='flex-1 w-full pb-20 md:pb-8 pt-1'>
        <Routes>
          <Route
            path='/login'
            element={
              isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <Login />
                </div>
              )
            }
          />
          <Route path='/' element={isLoggedIn ? <Home /> : <Navigate to="/login" replace />} />
          <Route path='/collection' element={isLoggedIn ? <Collection /> : <Navigate to="/login" replace />} />
          <Route
            path='/about'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <About />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path='/contact'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <Contact />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path='/product/:productId'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <Product />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path='/cart'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <Cart />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path='/place-order'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <PlaceOrder />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path='/orders'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <Orders />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path='/profile'
            element={
              isLoggedIn ? (
                <div className='max-w-[1600px] w-full mx-auto px-2 sm:px-6 lg:px-10 py-2 sm:py-6'>
                  <Profile />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path='*' element={<Navigate to={isLoggedIn ? "/" : "/login"} replace />} />
        </Routes>
      </main>

      {/* Footer (Hidden on Login screen for clean authentication experience) */}
      {isLoggedIn && (
        <div className='bg-white border-t border-gray-200 mt-6 sm:mt-10 w-full mb-16 md:mb-0'>
          <div className='w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-8'>
            <Footer />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
