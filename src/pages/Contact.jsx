import MiniHeroSection from '../components/MiniHeroSection';
import ContentBelowHeroBanner from '../components/ContentBelowHeroBanner';
import useSWR from 'swr'
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import DOMPurify from 'dompurify';
import { secureFetcher, SECURITY_CONFIG, RateLimiter } from '../config/security';

function ContactUs() {
  const [formErrors, setFormErrors] = useState({});
  const rateLimiter = new RateLimiter(SECURITY_CONFIG.RATE_LIMIT_DURATION);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    form_title: ''
  });

  const contact = "contact";

  useEffect(() => {
    const subject_title =
      contact === 'contact' ? 'Sky47 Contact Form Submission' : '';

    setFormData(prev => ({
      ...prev,
      form_title: subject_title
    }));
  }, [contact]);


  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  // Input sanitization function
  const sanitizeInput = (input) => {
    return DOMPurify.sanitize(input, { ALLOWED_TAGS: [] });
  };

  const handleChange = (e) => {
    const sanitizedValue = sanitizeInput(e.target.value);
    setFormData({ ...formData, [e.target.name]: sanitizedValue });
  };

  // Validation 
  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+\d{10,15}$/;

    const specialCharRegex = /[^a-zA-Z0-9\s]/;

    const hasSpecialChar = (value) => specialCharRegex.test(value);

    if (!formData.name.trim()) {
      errors.name = "Name is required.";
    } else if (hasSpecialChar(formData.name)) {
      errors.name = "Special characters are not allowed.";
    }

    // Phone
    if (!formData.phone.trim()) {
      errors.phone = "Phone is required.";
    } else if (!phoneRegex.test(formData.phone)) {
      errors.phone = "Please start with '+', include country code and add 10 to 15 numbers.";
    }

    // Email
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Invalid email format.";
    }

    // Service
    if (!formData.service) {
      errors.service = "Please select a service.";
    } else if (hasSpecialChar(formData.service)) {
      errors.service = "Special characters are not allowed.";
    }

    // Message
    if (!formData.message.trim()) {
      errors.message = "Message is required.";
    } else if (hasSpecialChar(formData.message)) {
      errors.message = "Special characters are not allowed.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    // Rate limiting check
    if (!rateLimiter.canProceed()) {
      const remainingTime = Math.ceil(rateLimiter.getRemainingTime() / 1000);
      setStatus(`Please wait ${remainingTime} seconds before submitting again.`);
      return;
    }

    const isValid = validateForm();
    if (!isValid) return;

    setLoading(true);

    try {
      const res = await fetch(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.CONTACT_ENDPOINT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Origin': window.location.origin
        },
        credentials: 'omit', // Don't send cookies for cross-origin requests
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      if (result.success) {
        setStatus('Message sent successfully!');
        setFormData({
          name: '', phone: '', email: '', service: '', message: '', form_title: ''
        });
        setFormErrors({});
      } else {
        setStatus('Failed to send message.');
      }
    } catch (err) {
      setStatus('Error sending message.');
    }

    setLoading(false);
  };



  const { data: ContactData, error, isLoading } = useSWR(`${SECURITY_CONFIG.API_BASE_URL}${SECURITY_CONFIG.WP_PAGES_ENDPOINT}/171`, secureFetcher);


  // Accordion toggle logic using React state

  const [activeAccordion, setActiveAccordion] = useState(0);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };
  return (
    <>
      <Helmet>
        <title>Sky47 | Contact Us</title>
      </Helmet>
      <MiniHeroSection data={ContactData?.acf?.hero_banner} />
      <ContentBelowHeroBanner data={ContactData?.acf?.content_below_hero_banner} />

      {/* Contact us Details Section start */}
      <div className="contact-main-container contactus_page_detail_sec">
        {/* Left Section - Contact Details */}
        <div className="contact-container">
          <div className="contact-header">
            <h2 className="contact-title">Contact Us</h2>
            <p className="contact-description">
              Discover how Sky47's infrastructure can support your digital transformation.
            </p>
          </div>

          <div className="contact-info">
            <div className="contact-item">
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/envlp.png" alt="Email" className="contact-icon" />
              <a href="mailto:info@sky47.com.pk" className="contact-link">
                <span className="contact-text">info@sky47.com.pk</span>
              </a>
            </div>

            {/* <div className="contact-item">
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/phone.png" alt="Phone" className="contact-icon" />
              <a href="tel:+923000990810" className="contact-link">
                <span className="contact-text">+92 300-0990810</span>
              </a>
            </div> */}

            <div className="contact-item">
              <img src="https://sky47.com.pk/admin/wp-content/uploads/2025/08/location.png" alt="Location" className="contact-icon" />
              <a href="https://maps.app.goo.gl/oFL52vNgstD7gkHq5" target="_blank" className="contact-link">
                <span className="contact-text">Farid Business Park, I-10/3, Islamabad</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form  */}
        <div className="form-container">
          <form
            id="contactForm"
            onSubmit={e => {
              e.preventDefault();
              // Email validation
              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
              if (!emailRegex.test(formData.email)) {
                setStatus('Please enter a valid email address.');
                return;
              }
              handleSubmit(e);
            }}
          >
            <div className="form-row">
              <input type="hidden" name="form_title" onChange={handleChange}
                value={formData.form_title}
              />
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" id="name" name="name" className="form-input" placeholder="Enter your name" value={formData.name} onChange={handleChange} />
                {formErrors.name && <p className="form-error">{formErrors.name}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="phone" className="form-label">Ph. Number</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  className="form-input"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  // pattern="^\+?\d{10,15}$"
                  title="Please enter a valid phone number (10-15 digits, may start with +)"
                />
                {formErrors.phone && <p className="form-error">{formErrors.phone}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {formErrors.email && <p className="form-error">{formErrors.email}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="service" className="form-label">Select Service</label>
                <select id="service" name="service" className="form-select" value={formData.service} onChange={handleChange}>
                  <option value="">Choose Services</option>
                  <option value="colocation">Colocation</option>
                  <option value="cloud">Cloud</option>
                  <option value="managed-security">Managed Security</option>
                  <option value="GPUaaS">GPUaaS</option>
                </select>
                {formErrors.service && <p className="form-error">{formErrors.service}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group message-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea id="message" name="message" className="form-textarea" placeholder="Briefly describe your need or question…" value={formData.message} onChange={handleChange}></textarea>
                {formErrors.message && <p className="form-error">{formErrors.message}</p>}
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Submit'}
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 20 20" fill="none">
                <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="black" />
                <path d="M13.5211 12.7727L13.298 7.10815C13.2915 7.00261 13.2643 6.89775 13.2179 6.79958C13.129 6.60182 12.9682 6.44104 12.7705 6.35212C12.6723 6.30574 12.5675 6.27855 12.4619 6.27209L6.79738 6.04892C6.69175 6.04476 6.58797 6.06145 6.49198 6.09803C6.39598 6.1346 6.30964 6.19036 6.23789 6.26211C6.09299 6.40701 6.0163 6.60827 6.02471 6.8216C6.03311 7.03493 6.12592 7.24286 6.28271 7.39965C6.4395 7.55644 6.64743 7.64925 6.86076 7.65765L10.5935 7.79906L5.91933 12.4732C5.77502 12.6175 5.69864 12.8179 5.70701 13.0304C5.71539 13.2429 5.80781 13.4499 5.96396 13.6061C6.12012 13.7623 6.3272 13.8547 6.53966 13.863C6.75212 13.8714 6.95256 13.795 7.09687 13.6507L11.771 8.9766L11.9124 12.7093C11.9161 12.815 11.9408 12.9206 11.9849 13.02C12.029 13.1194 12.0918 13.2106 12.1695 13.2883C12.2472 13.366 12.3384 13.4287 12.4378 13.4729C12.5371 13.517 12.6427 13.5416 12.7485 13.5454C12.8542 13.55 12.9582 13.5336 13.0544 13.4972C13.1506 13.4607 13.2371 13.405 13.309 13.3332C13.3808 13.2613 13.4365 13.1748 13.4729 13.0786C13.5094 12.9824 13.5257 12.8785 13.5211 12.7727Z" fill="black" />
              </svg>
            </button>

            {status && <p style={{ marginTop: '10px' }}>{status}</p>}
          </form>
        </div>
      </div>
      <div className="faqs-container">
        <h2 className="faqs-title">FAQS</h2>

        <div className="accordion-container">
          {[
            {
              question: "What’s included in your colocation service?",
              answer: "Rack space, power, cooling, physical security, and 24/7 NOC support."
            },
            {
              question: "What SLAs do you offer for cloud uptime?",
              answer: "We offer up to 99.99% uptime SLA backed by Tier III/IV certified infrastructure."
            },
            {
              question: "Can I get a custom solution for hybrid environments?",
              answer: "Yes, we design tailored hybrid setups combining cloud, colocation, and on-prem."
            },
            {
              question: "Is Sky47 compliant with data sovereignty and local regulations?",
              answer: "Yes, our infrastructure is fully aligned with Pakistan’s data residency and compliance policies."
            },
            {
              question: "Do you offer support for AI/ML training workloads?",
              answer: "Absolutely we support high-performance GPU compute for AI/ML training and inference."
            },
            {
              question: "How scalable is your power and network infrastructure?",
              answer: "Our facility is built for 10MW+ scalable power with redundant connectivity and dark fiber options."
            },
            {
              question: "Can government and public sector entities host with Sky47?",
              answer: "Yes, we’re designed to meet public sector compliance, procurement, and security standards."
            },
            {
              question: "Is remote hands support included in colocation?",
              answer: "Yes, basic remote hands are included; advanced support is available on SLA-based plans."
            },
            {
              question: "How soon can I provision resources or rack space?",
              answer: "Cloud resources are provisioned instantly; colocation setup can begin within days as per the provided TAT."
            }
          ].map((faq, idx) => (
            <div className="accordion-item" key={idx}>
              <button
                className={`accordion-header${activeAccordion === idx ? " active" : ""}`}
                onClick={() => toggleAccordion(idx)}
              >
                {faq.question}
                <span className="accordion-icon"></span>
              </button>
              <div className={`accordion-content${activeAccordion === idx ? " active" : ""}`}>
                <p className="accordion-text">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default ContactUs;
