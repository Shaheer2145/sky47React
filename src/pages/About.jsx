import MiniHeroSection from '../components/MiniHeroSection';
import ContactusSection from '../components/ContactusSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import ScaleableSection from '../components/ScaleableSection';
import WhatWeStandForSection from '../components/WhatWeStandForSection';
import PopupSection from '../components/PopupSection';
import useSWR from 'swr'
import { Helmet } from 'react-helmet';
import { useEffect, useState } from 'react';
import { secureFetcher, SECURITY_CONFIG } from '../config/security';

function AboutUs() {

  const [popup, setPopup] = useState(false);


  const { data: AboutData, error, isLoading } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/148`, secureFetcher);
  const { data: AboutPageData, error: AboutPageDataError, isLoading: AboutPageDataLoading } = useSWR('https://sky47.com.pk/admin/wp-json/wp/v2/pages/148', secureFetcher);
  // Counter animation effect
  useEffect(() => {
    const animateCounters = () => {
      const counters = document.querySelectorAll('.counter');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
          if (current < target) {
            current += increment;
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        };

        updateCounter();
      });
    };

    animateCounters();
  }, []); 
  return (
    <>
      <Helmet>
        <title>Sky47 | About Us</title>
      </Helmet>
      <MiniHeroSection data={AboutData?.acf?.hero_banner} />
      <ContentBelowHeroBanner data={AboutData?.acf?.content_below_hero_banner} />
      {/* counter section  */}
      <div className="counters_section">
        <div className="card-wrapper">
          <div className="card">
            <div className="card-content">
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Icons-All.png" alt="Location Icon" />
              <h3><span className="counter" data-target="3">0</span>+ Sites</h3>
            </div>
            <p>Strategically located data center campuses across Pakistan for regional resilience and low-latency delivery.</p>
          </div>
          <div className="separator"></div>
          <div className="card">
            <div className="card-content">
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Icons-All-1.png" alt="Leaf Icon" />
              <h3><span className="counter" data-target="50">0</span>MW+ Power</h3>
            </div>
            <p>High-capacity infrastructure designed to support hyperscale, AI, and enterprise-grade workloads.</p>
          </div>
          <div className="separator"></div>
          <div className="card">
            <div className="card-content">
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Icons-All-2.png" alt="Blocks Icon" />
              <h3><span className="counter" data-target="3000">0</span>+ Racks</h3>
            </div>
            <p>Scalable colocation space with high-density rack support for GPU clusters, cloud nodes, and critical systems.</p>
          </div>
        </div>
      </div>
      <WhatWeStandForSection data={AboutPageData?.acf?.what_we_stand_section}/>
      <ContactusSection />
      <ScaleableSection data={AboutPageData?.acf?.ai_ready_section}/>
      

      {popup && <PopupSection popup={(x) => setPopup(x)} />}
    </>
  );
}
export default AboutUs;
