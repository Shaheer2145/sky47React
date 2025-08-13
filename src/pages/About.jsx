import MiniHeroSection from '../components/MiniHeroSection';
import ContactusSection from '../components/ContactusSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import ScaleableSection from '../components/ScaleableSection';
import PopupSection from '../components/PopupSection';
import useSWR from 'swr'
import { Helmet } from 'react-helmet';
import { useEffect, useState } from 'react';
import { secureFetcher, SECURITY_CONFIG } from '../config/security';

function AboutUs() {

  const [popup, setPopup] = useState(false);


  const { data: AboutData, error, isLoading } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/148`, secureFetcher);
  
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
  }, []); // Run once after mount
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
      {/* What We Stands For Section start */}
      <div className="what_we_stand_for">
        <div className="what_we_stand_for_container">
          <div className="content-header">
            <h1 className="main-heading">What We Stand For</h1>
          </div>

          <div className="cards-container">
            <div className="service-card">
              <div className="frame-group-wrapper">
                <div className="frame-group">
                  <div className="frame-ellipse"></div>
                  <div className="frame-div"></div>
                  <div className="frame-ellipse-2"></div>
                </div>
              </div>
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Sovereignity.png" alt="Elastic Compute" className="card-icon" />
              <h3 className="card-title">Sovereignty First</h3>
              <p className="card-description">We ensure full local data control, regulatory alignment, and infrastructure sovereignty across every service we deliver.</p>
            </div>

            <div className="service-card">
              <div className="frame-group-wrapper">
                <div className="frame-group">
                  <div className="frame-ellipse"></div>
                  <div className="frame-div"></div>
                  <div className="frame-ellipse-2"></div>
                </div>
              </div>
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Engineered-for-Scale.png" alt="Virtual Networking" className="card-icon" />
              <h3 className="card-title">Engineered for Scale</h3>
              <p className="card-description">Engineered with Tier III/IV grade reliability, our platform supports uninterrupted critical operations round the clock.</p>
            </div>

            <div className="service-card">
              <div className="frame-group-wrapper">
                <div className="frame-group">
                  <div className="frame-ellipse"></div>
                  <div className="frame-div"></div>
                  <div className="frame-ellipse-2"></div>
                </div>
              </div>
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Carrier-Neutral-by-Design.png" alt="High-Performance Storage" className="card-icon" />
              <h3 className="card-title">Carrier Neutral by Design</h3>
              <p className="card-description">Seamlessly connected to multiple ISPs and subsea cables, Sky47 offers unmatched cloud interconnect and digital exchange capabilities.</p>
            </div>

            <div className="service-card">
              <div className="frame-group-wrapper">
                <div className="frame-group">
                  <div className="frame-ellipse"></div>
                  <div className="frame-div"></div>
                  <div className="frame-ellipse-2"></div>
                </div>
              </div>
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/AI-Optimized-Architecture.png" alt="Container-Ready Architecture" className="card-icon" />
              <h3 className="card-title">AI Optimized Architecture</h3>
              <p className="card-description">Our architecture supports high density compute, HPC workloads, and AI native applications ready to lead tomorrow's breakthroughs.</p>
            </div>
          </div>
          <div className="what_we_stand_for_btn">
            <a className="white_btn" onClick={() => setPopup(true)} >
              Talk to Our Experts
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 20 20" fill="none">
                <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="black" />
                <path d="M13.5211 12.7727L13.298 7.10815C13.2915 7.00261 13.2643 6.89775 13.2179 6.79958C13.129 6.60182 12.9682 6.44104 12.7705 6.35212C12.6723 6.30574 12.5675 6.27855 12.4619 6.27209L6.79738 6.04892C6.69175 6.04476 6.58797 6.06145 6.49198 6.09803C6.39598 6.1346 6.30964 6.19036 6.23789 6.26211C6.09299 6.40701 6.0163 6.60827 6.02471 6.8216C6.03311 7.03493 6.12592 7.24286 6.28271 7.39965C6.4395 7.55644 6.64743 7.64925 6.86076 7.65765L10.5935 7.79906L5.91933 12.4732C5.77502 12.6175 5.69864 12.8179 5.70701 13.0304C5.71539 13.2429 5.80781 13.4499 5.96396 13.6061C6.12012 13.7623 6.3272 13.8547 6.53966 13.863C6.75212 13.8714 6.95256 13.795 7.09687 13.6507L11.771 8.9766L11.9124 12.7093C11.9161 12.815 11.9408 12.9206 11.9849 13.02C12.029 13.1194 12.0918 13.2106 12.1695 13.2883C12.2472 13.366 12.3384 13.4287 12.4378 13.4729C12.5371 13.517 12.6427 13.5416 12.7485 13.5454C12.8542 13.55 12.9582 13.5336 13.0544 13.4972C13.1506 13.4607 13.2371 13.405 13.309 13.3332C13.3808 13.2613 13.4365 13.1748 13.4729 13.0786C13.5094 12.9824 13.5257 12.8785 13.5211 12.7727Z" fill="black" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <ContactusSection />
      <ScaleableSection />

      {popup && <PopupSection popup={(x) => setPopup(x)} />}
    </>
  );
}
export default AboutUs;
