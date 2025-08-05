import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import ServicesPagePostSection from '../components/ServicesPagePostSection';
import PopupSection from '../components/PopupSection';
import { Helmet } from 'react-helmet';
import useSWR from 'swr';
import { useState } from 'react';

function Services() {
    const [popup, setPopup] = useState(false);

    const OpenPopup = (x) => {
        setPopup(x);
    }
    const fetcher = (...args) => fetch(...args).then(res => res.json())
    const { data: ServicesData, error, isLoading } = useSWR('https://sky47.activ8.digital/cms/wp-json/wp/v2/pages/176', fetcher);

    const { data: servicessliderData, error: servicessliderError, isLoading: servicessliderLoading } = useSWR('https://sky47.activ8.digital/cms/wp-json/wp/v2/servicesslider?per_page=100&orderby=date&order=asc', fetcher);
    return (
        <>
            <Helmet>
                <title>Sky47 | Services</title>
            </Helmet>
            <MiniHeroSection data={ServicesData?.acf?.hero_banner} />
            <ContentBelowHeroBanner data={ServicesData?.acf?.content_below_hero_banner} />
            <ServicesPagePostSection sliderData={servicessliderData} popup={(x) => OpenPopup(x)} />
            {popup && <PopupSection popup={(x) => OpenPopup(x)} />}
        </>
    );
}
export default Services;
