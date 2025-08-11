import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import useSWR from 'swr';
import { Helmet } from 'react-helmet';

function Leadership() {
    const fetcher = (...args) => fetch(...args).then(res => res.json())
    const { data: LeadershipData, error, isLoading } = useSWR('https://sky47.activ8.digital/cms/wp-json/wp/v2/pages/189', fetcher);

    return (
        <>
            <Helmet>
                <title>Sky47 | Leadership</title>
            </Helmet>
            <MiniHeroSection data={LeadershipData?.acf?.hero_banner} />
            <ContentBelowHeroBanner data={LeadershipData?.acf?.content_below_hero_banner} />

            {/* Leadership page Team members section start */}
            <div className="people-section">
                <div className="people-grid">
                    {/* <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Faheem-Haider.jpg')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/haiderfaheem/?originalSubdomain=uk" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Mr. Faheem Haider</h3>
                            <p className="person-title">Chairman</p>
                        </div>
                    </div> */}
                    
                    <div className="person-card" style={{ backgroundImage: "url('https://sky47b.activ8.digital/wp-content/uploads/2025/07/hassan-abbas.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/abbashassan/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Hassan Abbass</h3>
                            <p className="person-title">Chief Executive Officer</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47b.activ8.digital/wp-content/uploads/2025/07/muhammad-ali.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/muhammad-ali-135/" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Muhammad Ali</h3>
                            <p className="person-title">Chief Technology Information Officer</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47b.activ8.digital/wp-content/uploads/2025/07/brig-syed-imran-akhtar.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/syedimranakhtar/?originalSubdomain=pk" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Brig Dr Syed Imran Akhtar (retd)</h3>
                            <p className="person-title">Company Secretary</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Bilal.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/bilal-rafi-0a2484142/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_apphttps://www.linkedin.com/in/bilal-rafi-0a2484142?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_apphttps://www.linkedin.com/in/bilal-rafi-0a2484142?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Bilal Rafi </h3>
                            <p className="person-title">Chief Financial Officer</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Toseef.jpg')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/tauseefaslam/" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Tauseef Aslam </h3>
                            <p className="person-title">Chief Information Security Officer</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47b.activ8.digital/wp-content/uploads/2025/07/ashar-irshad.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/ashar-irshad-ab13535/" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Ashar Irshad</h3>
                            <p className="person-title">Director Marketing</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Omer-Sarwar.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/omer-sarwar-6670ba11?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Omer Sarwar</h3>
                            <p className="person-title">Director Sales</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Qasim.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/qasim-nawaz-b852726" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Qasim Nawaz</h3>
                            <p className="person-title">Head of HR</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/Brig-Rashid-Mehmood-Malik-Retd.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="#" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Brig Rashid Mehmood Malik (Retd)</h3>
                            <p className="person-title">Head Admin & Security</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47b.activ8.digital/wp-content/uploads/2025/07/ali-raza.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/ali-raza-7876851a/" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Ali Raza</h3>
                            <p className="person-title">Senior Manager Marketing</p>
                        </div>
                    </div>

                    <div className="person-card" style={{ backgroundImage: "url('https://sky47.activ8.digital/cms/wp-content/uploads/2025/08/06.png')" }}>
                        <div className="person-info">
                            <div className="linkedin-icon">
                                <a href="https://www.linkedin.com/in/omar-ahmad-3b0a8216/" target="_blank">
                                    <img src="https://sky47.activ8.digital/cms/wp-content/uploads/2025/07/linkedin.png" alt="linkedin-icon" />
                                </a>
                            </div>
                            <h3 className="person-name">Omar Ahmed</h3>
                            <p className="person-title">Manager Procurement - Supply Chain</p>
                        </div>
                    </div>



                </div>
            </div>
        </>
    );
}
export default Leadership;