import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import useSWR from 'swr';
import { Helmet } from 'react-helmet-async';
import { secureFetcher, SECURITY_CONFIG } from '../config/security';
import DOMPurify from 'dompurify';

function Leadership() {
    const { data: LeadershipData, error, isLoading } = useSWR(
        `${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/189`,
        secureFetcher
    );

    const { data: LeadershipPost, error: LeadershipPostError, isLoading: LeadershipPostIsLoading } = useSWR(
        'https://sky47.com.pk/admin/wp-json/wp/v2/leadership?per_page=100&_embed',
        secureFetcher
    );

    if (isLoading || LeadershipPostIsLoading) return <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>;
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
            <ContentBelowHeroBanner data={LeadershipData?.acf?.content_below_hero_banner} />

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
                                <div className="person-info">
                                    <div className="linkedin-icon">
                                        <a href={linkedin} target="_blank" rel="noreferrer">
                                            <img
                                                src="https://sky47.com.pk/admin/wp-content/uploads/2025/07/linkedin.png"
                                                alt="linkedin-icon"
                                            />
                                        </a>
                                    </div>
                                    <h3 className="person-name">{name}</h3>
                                    <p
                                        className="person-title"
                                        dangerouslySetInnerHTML={{
                                            __html: DOMPurify.sanitize(designation || '')
                                        }}
                                    ></p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

export default Leadership;