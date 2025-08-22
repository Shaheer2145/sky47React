import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import ServicesPagePostSection from '../components/ServicesPagePostSection';
import PopupSection from '../components/PopupSection';
import { Helmet } from 'react-helmet';
import useSWR from 'swr';
import { useState } from 'react';
import { secureFetcher, SECURITY_CONFIG } from '../config/security';

function Services() {
    const [popup, setPopup] = useState(false);

    const OpenPopup = (x) => {
        setPopup(x);
    }
    
    const { data: ServicesData, error, isLoading } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/176`, secureFetcher);
    const { data: servicessliderData, error: servicessliderError, isLoading: servicessliderLoading } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_SERVICES_ENDPOINT}?per_page=100&orderby=date&order=asc`, secureFetcher);

    return (
        <>
            <Helmet>
                <title>Sky47 | Services</title>
            </Helmet>
            <MiniHeroSection data={ServicesData?.acf?.hero_banner} />
            <ContentBelowHeroBanner data={ServicesData?.acf?.content_below_hero_banner} />
            <ServicesPagePostSection sliderData={servicessliderData} popup={(x) => OpenPopup(x)} data={ServicesData?.acf?.services_page_content} />
            {popup && <PopupSection popup={(x) => OpenPopup(x)} />}
        </>
    );
}
export default Services;
