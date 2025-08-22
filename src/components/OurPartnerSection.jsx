import React from 'react';
import useSWR from 'swr';
import ACFImage from './acfImageGet';

const OurPartnerSection = ({ data, partnerHead }) => {
  // Log data for debugging
  // console.log('Received data:', data);

  // Ensure data is an array and has items
  if (!Array.isArray(data) || data.length === 0) {
    console.warn('Data is empty or not an array:', data);
    return (
      <section className="partner_section">
        <div className="partner_container">
          <h2 className="logo_heading">{partnerHead?.our_partners_section_heading}</h2>
          <p>No partner data available</p>
        </div>
      </section>
    );
  }
  
  return (
    <section className="partner_section">
      <div className="partner_container">
        <h2 className="logo_heading">{partnerHead?.our_partners_section_heading}</h2>
        <div className="logo_slider_wrapper">
          <div className="logo_slider">
            {/* {console.log('Received data:', data)} */}
            {data.map((item, index) => (
              <ACFImage
                id={item.acf.partners_slider.featured_image}
                className={`logo_img ${item.title.rendered.replace(/\s+/g, '-')}`}
                alt={item.title.rendered}
                key={`slider1-${index}`}
              />
            ))}
          </div>
          <div className="logo_slider">
            {data.map((item, index) => (
              <ACFImage
                id={item.acf.partners_slider.featured_image}
                className={`logo_img ${item.title.rendered.replace(/\s+/g, '-')}`}
                alt={item.title.rendered}
                key={`slider2-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPartnerSection;