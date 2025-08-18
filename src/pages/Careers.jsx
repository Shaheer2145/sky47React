import React, { useState } from 'react';
import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import useSWR from 'swr';
import { Helmet } from 'react-helmet';
import { secureFetcher, SECURITY_CONFIG } from '../config/security';

function Careers() {
    const { data: CareersData, error, isLoading } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/183`, secureFetcher);

    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');
    const [searchTriggered, setSearchTriggered] = useState(false);

    const jobList = [
        {
            title: 'Senior Executive Procurement𝘁',
            type: 'Full time',
            salary: '03 - 05 Years',
            location: 'Karachi, Pakistan',
            redirect: false,
            apply_url: 'https://www.linkedin.com/posts/sky47limited_hiring-alert-%F0%9D%97%A6%F0%9D%97%B2%F0%9D%97%BB%F0%9D%97%B6%F0%9D%97%BC%F0%9D%97%BF-%F0%9D%97%98%F0%9D%98%85%F0%9D%97%B2%F0%9D%97%B0%F0%9D%98%82%F0%9D%98%81-activity-7360939403227127809-zvw_/?utm_source=share&utm_medium=member_ios&rcm=ACoAAAQD1hcB5fstHW3ZG72xUxsk2Hy0PLudb88',
        },
        {
            title: 'Senior Manager Products',
            type: 'Full time',
            salary: '08+ Years',
            location: 'Karachi, Pakistan',
            redirect: false,
            apply_url: 'https://www.linkedin.com/posts/sky47limited_hiring-alert-senior-manager-products-activity-7360528200382169088-IW09/?utm_source=share&utm_medium=member_ios&rcm=ACoAAAQD1hcB5fstHW3ZG72xUxsk2Hy0PLudb88',
        },
        {
            title: 'Sales Coordinator',
            type: 'Full time',
            salary: '01 - 03 Years',
            location: 'Islamabad, Pakistan',
            redirect: false,
            apply_url: 'mailto:Careers@sky47.com.pk',
        },
        {
            title: 'Manager Cloud Products',
            type: 'Full time',
            salary: '04 - 06 Years',
            location: 'Karachi, Pakistan',
            redirect: false,
            apply_url: 'mailto:Careers@sky47.com.pk',
        },
        {
            title: 'Senior Executive Procurement',
            type: 'Full time',
            salary: '03 - 05+ Years',
            location: 'Karachi, Pakistan',
            redirect: false,
            apply_url: 'mailto:Careers@sky47.com.pk',
        }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchTriggered(true);
    };

    const handleClear = () => {
        setKeyword('');
        setLocation('');
        setSearchTriggered(false);
    };

    const filteredJobs = jobList.filter(job => {
        const keywordMatch = keyword === '' || job.title.toLowerCase().includes(keyword.toLowerCase());
        const locationMatch = location === '' || job.location.toLowerCase().includes(location.toLowerCase());
        return keywordMatch && locationMatch;
    });

    return (
        <>
            <Helmet>
                <title>Sky47 | Careers</title>
            </Helmet>
            <MiniHeroSection data={CareersData?.acf?.hero_banner} />
            <ContentBelowHeroBanner data={CareersData?.acf?.content_below_hero_banner} />

            {/* Our Open Roles Section  */}
            <div className="our-open-roles">
                <div className="header-column">
                    <h2 className="section-title">Our Open Roles</h2>
                </div>

                <div className="roles-container">
                    <form className="filter_job_main" onSubmit={handleSearch}>
                        <div className="filter_left">
                            <input
                                type="text"
                                name="position"
                                className=""
                                placeholder="Job Title"
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                            <select
                                name="position_location"
                                value={location}
                                className=""
                                onChange={(e) => setLocation(e.target.value)}
                            >
                                <option value="">Choose Location</option>
                                <option value="islamabad">Islamabad</option>
                                <option value="lahore">Lahore</option>
                                <option value="karachi">Karachi</option>
                            </select>
                        </div>
                        <div className="filter_right">
                            <button type="submit" className="search_btn filter_btn">Search <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 20 20" fill="none"><rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="black"></rect><path d="M13.5211 12.7727L13.298 7.10815C13.2915 7.00261 13.2643 6.89775 13.2179 6.79958C13.129 6.60182 12.9682 6.44104 12.7705 6.35212C12.6723 6.30574 12.5675 6.27855 12.4619 6.27209L6.79738 6.04892C6.69175 6.04476 6.58797 6.06145 6.49198 6.09803C6.39598 6.1346 6.30964 6.19036 6.23789 6.26211C6.09299 6.40701 6.0163 6.60827 6.02471 6.8216C6.03311 7.03493 6.12592 7.24286 6.28271 7.39965C6.4395 7.55644 6.64743 7.64925 6.86076 7.65765L10.5935 7.79906L5.91933 12.4732C5.77502 12.6175 5.69864 12.8179 5.70701 13.0304C5.71539 13.2429 5.80781 13.4499 5.96396 13.6061C6.12012 13.7623 6.3272 13.8547 6.53966 13.863C6.75212 13.8714 6.95256 13.795 7.09687 13.6507L11.771 8.9766L11.9124 12.7093C11.9161 12.815 11.9408 12.9206 11.9849 13.02C12.029 13.1194 12.0918 13.2106 12.1695 13.2883C12.2472 13.366 12.3384 13.4287 12.4378 13.4729C12.5371 13.517 12.6427 13.5416 12.7485 13.5454C12.8542 13.55 12.9582 13.5336 13.0544 13.4972C13.1506 13.4607 13.2371 13.405 13.309 13.3332C13.3808 13.2613 13.4365 13.1748 13.4729 13.0786C13.5094 12.9824 13.5257 12.8785 13.5211 12.7727Z" fill="black"></path></svg>
                            </button>
                            <button type="button" className="reset_btn filter_btn" onClick={handleClear}>Reset
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 20 20" fill="none"><rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="black"></rect><path d="M13.5211 12.7727L13.298 7.10815C13.2915 7.00261 13.2643 6.89775 13.2179 6.79958C13.129 6.60182 12.9682 6.44104 12.7705 6.35212C12.6723 6.30574 12.5675 6.27855 12.4619 6.27209L6.79738 6.04892C6.69175 6.04476 6.58797 6.06145 6.49198 6.09803C6.39598 6.1346 6.30964 6.19036 6.23789 6.26211C6.09299 6.40701 6.0163 6.60827 6.02471 6.8216C6.03311 7.03493 6.12592 7.24286 6.28271 7.39965C6.4395 7.55644 6.64743 7.64925 6.86076 7.65765L10.5935 7.79906L5.91933 12.4732C5.77502 12.6175 5.69864 12.8179 5.70701 13.0304C5.71539 13.2429 5.80781 13.4499 5.96396 13.6061C6.12012 13.7623 6.3272 13.8547 6.53966 13.863C6.75212 13.8714 6.95256 13.795 7.09687 13.6507L11.771 8.9766L11.9124 12.7093C11.9161 12.815 11.9408 12.9206 11.9849 13.02C12.029 13.1194 12.0918 13.2106 12.1695 13.2883C12.2472 13.366 12.3384 13.4287 12.4378 13.4729C12.5371 13.517 12.6427 13.5416 12.7485 13.5454C12.8542 13.55 12.9582 13.5336 13.0544 13.4972C13.1506 13.4607 13.2371 13.405 13.309 13.3332C13.3808 13.2613 13.4365 13.1748 13.4729 13.0786C13.5094 12.9824 13.5257 12.8785 13.5211 12.7727Z" fill="black"></path></svg>
                            </button>
                        </div>
                    </form>

                    {(searchTriggered ? filteredJobs : jobList).length === 0 ? (
                        <div className="no-jobs-found">No jobs found</div>
                    ) : (
                        (searchTriggered ? filteredJobs : jobList).map((job, index) => (
                            <div key={index} className="role-item">
                                <div className="role-content">
                                    <h2 className="role-title">{job.title}</h2>
                                    <div className="role-details">
                                        <span>{job.type}</span>
                                        <div className="detail-separator"></div>
                                        <span>{job.salary}</span>
                                        <div className="detail-separator"></div>
                                        <span>{job.location}</span>
                                    </div>
                                </div>
                                <a className="white_btn apply_btn" href={job.apply_url}>
                                    Apply Now
                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 20 20" fill="none"><rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="black"></rect><path d="M13.5211 12.7727L13.298 7.10815C13.2915 7.00261 13.2643 6.89775 13.2179 6.79958C13.129 6.60182 12.9682 6.44104 12.7705 6.35212C12.6723 6.30574 12.5675 6.27855 12.4619 6.27209L6.79738 6.04892C6.69175 6.04476 6.58797 6.06145 6.49198 6.09803C6.39598 6.1346 6.30964 6.19036 6.23789 6.26211C6.09299 6.40701 6.0163 6.60827 6.02471 6.8216C6.03311 7.03493 6.12592 7.24286 6.28271 7.39965C6.4395 7.55644 6.64743 7.64925 6.86076 7.65765L10.5935 7.79906L5.91933 12.4732C5.77502 12.6175 5.69864 12.8179 5.70701 13.0304C5.71539 13.2429 5.80781 13.4499 5.96396 13.6061C6.12012 13.7623 6.3272 13.8547 6.53966 13.863C6.75212 13.8714 6.95256 13.795 7.09687 13.6507L11.771 8.9766L11.9124 12.7093C11.9161 12.815 11.9408 12.9206 11.9849 13.02C12.029 13.1194 12.0918 13.2106 12.1695 13.2883C12.2472 13.366 12.3384 13.4287 12.4378 13.4729C12.5371 13.517 12.6427 13.5416 12.7485 13.5454C12.8542 13.55 12.9582 13.5336 13.0544 13.4972C13.1506 13.4607 13.2371 13.405 13.309 13.3332C13.3808 13.2613 13.4365 13.1748 13.4729 13.0786C13.5094 12.9824 13.5257 12.8785 13.5211 12.7727Z" fill="black"></path></svg>
                                </a>
                            </div>
                        ))
                    )}

                </div>
            </div>

            {/* why choose us section start  */}
            <div className="what_we_stand_for sky47-join-wrapper">
                <div className="what_we_stand_for_container">
                    <div className="content-header">
                        <h1 className="main-heading">Why Join Sky47?</h1>
                    </div>
                    <div className="cards-container">
                        <div className="service-card">
                            <div className="frame-group-wrapper">
                                <div className="frame-group">
                                    <div className="frame-ellipse"></div>
                                    <div className="frame-div"></div>
                                    <div className="frame-ellipse-2"></div>
                                </div>
                            </div>
                            <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Make-An-Impact.png" alt="Elastic Compute" className="card-icon" />
                            <h3 className="card-title">Make an Impact</h3>
                            <p className="card-description">Shape the future of AI, cloud, and digital infrastructure. Your work will drive real change at a national scale.</p>
                        </div>

                        <div className="service-card">
                            <div className="frame-group-wrapper">
                                <div className="frame-group">
                                    <div className="frame-ellipse"></div>
                                    <div className="frame-div"></div>
                                    <div className="frame-ellipse-2"></div>
                                </div>
                            </div>
                            <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Lead-From-Day-One.png" alt="Virtual Networking" className="card-icon" />
                            <h3 className="card-title">Lead from Day One</h3>
                            <p className="card-description">Take full ownership from day one drive solutions and deliver impact where it counts.</p>
                        </div>

                        <div className="service-card">
                            <div className="frame-group-wrapper">
                                <div className="frame-group">
                                    <div className="frame-ellipse"></div>
                                    <div className="frame-div"></div>
                                    <div className="frame-ellipse-2"></div>
                                </div>
                            </div>
                            <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Collaborate-with-Experts.png" alt="High-Performance Storage" className="card-icon" />
                            <h3 className="card-title">Collaborate with Experts</h3>
                            <p className="card-description">Work alongside top engineers, designers, and strategists solving complex problems.</p>
                        </div>

                        <div className="service-card">
                            <div className="frame-group-wrapper">
                                <div className="frame-group">
                                    <div className="frame-ellipse"></div>
                                    <div className="frame-div"></div>
                                    <div className="frame-ellipse-2"></div>
                                </div>
                            </div>
                            <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/Growth-With-US.png" alt="Container-Ready Architecture" className="card-icon" />
                            <h3 className="card-title">Grow with Us</h3>
                            <p className="card-description">We’re scaling fast. So will your responsibilities, skills, and career.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* There is no more section start  */}
            <div className="more-section">
                <div className="more_container">
                    <div className="content-left">
                        <h2 className="section-title">There's More You Don't Want To Miss</h2>
                        <p className="section-subtitle">Don't see a role that fits? Join our talent pool or subscribe to career alerts.</p>
                    </div>
                    <div className="content-right">
                        <a className="white_btn" href="https://pk.linkedin.com/company/sky47limited" target="_blank">
                            Follow Us on LinkedIn
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 20 20" fill="none">
                                <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="black" />
                                <path d="M13.5211 12.7727L13.298 7.10815C13.2915 7.00261 13.2643 6.89775 13.2179 6.79958C13.129 6.60182 12.9682 6.44104 12.7705 6.35212C12.6723 6.30574 12.5675 6.27855 12.4619 6.27209L6.79738 6.04892C6.69175 6.04476 6.58797 6.06145 6.49198 6.09803C6.39598 6.1346 6.30964 6.19036 6.23789 6.26211C6.09299 6.40701 6.0163 6.60827 6.02471 6.8216C6.03311 7.03493 6.12592 7.24286 6.28271 7.39965C6.4395 7.55644 6.64743 7.64925 6.86076 7.65765L10.5935 7.79906L5.91933 12.4732C5.77502 12.6175 5.69864 12.8179 5.70701 13.0304C5.71539 13.2429 5.80781 13.4499 5.96396 13.6061C6.12012 13.7623 6.3272 13.8547 6.53966 13.863C6.75212 13.8714 6.95256 13.795 7.09687 13.6507L11.771 8.9766L11.9124 12.7093C11.9161 12.815 11.9408 12.9206 11.9849 13.02C12.029 13.1194 12.0918 13.2106 12.1695 13.2883C12.2472 13.366 12.3384 13.4287 12.4378 13.4729C12.5371 13.517 12.6427 13.5416 12.7485 13.5454C12.8542 13.55 12.9582 13.5336 13.0544 13.4972C13.1506 13.4607 13.2371 13.405 13.309 13.3332C13.3808 13.2613 13.4365 13.1748 13.4729 13.0786C13.5094 12.9824 13.5257 12.8785 13.5211 12.7727Z" fill="black" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Careers;
