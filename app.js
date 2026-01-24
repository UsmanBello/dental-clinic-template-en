// API Configuration
// Supported languages (ISO 639-1): 'en' (English), 'pl' (Polish)
const LANG = 'pl';
const API_BASE_URL = 'https://spreadsheet-cms-service-v2-99965753e5fb.herokuapp.com/api/dental-client/brightsmile'; // Will be set when backend is ready
const USE_MOCK_DATA = false; // Set to false when ready to use real API
// Mock API response (for testing)
const mockApiResponse = {
    hero: {
        business_name: "BrightSmile Dental Care",
        tagline: "Modern Dentistry for Confident Smiles",
        hero_image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80"
    },
    contact: {
        title: "Contact Us",
        phone: "(555) 347-8921",
        email: "info@brightsmiledentalcare.com",
        address: "2458 Maple Avenue, Suite 310, San Diego, CA 92103"
    },
    about: {
        title: "About Us",
        description: "We provide quality dental care in a comfortable, modern environment. Our experienced team combines advanced dental technology with compassionate care to help patients achieve healthy, confident smiles. We focus on prevention, education, and personalized treatment plans for patients of all ages.",
        image: "https://images.unsplash.com/photo-1609207825181-52d3214556dd?w=800&q=80"
    },
    services: {
        title: "Our Services",
        items: [
            "Dental Exam & Cleaning",
            "Teeth Whitening",
            "Dental Implants",
            "Dental Fillings",
            "Emergency Dental Care"
        ]
    },
    hours: {
        title: "Office Hours",
        items: [
            {
                days: "Monday - Thursday",
                time: "8:00 AM - 5:00 PM"
            },
            {
                days: "Friday",
                time: "8:00 AM - 3:00 PM"
            },
            {
                days: "Saturday",
                time: "Closed (Emergency only)"
            },
            {
                days: "Sunday",
                time: "Closed"
            }
        ]
    },
    policy: {
        website_address: "https://brightsmiledentalcare.com",
        business_name: "BrightSmile Dental Care",
        city_country: "San Diego, CA",
        email: "info@brightsmiledentalcare.com"
    }
};

// Fetch data from API or use mock data
async function fetchData() {
    if (USE_MOCK_DATA) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockApiResponse;
    }

    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback to mock data on error
        console.warn('Falling back to mock data');
        return mockApiResponse;
    }
}

// Format phone number for tel: link
function formatPhoneLink(phone) {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
}


// Populate Navigation
function populateNavigation(data) {
    const hero = data.hero;
    const navBusinessNameEl = document.getElementById('nav-business-name');

    if (navBusinessNameEl) {
        navBusinessNameEl.textContent = hero.business_name;
    }
}

// Populate Hero Section
function populateHero(data) {
    const hero = data.hero;
    const heroSection = document.getElementById('hero');
    const businessNameEl = document.getElementById('hero-business-name');
    const taglineEl = document.getElementById('hero-tagline');

    // Set background image
    if (hero.hero_image) {
        heroSection.style.backgroundImage = `url(${hero.hero_image})`;
    }

    // Set content
    businessNameEl.textContent = hero.business_name;
    taglineEl.textContent = hero.tagline;
}

// Populate About Section
function populateAbout(data) {
    const about = data.about;
    const titleEl = document.getElementById('about-title');
    const descriptionEl = document.getElementById('about-description');
    const imageEl = document.getElementById('about-image');

    titleEl.textContent = about.title;
    descriptionEl.textContent = about.description;
    imageEl.src = about.image;
    imageEl.alt = 'Dental clinic';
}

// Populate Services Section
function populateServices(data) {
    const servicesSection = data.services;
    const servicesTitleEl = document.getElementById('services-title');
    const servicesList = document.getElementById('services-list');

    if (servicesTitleEl && servicesSection.title) {
        servicesTitleEl.textContent = servicesSection.title;
    }

    servicesList.innerHTML = servicesSection.items.map(service => `
    <li class="service-item">${service}</li>
  `).join('');
}

// Populate Contact Hours
function populateContactHours(data) {
    const hoursSection = data.hours;
    const hoursTitleEl = document.getElementById('hours-title');
    const contactHours = document.getElementById('contact-hours');

    if (hoursTitleEl && hoursSection.title) {
        hoursTitleEl.textContent = hoursSection.title;
    }

    contactHours.innerHTML = hoursSection.items.map(hour => `
      <div class="contact-hours-item">
        <span class="contact-hours-day">${hour.days}</span>
        <span class="contact-hours-time">${hour.time}</span>
      </div>
    `).join('');
}

// Populate Contact Section
function populateContact(data) {
    const contact = data.contact;
    const contactTitleEl = document.getElementById('contact-title');
    const phoneEl = document.getElementById('contact-phone');
    const emailEl = document.getElementById('contact-email');
    const addressEl = document.getElementById('contact-address');

    if (contactTitleEl && contact.title) {
        contactTitleEl.textContent = contact.title;
    }

    phoneEl.href = formatPhoneLink(contact.phone);
    phoneEl.textContent = contact.phone;

    emailEl.href = `mailto:${contact.email}`;
    emailEl.textContent = contact.email;

    addressEl.textContent = contact.address;
}


// Populate Footer
function populateFooter(data) {
    const businessNameEl = document.getElementById('footer-business-name');
    const yearEl = document.getElementById('footer-year');

    businessNameEl.textContent = data.hero.business_name;
    yearEl.textContent = new Date().getFullYear();
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.nav-link-mobile, .btn-nav-mobile');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }
}

// Initialize page
async function init() {
    try {
        const data = await fetchData();

        // Populate all sections
        populateNavigation(data);
        populateHero(data);
        populateAbout(data);
        populateServices(data);
        populateContact(data);
        populateContactHours(data);
        populateFooter(data);

        // Initialize mobile menu
        initMobileMenu();
    } catch (error) {
        console.error('Error initializing page:', error);
        // Show error message to user
        document.body.innerHTML = `
      <div style="padding: 40px; text-align: center;">
        <h1>Error loading content</h1>
        <p>Please refresh the page or contact us directly.</p>
      </div>
    `;
    }
}

// Check if we're on the privacy page
const isPrivacyPage = window.location.pathname.includes('privacy.html') ||
    window.location.pathname.endsWith('privacy.html') ||
    document.querySelector('#privacy-content');

// Run when DOM is ready (only on main page, not privacy page)
if (!isPrivacyPage) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}
