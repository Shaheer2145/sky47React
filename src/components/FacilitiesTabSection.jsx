import React, { useState } from 'react';
import ACFImage from './acfImageGet';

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
      ? { type: "img", src: top_images[0].upload_image, className: "small-top-right" }
      : null,
    top_images[1]
      ? { type: "img", src: top_images[1].upload_image, className: "small-top-right" }
      : null,
    bottom_images[0]
      ? { type: "img", src: bottom_images[0].upload_image, className: "small-bottom-left" }
      : null,
    bottom_images[1]
      ? { type: "img", src: bottom_images[1].upload_image, className: "small-bottom-left" }
      : null,
    bottom_video_url
      ? { type: "video", src: bottom_video_url, className: "large-right" }
      : null,
  ].filter(Boolean); // null remove

  return (
    <div>
      <div className="gallery_head">
        <h3 className="creativity-heading">Sky47 in Motion</h3>
        <p className="creativity-text">Capital Smart City Islamabad</p>
      </div>

      {arrangedItems.length > 0 ? (
        <div className="image-grid">
          {arrangedItems.map((item, iidx) => (
            <div key={`gallery-${iidx}`} className={`grid-item ${item.className}`}>
              {item.type === "video" ? (
                <video
                  className="hover-video"
                  muted
                  playsInline
                  autoPlay
                  loop
                  preload="auto"
                >
                  <source src={item.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                // Image ke liye div wrapper aur onClick handler
                <div
                  style={{ cursor: "pointer", width: "100%", height: "100%" }}
                  onClick={() => setSelectedImage(item.src)}
                >
                  <ACFImage
                    id={item.src}
                    alt="Facility Image"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>
      )}

      {/* Fullscreen Modal ab ImageVideoGallery component ke andar hai */}
      {selectedImage && (
        <div
          className="fullscreen-modal"
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <span
            className="close-btn"
            onClick={() => setSelectedImage(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "30px",
              color: "#fff",
              fontSize: "40px",
              cursor: "pointer",
            }}
          >
            ×
          </span>
          <ACFImage
            id={selectedImage}
            alt="Full View"
            className="fullscreen-image"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              display: "block",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
};

// OurFacilitiesTabSection component (Default Export)
const OurFacilitiesTabSection = ({ data, gallerydata }) => {

  console.log("Facilities Data:", data);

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
      <div className="cards-section">
        <div className="cards-container">
          {sortedData.map((item, idx) => (
            <div className="card" key={item.grid_heading || idx}>
              {console.log("Rendering card:", item)}
              <div className="frame-group-wrapper">
                <div className="frame-group">
                  <div className="frame-ellipse"></div>
                  <div className="frame-div"></div>
                  <div className="frame-ellipse-2"></div>
                </div>
              </div>
              
              {item.grid_icon && (
                <ACFImage
                  id={item.grid_icon} 
                  alt="grid icon"
                  className="card-icon"
                  style={{
                    maxWidth: "90%",
                    maxHeight: "90%",
                    display: "block",
                    borderRadius: "10px",
                  }}
                />
              )}
              <div>
                <h3 className="card-heading">{item.grid_heading}</h3>
                <p className="card-text">{item.grid_paragraph}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Section with gallerydata prop */}
      <ImageVideoGallery gallerydata={gallerydata} />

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