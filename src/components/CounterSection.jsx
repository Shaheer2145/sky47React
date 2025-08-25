import { useEffect } from 'react';
import ACFImage from './acfImageGet';

function CounterSection({ data }) {

    // Check if data and counter_content exist
    if (!data || !data.counter_content || !Array.isArray(data.counter_content)) {
        return <div className='loader'><img src="assets/img/LoaderSky47.gif" alt='loader image' /></div>;
    }

    // Sort counter_content based on counter_grid_order_number
    const sortedContent = [...data.counter_content].sort((a, b) => 
        a.counter_grid_order_number - b.counter_grid_order_number
    );

    // Counter animation effect
    useEffect(() => {
        const animateCounters = () => {
            const counters = document.querySelectorAll('.counter');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
            });
        };

        animateCounters();
    }, []);

    return (
        <div className="counters_section">
            <div className="card-wrapper">
                {sortedContent.map((item, index) => (
                    <>
                        <div key={index} className="card">
                            <div className="card-content">
                                <ACFImage
                                    id={item.counter_icon}
                                    className=""
                                    alt="counter-icon"
                                />
                                <h3>
                                    <span className="counter" data-target={item.counter_number}>
                                        0
                                    </span>
                                    {item.counter_text}
                                </h3>
                            </div>
                            <p>{item.counter_paragraph}</p>
                        </div>
                        {index < sortedContent.length - 1 && <div className="separator"></div>}
                    </>
                ))}
            </div>
        </div>
    );
}

export default CounterSection;