import React, { useState } from 'react';
import ACFImage from './acfImageGet';

// Static Gallery Component (unchanged from previous)
const ImageVideoGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Static images array
  const images = [
    { type: "video", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/facility_v1.mp4" },
    { type: "img", src: "https://sky47.com.pk/admin/wp-content/uploads/2025/08/1-scaled.jpg" },
    { type: "img", src: "https://sky47.com.pk/admin/wp-content/uploads/2025/08/2-scaled.jpg" },
    { type: "img", src: "https://sky47.com.pk/admin/wp-content/uploads/2025/08/3-scaled.jpg" },
    { type: "img", src: "https://sky47.com.pk/admin/wp-content/uploads/2025/08/4-scaled.jpg" },
    { type: "video", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/facility_v2.mp4" }
  ];

  return (
    <div>
      <div className="gallery_head">
        <h3 className="creativity-heading">Sky47 in Motion</h3>
        <p className="creativity-text">Capital Smart City Islamabad</p>
      </div>
      <div className="image-grid">
        {images.map((img, iidx) => {
          const videoKey = `gallery-${iidx}`;
          if (img.type === "video") {
            return (
              <div
                key={iidx}
                className={`grid-item ${
                  iidx === 0
                    ? "large-left"
                    : iidx === images.length - 1
                    ? "large-right"
                    : iidx < 3
                    ? "small-top-right"
                    : "small-bottom-left"
                }`}
              >
                <video
                  className="hover-video"
                  muted
                  playsInline
                  autoPlay
                  loop
                  preload="auto"
                >
                  <source src={img.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            );
          }
          return (
            <div
              key={iidx}
              className={`grid-item ${
                iidx === 0
                  ? "large-left"
                  : iidx === images.length - 1
                  ? "large-right"
                  : iidx < 3
                  ? "small-top-right"
                  : "small-bottom-left"
              }`}
            >
              <img
                src={img.src}
                alt="Facility Image"
                onClick={() => setSelectedImage(img.src)}
                style={{ cursor: "pointer" }}
              />
            </div>
          );
        })}
      </div>
      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <div className="fullscreen-modal" onClick={() => setSelectedImage(null)}>
          <span className="close-btn" onClick={() => setSelectedImage(null)}>
            ×
          </span>
          <img src={selectedImage} alt="Full View" className="fullscreen-image" />
        </div>
      )}
    </div>
  );
};

const OurFacilitiesTabSection = ({ data }) => {
  console.log("facilitiesTabs:", data);

  // Agar data undefined ya empty hai, to fallback UI render karo
  if (!data || !Array.isArray(data)) {
    return <div>No data available</div>;
  }

  // Sort data by grid_order_number (ascending)
  const sortedData = [...data].sort((a, b) => {
    // Handle cases where grid_order_number might be undefined
    const orderA = a.grid_order_number ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.grid_order_number ?? Number.MAX_SAFE_INTEGER;
    return orderA - orderB;
  });

  console.log("sortedData:", sortedData); // Debugging sorted data

  return (
    <div className="facilities">
      <div className="cards-section">
        <div className="cards-container">
          {sortedData.map((item, idx) => (
            <div className="card" key={item.grid_heading || idx}>
              <div className="frame-group-wrapper">
                <div className="frame-group">
                  <div className="frame-ellipse"></div>
                  <div className="frame-div"></div>
                  <div className="frame-ellipse-2"></div>
                </div>
              </div>
              <ACFImage
                id={item.grid_icon}
                className="card-icon"
                alt="card-icon"
              />
              <div>
                <h3 className="card-heading">{item.grid_heading}</h3>
                <p className="card-text">{item.grid_paragraph}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Section (Static) */}
      <ImageVideoGallery />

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
      `}</style>
    </div>
  );
};

export default OurFacilitiesTabSection;