import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import useSWR from 'swr';
import { Helmet } from 'react-helmet-async';
import { secureFetcher, SECURITY_CONFIG } from '../config/security';
import DOMPurify from 'dompurify';
import ScaleableSection from '../components/ScaleableSection';


function Leadership() {
    const { data: LeadershipData, error, isLoading } = useSWR(
        `${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/189`,
        secureFetcher
    );

    const { data: LeadershipPost, error: LeadershipPostError, isLoading: LeadershipPostIsLoading } = useSWR(
        'https://sky47.com.pk/admin/wp-json/wp/v2/leadership?per_page=100&_embed',
        secureFetcher
    );
    const { data: AboutPageData, error: AboutPageDataError, isLoading: AboutPageDataLoading } = useSWR('https://sky47.com.pk/admin/wp-json/wp/v2/pages/148', secureFetcher);

    if (isLoading || LeadershipPostIsLoading) return <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader' /></div>;
    if (error || LeadershipPostError) return <p>Error loading data.</p>;

    // Sort LeadershipPost based on leadership_order.member_order
    const sortedLeadershipPost = LeadershipPost?.sort((a, b) => {
        const orderA = parseInt(a.acf?.leadership_order?.member_order || '9999', 10);
        const orderB = parseInt(b.acf?.leadership_order?.member_order || '9999', 10);
        return orderA - orderB;
    });


    return (
        <>
            {LeadershipData && (
                <Helmet>
                    <title>{LeadershipData.yoast_head_json?.title}</title>
                    <meta property="og:title" content={LeadershipData.yoast_head_json?.og_title} />
                    <meta property="og:description" content={LeadershipData.yoast_head_json?.og_description} />
                </Helmet>
            )}

            <MiniHeroSection data={LeadershipData?.acf?.hero_banner} />
            <ContentBelowHeroBanner data={LeadershipData?.acf?.content_below_hero_banner} center={true} />

            <div className='ceo-box'>
                <div className='ceo-image'>
                    <img src="https://47.activ8.digital/wp-content/uploads/2025/11/ceoImage.png" alt='CEO-Image' />
                </div>
                <div className='ceo-details'>

                    <div className="ceo-header">
                        <h1 className='ceo-name'>Hassan Abbas</h1>

                        <a
                            href="https://www.linkedin.com/in/abbashassan/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                            target="_blank"
                            rel="noreferrer"
                            className='ceo-linkedin-ceo'
                        >
                            <img
                                src="https://47.activ8.digital/wp-content/uploads/2025/11/Vector.png"
                                alt="linkedin-icon"
                            />
                        </a>
                    </div>

                    <h3 className='ceo-title'>Chief Executive Officer</h3>

                    <p className='ceo-para'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, nostrum reprehenderit incidunt blanditiis,
                         facilis eaque sunt ad similique accusantium quia inventore consequatur sapiente! Molestiae
                         provident non expedita, obcaecati quam fugit, illo nulla magni vel pariatur maiores ab voluptatibus! Iste, ex?
                    </p>

                </div>

            </div>


            {/* Leadership Team Members Section */}
            <div className="people-section">
                <div className="people-grid">
                    {sortedLeadershipPost?.map((member) => {
                        const name = member.title.rendered;
                        const designation = member.acf?.leadership_order?.member_designation || 'No designation';
                        const linkedin = member.acf?.leadership_order?.['member_linked_in_profile_url'] || '#';
                        const imageUrl = member._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://sky47.com.pk/admin/wp-content/uploads/2025/07/placeholder.png';

                        return (
                            <div
                                key={member.id}
                                className="person-card"
                                style={{ backgroundImage: `url(${imageUrl})` }}
                            >
                                <div className="person-info" >
                                    <div className="linkedin-icon">
                                        <a href={linkedin} target="_blank" rel="noreferrer">
                                            <img
                                                src="https://47.activ8.digital/wp-content/uploads/2025/11/Vector.png"
                                                alt="linkedin-icon"

                                            />
                                        </a>
                                    </div>
                                    <div>
                                        <h3 className="person-name">{name}</h3>
                                        <p
                                            className="person-title"
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(designation || '')
                                            }}
                                        ></p>
                                        <p className="person-details">Lorem ipsum dolor sit amet <br />consectetur adipisicing elit. Temporibus, minus!</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <ScaleableSection data={AboutPageData?.acf?.ai_ready_section} />

        </>
    );
}

export default Leadership;