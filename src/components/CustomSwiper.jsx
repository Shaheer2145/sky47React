import React, { useState, useEffect, useRef } from 'react';

const getPositionClass = (index, activeIndex, total) => {
  let diff = (index - activeIndex + total) % total;
  if (diff > total / 2) diff -= total;

  if (diff === 0) return 'active';
  if (diff === 1) return 'right-1';
  if (diff === 2) return 'right-2';
  if (diff === 3) return 'right-3';
  if (diff === 4) return 'right-4';
  if (diff === -1) return 'left-1';
  if (diff === -2) return 'left-2';
  if (diff === -3) return 'left-3';
  if (diff === -4) return 'left-4';
  return 'hidden';
};

const CustomSlider = ({ teamMembers }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = teamMembers.length;
  const intervalRef = useRef(null);

  // FIX: Define goTo function that was missing
  const goTo = (newIndex) => {
    if (newIndex < 0) {
      setActiveIndex(total - 1);
    } else if (newIndex >= total) {
      setActiveIndex(0);
    } else {
      setActiveIndex(newIndex);
    }
  };

  const startAutoPlay = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % total);
    }, 3000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [total]); // Add total as dependency

  return (
    <div
      className="custom_slider_wrapper"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      <div className="coverflow-container our_team_sec" id="our_team_sec">
        <div className="our_team_head">
          <p className="behind_text" data-aos="fade-up" data-aos-duration="200" data-aos-delay="400">Meet the Team</p>
          <h2 className="main-heading" data-aos="fade-up" data-aos-duration="300" data-aos-delay="400">Our Leadership</h2>
        </div>

        <div className="slider-wrapper">
          <div className="coverflow-slider" id="coverflowSlider">
            {/* FIX: Use stable unique key based on member data instead of index */}
            {teamMembers.map((member, index) => {
              const positionClass = getPositionClass(index, activeIndex, total);
              // Create stable key from member name or use combination of name + designation
              const stableKey = `${member.name.replace(/\s+/g, '-')}-${index}`;

              return (
                <div
                  key={stableKey}
                  className={`slide-item ${positionClass}`}
                  data-index={index}
                  onClick={() => goTo(index)}
                >
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.designation}`}
                    className="slide-image"
                    width="300"
                    height="400"
                    loading="lazy"
                  />
                  <div className="team_info">
                    <div className="info-header">
                      <h5>{member.name}</h5>
                      {member.linkedin && (
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`View ${member.name}'s LinkedIn profile`}>
                          <img
                            src="/assets/img/Linkedin.webp"
                            alt="LinkedIn"
                            width="24"
                            height="24"
                            loading="lazy"
                          />
                        </a>
                      )}
                    </div>
                    <p>{member.designation}</p>
                  </div>
                </div>
              );
            })}
            <button className="nav-button prev" onClick={() => goTo(activeIndex - 1)} aria-label="Previous team member">
              <img
                src="/assets/img/team_aoorw_left.webp"
                alt="Previous"
                width="40"
                height="40"
                loading="lazy"
              />
            </button>
            <button className="nav-button next" onClick={() => goTo(activeIndex + 1)} aria-label="Next team member">
              <img
                src="/assets/img/team_aoorw_right.webp"
                alt="Next"
                width="40"
                height="40"
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomSlider;
