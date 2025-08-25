
import ACFImage from './acfImageGet';

const OurPartnerSection = ({ data, partnerHead }) => {

  // Ensure data is an array and has items
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <section className="partner_section">
        <div className="partner_container">
          <h2 className="logo_heading">{partnerHead?.our_partners_section_heading}</h2>
          <div className="logo_slider_wrapper">
            <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>
          </div>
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
            {data.length === 0 ? 
              <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>
            : data.map((item, index) => (
              <ACFImage
                id={item.acf.partners_slider.featured_image}
                className={`logo_img ${item.title.rendered.replace(/\s+/g, '-')}`}
                alt={item.title.rendered}
                key={`slider1-${index}`}
              />
            ))}
          </div>
          <div className="logo_slider">
            {data.length === 0 ? 
              <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>
            : data.map((item, index) => (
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