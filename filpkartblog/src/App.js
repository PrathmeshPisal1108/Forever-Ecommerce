import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';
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
import AppLoader from './components/AppLoader';
import ShoppingDrawer from './components/ShoppingDrawer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(
      localStorage.getItem("userToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token")
    );
  });
  const [showLoader, setShowLoader] = useState(false);
  const [showShoppingDrawer, setShowShoppingDrawer] = useState(false);

  useEffect(() => {
    const handleStartLoader = () => {
      setShowLoader(true);
    };
    const handleOpenDrawer = () => {
      setShowShoppingDrawer(true);
    };
    window.addEventListener("app:startLoader", handleStartLoader);
    window.addEventListener("forever:openDrawer", handleOpenDrawer);
    return () => {
      window.removeEventListener("app:startLoader", handleStartLoader);
      window.removeEventListener("forever:openDrawer", handleOpenDrawer);
    };
  }, []);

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

  // Smooth scroll to top on every page transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className='min-h-screen bg-[#f4f7fb] flex flex-col justify-between font-sans text-slate-800 w-full overflow-x-hidden selection:bg-blue-600 selection:text-white'>
      {showLoader && (
        <AppLoader onComplete={() => setShowLoader(false)} />
      )}
      <ShoppingDrawer
        isOpen={showShoppingDrawer}
        onClose={() => setShowShoppingDrawer(false)}
      />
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
      
      {/* Main Dynamic Viewport with Smooth Page Transition */}
      <main className='flex-1 w-full pb-20 md:pb-8 pt-1'>
        <div key={location.pathname} className='page-transition w-full'>
          <Routes location={location}>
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
        </div>
      </main>

      {/* Footer (Hidden on Login screen for clean authentication experience) */}
      {isLoggedIn && (
        <div className='w-full mt-8 sm:mt-12 mb-16 md:mb-0'>
          <Footer />
        </div>
      )}
    </div>
  );
};

export default App;
