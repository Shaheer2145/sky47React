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
// const logo = './public/assets/img/LoaderSky47.gif';
const logo = './../assets/img/LoaderSky47.gif';

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const fetcher = (...args) => fetch(...args).then(res => res.json());

  const { data: navigationData } = useSWR('https://sky47.activ8.digital/cms/wp-json/custom/v1/menu', fetcher);
  
  React.useEffect(() => {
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
    <BrowserRouter basename="/frontend">
     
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
