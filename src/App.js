import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import useSWR from 'swr';
import Home from './pages/Home';
import AboutUs from './pages/About';
import ContactUs from './pages/Contact';
import Services from './pages/Services';
import Careers from './pages/Careers';
import Leadership from './pages/Leadership';
import Facilities from './pages/Facilities';
import React from 'react';
import { secureFetcher, SECURITY_CONFIG } from './config/security';

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const { data: navigationData } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.MENU_ENDPOINT}`, secureFetcher);
  
  React.useEffect(() => {
    // Security: Remove development information in production
    if (window.location.hostname !== 'localhost') {
      // Hide console logs in production
      console.log = () => {};
      console.warn = () => {};
      console.error = () => {};
    }

    // Security: Prevent caching of sensitive pages
    if (window.location.pathname.includes('/contact') || 
        window.location.pathname.includes('/admin')) {
      // Add no-cache headers for sensitive pages
      const meta = document.createElement('meta');
      meta.httpEquiv = 'Cache-Control';
      meta.content = 'no-cache, no-store, must-revalidate';
      document.head.appendChild(meta);
    }

    const preloader = document.getElementById('preloader');
    const body = document.body;

    body.classList.add('loading');
    const minDisplayTime = 6500;
    const startTime = Date.now();

    function hidePreloader() {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minDisplayTime - elapsedTime);

      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('fade-out');
        }
        body.classList.remove('loading');
        body.classList.add('loaded');
        setTimeout(() => {
          if (preloader) {
            preloader.style.display = 'none';
          }
        }, 500);
      }, remainingTime);
    }

    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      window.addEventListener('load', hidePreloader);
    }

    const fallbackTimeout = setTimeout(hidePreloader, 5000);

    return () => {
      window.removeEventListener('load', hidePreloader);
      clearTimeout(fallbackTimeout);
    };
  }, []);

  return (
    <BrowserRouter basename="/vapt">
     
      <ScrollToTop />
      <Header data={navigationData} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/facilities" element={<Facilities />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
