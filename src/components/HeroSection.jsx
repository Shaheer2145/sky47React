import React, { useEffect, useRef, useState } from "react";
import DOMPurify from "dompurify";

const HeroSection = ({ data, popup }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Lazy-load video when hero enters viewport
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing once visible
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  // Autoplay video when visible
  useEffect(() => {
    const video = videoRef.current;
    if (video && isVisible) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay might be blocked
        });
      }
    }
  }, [isVisible]);

  if (!data) return null;

  return (
    <div className="hero_sec" ref={containerRef}>
      {isVisible && data.background_video && (
        <video
          ref={videoRef}
          className="hero_bg_video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={data.poster_image}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        >
          <source
            src={data.background_video}
            type={
              data.background_video.endsWith(".webm")
                ? "video/webm"
                : "video/mp4"
            }
          />
          Your browser does not support the video tag.
        </video>
      )}

      <div className="hero_content">
        {data.main_heading && (
          <h1
            className="hero_sec_heading"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data.main_heading),
            }}
          />
        )}
        {data.paragraph && (
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data.paragraph),
            }}
          />
        )}
        {data.right_button_text && (
          <div className="hero_buttons">
            <a
              className="white_btn"
              onClick={() => popup(true)}
              type="button"
            >
              {data.right_button_text}
              {/* SVG icon here */}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;
