import React, { useEffect, useState } from 'react';
import useSWR from 'swr';

const OurFacilitiesTabSection = () => {

    // ==== Facilities page section tabs section ====
    const [activeTab, setActiveTab] = React.useState(0);
    const [playingVideos, setPlayingVideos] = React.useState({});
    const [showVideo, setShowVideo] = React.useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const handleTabClick = (tabIndex) => {
        if (tabIndex === 0) {
            setActiveTab(tabIndex);
        }
    };
    const handlePlayButtonClick = (videoIndex) => {
        setPlayingVideos(prev => ({
            ...prev,
            [videoIndex]: !prev[videoIndex]
        }));
        setShowVideo(videoIndex)
    };
    const tabData = [
        {
            label: "Islamabad",
            cards: [
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Icons-All.png",
                    alt: "3+ Data Centers",
                    heading: "3+ Data Centers",
                    text: "Strategically located for regional redundancy and national coverage."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Icons-All-1.png",
                    alt: "50MW+ Scalable Power Capacity",
                    heading: "50MW+ Scalable Power Capacity",
                    text: "Designed to support high-density compute, cloud, and AI workloads."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Icons-All-2.png",
                    alt: "3000+ Rack Capacity",
                    heading: "3000+ Rack Capacity",
                    text: "Modular colocation space built for enterprises, hyperscalers, and AI innovators."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Tier-3-Uptime-Institute-Certified.png",
                    alt: "Tier III / IV Uptime Institute Certified",
                    heading: "Tier III / IV Uptime Institute Certified",
                    text: "Ensuring 99.982% uptime with N+1 architecture and concurrent maintainability."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Carrier-Neutral-with-Multi-ISP.png",
                    alt: "Carrier-Neutral",
                    heading: "Carrier-Neutral",
                    text: "Diverse paths for low-latency, redundant interconnectivity."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Smart-Cooling-and-Power-Management.png",
                    alt: "Smart Cooling & Power Management",
                    heading: "Smart Cooling & Power",
                    text: "Precision liquid cooling, hot/cold aisle containment, and sustainability-focused design."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/High-Density-Ready.png",
                    alt: "High-Density Ready",
                    heading: "High-Density Ready",
                    text: "Supports up to 50kW racks with liquid cooling capabilities for AI/ML environments."
                },
                {
                    img: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Fully-Compliant-Secure.png",
                    alt: "Fully Compliant & Secure",
                    heading: "Fully Compliant & Secure",
                    text: "Biometric access, 24/7 CCTV, mantraps, and ISO 27001 compliance."
                }
            ],
            images: [
                { type: "video", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/facility_v1.mp4" },
                { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/1-scaled.jpg" },
                { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/2-scaled.jpg" },
                { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/3-scaled.jpg" },
                { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/4-scaled.jpg" },
                { type: "video", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/facility_v2.mp4" }
            ]
        },
        // {
        //     label: "Lahore",
        //     cards: [
        //         {
        //             img: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Icons-All-9.png",
        //             alt: "Mission-Built Infrastructure",
        //             heading: "Lahore Lorem Ipsum 1",
        //             text: "Developing Tier III / IV-certified, purpose-built data centers across Pakistan  designed from the ground up for performance, security, and scale."
        //         },
        //         {
        //             img: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Icons-All-1-1.png",
        //             alt: "AI Powered by Design",
        //             heading: "Lahore Lorem Ipsum 2",
        //             text: "Every Sky47 facility is GPU-optimized enabling high-performance AI/ML workloads, deep learning, and GPU-as-a-Service (GPUaaS)."
        //         },
        //         {
        //             img: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Icons-All-2-1.png",
        //             alt: "Quantum & Cloud-Native Ready",
        //             heading: "Lahore Lorem Ipsum 3",
        //             text: "Architected for the future with modular, software-defined environments optimized for quantum, Kubernetes, and edge workloads."
        //         }
        //     ],
        //     images: [
        //         { type: "video", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/envato_video_gen_Jun_16_2025_13_09_45.mp4" },
        //         { type: "img", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Rectangle-4221.png" },
        //         { type: "img", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Rectangle-4223.png" },
        //         { type: "img", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Rectangle-4221.png" },
        //         { type: "img", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Rectangle-4223.png" },
        //         { type: "video", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/envato_video_gen_Jun_16_2025_13_09_45.mp4" }
        //     ]
        // },
        // {
        //     label: "Karachi",
        //     cards: [
        //         {
        //             img: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Icons-All-9.png",
        //             alt: "Mission-Built Infrastructure",
        //             heading: "Karachi Lorem Ipsum 1",
        //             text: "Developing Tier III / IV-certified, purpose-built data centers across Pakistan  designed from the ground up for performance, security, and scale."
        //         },
        //         {
        //             img: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Icons-All-1-1.png",
        //             alt: "AI Powered by Design",
        //             heading: "Karachi Lorem Ipsum 2",
        //             text: "Every Sky47 facility is GPU-optimized enabling high-performance AI/ML workloads, deep learning, and GPU-as-a-Service (GPUaaS)."
        //         },
        //         {
        //             img: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/Icons-All-2-1.png",
        //             alt: "Quantum & Cloud-Native Ready",
        //             heading: "Karachi Lorem Ipsum 3",
        //             text: "Architected for the future with modular, software-defined environments optimized for quantum, Kubernetes, and edge workloads."
        //         }
        //     ],
        //     images: [
        //         { type: "video", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/envato_video_gen_Jun_16_2025_13_09_45.mp4" },
        //         { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/1-scaled.jpg" },
        //         { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/2-scaled.jpg" },
        //         { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/3-scaled.jpg" },
        //         { type: "img", src: "https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/4-scaled.jpg" },
        //         { type: "video", src: "https://sky47b.activ8.digital/wp-content/uploads/2025/07/envato_video_gen_Jun_16_2025_13_09_45.mp4" }
        //     ]
        // }
    ];

    return (
        <div className="facilities">
            {/* <div className="tab-container"
                style={{ '--slide-position': `${activeTab * 285}px` }}>
                {tabData.map((tab, idx) => (
                    <button
                        key={tab.label}
                        className={`tab-btn${activeTab === idx ? " active" : ""}`}
                        onClick={() => handleTabClick(idx)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div> */}
            {tabData.map((tab, idx) => (
                <div
                    key={tab.label}
                    className={`tab-content${activeTab === idx ? " active" : ""}`}
                    style={{ display: activeTab === idx ? "block" : "none" }}
                >
                    <div className="cards-section">
                        <div className="cards-container">
                            {tab.cards.map((card, cidx) => (
                                <div className="card" key={card.heading}>
                                    <div className="frame-group-wrapper">
                                        <div className="frame-group">
                                            <div className="frame-ellipse"></div>
                                            <div className="frame-div"></div>
                                            <div className="frame-ellipse-2"></div>
                                        </div>
                                    </div>
                                    <img src={card.img} alt={card.alt} className="card-icon" />
                                    <div>
                                        <h3 className="card-heading">{card.heading}</h3>
                                        <p className="card-text">{card.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="gallery_head">
                        <h3 className="creativity-heading">Sky47 in Motion</h3>
                        <p className="creativity-text">Capital Smart City Islamabad</p>
                    </div>
                    <div className="image-grid">
                        {tab.images.map((img, iidx) => {
                            const videoKey = `${idx}-${iidx}`;
                            if (img.type === "video") {
                                return (
                                    <div
                                        key={iidx}
                                        className={`grid-item ${iidx === 0 ? "large-left" : iidx === 5 ? "large-right" : iidx < 3 ? "small-top-right" : "small-bottom-left"}`}
                                    >
                                        <video
                                            className="hover-video"
                                            muted
                                            playsInline
                                            autoPlay
                                            loop
                                            preload="auto"
                                            // controls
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
                                    className={`grid-item ${iidx === 0 ? "large-left" : iidx === 5 ? "large-right" : iidx < 3 ? "small-top-right" : "small-bottom-left"}`}
                                >
                                    <img src={img.src} alt="Facility Image" onClick={() => setSelectedImage(img.src)} style={{ cursor: "pointer" }} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
            {/* Fullscreen Image Modal */}
            {selectedImage && (
                <div className="fullscreen-modal" onClick={() => setSelectedImage(null)}>
                    <span className="close-btn" onClick={() => setSelectedImage(null)}>×</span>
                    <img src={selectedImage} alt="Full View" className="fullscreen-image" />
                </div>
            )}

            {/* Styles */}
            <style>{`
                .fullscreen-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.9);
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