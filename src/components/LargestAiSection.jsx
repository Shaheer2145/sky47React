import React, { useRef } from 'react';

const LargestAiSection = ({ data }) => {
    const videoRef = useRef(null);
    const [hovering, setHovering] = React.useState(false);

    const handleMouseEnter = async () => {
        setHovering(true);
        if (videoRef.current) {
            try {
                videoRef.current.currentTime = 0;
                await videoRef.current.play();
            } catch (error) {
                console.error("Video play error:", error);
            }
        }
    };
    const handleMouseLeave = () => {
        setHovering(false);
        if (videoRef.current) {
            videoRef.current.pause();
        }
    };

    return (
        <div className="about_section_wrapper about_largest_ai_sec">
            <div className="about_section_row">
                <div className="about_img_wrapper">
                    <div
                        className="image_container about_container_img"
                        style={{ position: 'relative' }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        <video
                            ref={videoRef}
                            muted
                            playsInline
                            style={{ width: '100%', display: 'block' }}
                            poster="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/dc-img.png"
                        >
                            <source src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Ai_largest_video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>

                <div className="about_content_wrapper largest_ai_col">
                    {/* ---- same as before ---- */}
                    <div className="overlap-group-wrapper">
                        <div className="overlap-group">
                            <div className="group-wrapper">
                                <div className="group">
                                    <div className="ellipse"></div>
                                    <div className="div"></div>
                                    <div className="ellipse-2"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content_section">
                        <p className="behind_text">Behind the Build</p>

                        <h2
                            dangerouslySetInnerHTML={{ __html: data?.main_heading }}
                            className="main_heading"
                        ></h2>

                        <h3 className="sub_heading">{data?.sub_heading}</h3>

                        <p
                            dangerouslySetInnerHTML={{ __html: data?.paragraph }}
                            className="about_description"
                        ></p>

                        <a className="white_btn" href={data?.button_url}>
                            {data?.button_text}
                            {/* SVG Icon */}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LargestAiSection;
