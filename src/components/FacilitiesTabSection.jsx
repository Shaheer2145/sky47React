/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// ImageVideoGallery component (Named Export)
export const ImageVideoGallery = ({ gallerydata = {} }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const {
    top_video_url = "",
    bottom_video_url = "",
    top_images = [],
    bottom_images = [],
  } = gallerydata || {};

  // Fixed UI structure
  const arrangedItems = [
    top_video_url
      ? { type: "video", src: top_video_url, className: "large-left" }
      : null,
    top_images[0]
      ? { type: "img", src: top_images[0].add_image_url, className: "small-top-right" }
      : null,
    top_images[1]
      ? { type: "img", src: top_images[1].add_image_url, className: "small-top-right" }
      : null,
    bottom_images[0]
      ? { type: "img", src: bottom_images[0].add_image_url, className: "small-bottom-left" }
      : null,
    bottom_images[1]
      ? { type: "img", src: bottom_images[1].add_image_url, className: "small-bottom-left" }
      : null,
    bottom_video_url
      ? { type: "video", src: bottom_video_url, className: "large-right" }
      : null,
  ].filter(Boolean); // null remove

  return (
    <>
      <div className='main-box'>
        <div className="image-video-gallery-wrapper">
          <div className="gallery_head">
            <h3 className="creativity-heading" style={{textAlign:'center'}}>Sky47 in Motion</h3>
            <p className="creativity-text" style={{textAlign:'center'}}>Capital Smart City Islamabad</p>
          </div>

          {/* {arrangedItems.length > 0 ? (
        <div className="image-grid">
          
          {arrangedItems.map((item, iidx) => {
            const stableKey = `gallery-${item.type}-${item.className}-${iidx}`;

            return (
              <div key={stableKey} className={`grid-item ${item.className}`}>
                {{
                  item.type === "video" ? (
                    <video
                      className="hover-video"
                      muted
                      playsInline
                      autoPlay
                      loop
                      preload="auto"
                      width="640"
                      height="360"
                    >
                      <source src={item.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <div
                      style={{ cursor: "pointer", width: "100%", height: "100%" }}
                      onClick={() => setSelectedImage(item.src)}
                    >
                      <img
                        src={item.src}
                        alt="Sky47 Facility Image"
                        width="400"
                        height="300"
                        loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                  )
                }}
                <img
                  src={item.src}
                  alt="Sky47 Facility Image"
                  width="400"
                  height="300"
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className='loader'>
          <img
            src="assets/img/LoaderSky47.gif"
            alt='Loading gallery'
            width="100"
            height="100"
            loading="lazy"
          />
        </div>
      )} */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            loop={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
          >
            {arrangedItems.map((item, iidx) => (
              <SwiperSlide key={`slide-${iidx}`}>
                <img
                  src={item.src}
                  alt="Sky47 Facility Image"
                  style={{ width: '100%', height: '660px', objectFit: 'cover', borderRadius: '24px' }}
                />

              </SwiperSlide>
            ))}

          </Swiper>
          <p className='gallery-caption'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. ExcepteuLorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmua. Ut enim ad minim vt in voluptate
            velit esariatur. Excepteur sint oidatat non proident, sunt
            in culpa qui officia deserunt mollit anim id est laborum.
          </p>


          {/* Fullscreen Modal ab ImageVideoGallery component ke andar hai */}
          {
            selectedImage && (
              <div className="fullscreen-modal" onClick={() => setSelectedImage(null)}>
                <span className="close-btn" onClick={() => setSelectedImage(null)}>×</span>
                <img src={selectedImage} alt="Full View" className="fullscreen-image" />
              </div>
            )
          }
          <style>{`
      .image-video-gallery-wrapper {
        max-width: 1300px;
        margin: 0 auto; 
        padding: 0;     
      }
      .fullscreen-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
      }
      .fullscreen-image {
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
      }
      .close-btn {
        position: absolute;
        top: 20px;
        right: 30px;
        font-size: 40px;
        color: #fff;
        cursor: pointer;
      }
    `}</style>
        </div >
      </div>
    </>
  );
};

// OurFacilitiesTabSection component (Default Export)
const OurFacilitiesTabSection = ({ data, gallerydata }) => {

  if (!data || !Array.isArray(data)) {
    return <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>;
  }

  const sortedData = [...data].sort((a, b) => {
    const orderA = a.grid_order_number ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.grid_order_number ?? Number.MAX_SAFE_INTEGER;
    return orderA - orderB;
  });

  return (
    <div className="facilities">
      {/* Gallery Section with gallerydata prop */}
      {/* <ImageVideoGallery gallerydata={gallerydata} /> */}


      <div className="cards-section">
        <div className="cards-container">
          {/* FIX: Use stable unique keys based on grid_heading */}
          {sortedData.map((item, idx) => {
            const stableKey = `facility-${item.grid_heading?.replace(/\s+/g, '-') || idx}`;

            return (
              <div className="card" key={stableKey}>
                <div className="frame-group-wrapper">
                  <div className="frame-group">
                    <div className="frame-ellipse"></div>
                    <div className="frame-div"></div>
                    <div className="frame-ellipse-2"></div>
                  </div>
                </div>

                {/* FIX: Add width and height attributes to images */}
                {item.grid_icon_url && (
                  <img
                    // src={item.grid_icon_url}
                    src='assets/img/facilityImage1.webp'
                    alt={`${item.grid_heading} icon`}
                    className="card-icon"
                    width="100"
                    height="100"
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      borderRadius: "10px 10px 0px 0px",
                      objectFit: 'cover',
                    }}
                  />
                )}
                <div className='card-box'>
                  <h3 className="card-heading">{item.grid_heading}</h3>
                  <p className="card-text">{item.grid_paragraph}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>



      {/* Styles */}
      <style>{`
        .fullscreen-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }
        .fullscreen-image {
          max-width: 90%;
          max-height: 90%;
          border-radius: 10px;
        }
        .close-btn {
          position: absolute;
          top: 20px;
          right: 30px;
          font-size: 40px;
          color: white;
          cursor: pointer;
        }
        .image-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 10px;
          padding: 10px;
        }
        .grid-item {
          width: 100%;
          height: auto;
          overflow: hidden;
        }
        .grid-item img {
          width: 100%;
          height: auto;
          object-fit: cover;
          display: block;
        }
      `}</style>
    </div>
  );
};

export default OurFacilitiesTabSection;