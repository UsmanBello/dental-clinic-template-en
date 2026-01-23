// API Configuration
const API_BASE_URL = ''; // Will be set when backend is ready
const USE_MOCK_DATA = true; // Set to false when ready to use real API

// Mock API response (for testing)
const mockApiResponse = {
    hero: {
        business_name: "BrightSmile Dental Care",
        tagline: "Modern Dentistry for Confident Smiles",
        hero_image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80"
    },
    contact: {
        phone: "(555) 347-8921",
        email: "info@brightsmiledentalcare.com",
        address: "2458 Maple Avenue, Suite 310, San Diego, CA 92103"
    },
    about: {
        description: "We provide quality dental care in a comfortable, modern environment. Our experienced team combines advanced dental technology with compassionate care to help patients achieve healthy, confident smiles. We focus on prevention, education, and personalized treatment plans for patients of all ages.",
        years_experience: "18",
        image: "https://images.unsplash.com/photo-1609207825181-52d3214556dd?w=800&q=80"
    },
    services: [
        {
            name: "Dental Exam & Cleaning",
            description: "Full oral health evaluation including X-rays, professional cleaning, fluoride treatment, and oral cancer screening. Ideal for maintaining long-term dental health.",
            price: "$120"
        },
        {
            name: "Teeth Whitening",
            description: "Professional whitening treatment that safely removes stains and brightens teeth up to several shades in one visit.",
            price: "$450"
        },
        {
            name: "Dental Implants",
            description: "Permanent tooth replacement solution using titanium implants and custom crowns to restore function and aesthetics.",
            price: "$3,500+"
        },
        {
            name: "Dental Fillings",
            description: "Tooth-colored composite fillings used to repair cavities and restore natural tooth structure. Designed to blend seamlessly with your smile.",
            price: "$150-$320"
        },
        {
            name: "Emergency Dental Care",
            description: "Same-day appointments for dental emergencies such as severe pain, broken teeth, infections, or trauma.",
            price: "$150 emergency exam"
        }
    ],
    hours: {
        monday: "8:00 AM - 5:00 PM",
        tuesday: "8:00 AM - 5:00 PM",
        wednesday: "7:00 AM - 6:00 PM",
        thursday: "8:00 AM - 3:00 PM",
        friday: "8:00 AM - 3:00 PM",
        saturday: "Closed (Emergency only)",
        sunday: "Closed"
    },
    social: {
        facebook: "https://www.facebook.com/brightsmiledentalcare",
        instagram: "https://www.instagram.com/brightsmiledentalcare",
        linkedin: "https://linkedin.com/company/brightsmiledentalcare"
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

// Get current day name
function getCurrentDay() {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[new Date().getDay()];
}

// Populate Navigation
function populateNavigation(data) {
    const hero = data.hero;
    const contact = data.contact;

    // Topbar
    const topbarPhoneEl = document.getElementById('topbar-phone');
    const topbarAddressEl = document.getElementById('topbar-address');
    const navBusinessNameEl = document.getElementById('nav-business-name');

    if (topbarPhoneEl) {
        topbarPhoneEl.href = formatPhoneLink(contact.phone);
        topbarPhoneEl.textContent = contact.phone;
    }

    if (topbarAddressEl) {
        topbarAddressEl.textContent = contact.address;
    }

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
    const descriptionEl = document.getElementById('about-description');
    const imageEl = document.getElementById('about-image');

    descriptionEl.textContent = about.description;
    imageEl.src = about.image;
    imageEl.alt = 'Dental clinic';
}

// Populate Services Section
function populateServices(data) {
    const services = data.services;
    const servicesGrid = document.getElementById('services-grid');

    servicesGrid.innerHTML = services.map(service => `
    <div class="service-card">
      <h3 class="service-card-title">${service.name}</h3>
      <p class="service-card-description">${service.description}</p>
      <div class="service-card-price">${service.price}</div>
    </div>
  `).join('');
}

// Populate Hours Section
function populateHours(data) {
    const hours = data.hours;
    const hoursList = document.getElementById('hours-list');
    const currentDay = getCurrentDay();

    const days = [
        { key: 'monday', label: 'Monday' },
        { key: 'tuesday', label: 'Tuesday' },
        { key: 'wednesday', label: 'Wednesday' },
        { key: 'thursday', label: 'Thursday' },
        { key: 'friday', label: 'Friday' },
        { key: 'saturday', label: 'Saturday' },
        { key: 'sunday', label: 'Sunday' }
    ];

    hoursList.innerHTML = days.map(day => {
        const isToday = day.key === currentDay;
        return `
      <div class="hours-item ${isToday ? 'today' : ''}">
        <span class="hours-day">${day.label}</span>
        <span class="hours-time">${hours[day.key]}</span>
      </div>
    `;
    }).join('');
}

// Populate Contact Section
function populateContact(data) {
    const contact = data.contact;
    const phoneEl = document.getElementById('contact-phone');
    const emailEl = document.getElementById('contact-email');
    const addressEl = document.getElementById('contact-address');

    phoneEl.href = formatPhoneLink(contact.phone);
    phoneEl.textContent = contact.phone;

    emailEl.href = `mailto:${contact.email}`;
    emailEl.textContent = contact.email;

    addressEl.textContent = contact.address;
}

// Get SVG icon for social platform
function getSocialIcon(platform) {
    const icons = {
        facebook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
        instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
        linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
    };
    return icons[platform.toLowerCase()] || '';
}

// Populate Social Links
function populateSocial(data, containerId) {
    const social = data.social;
    const container = document.getElementById(containerId);

    const socialLinks = [];
    if (social.facebook) {
        socialLinks.push(`<a href="${social.facebook}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook">${getSocialIcon('facebook')}</a>`);
    }
    if (social.instagram) {
        socialLinks.push(`<a href="${social.instagram}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram">${getSocialIcon('instagram')}</a>`);
    }
    if (social.linkedin) {
        socialLinks.push(`<a href="${social.linkedin}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">${getSocialIcon('linkedin')}</a>`);
    }

    container.innerHTML = socialLinks.join('');
}

// Populate Footer Social Links (different style)
function populateFooterSocial(data) {
    const social = data.social;
    const container = document.getElementById('footer-social');

    const socialLinks = [];
    if (social.facebook) {
        socialLinks.push(`<a href="${social.facebook}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Facebook">${getSocialIcon('facebook')}</a>`);
    }
    if (social.instagram) {
        socialLinks.push(`<a href="${social.instagram}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Instagram">${getSocialIcon('instagram')}</a>`);
    }
    if (social.linkedin) {
        socialLinks.push(`<a href="${social.linkedin}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="LinkedIn">${getSocialIcon('linkedin')}</a>`);
    }

    container.innerHTML = socialLinks.join('');
}

// Populate Footer
function populateFooter(data) {
    const businessNameEl = document.getElementById('footer-business-name');
    const yearEl = document.getElementById('footer-year');

    businessNameEl.textContent = data.hero.business_name;
    yearEl.textContent = new Date().getFullYear();

    populateFooterSocial(data);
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
        populateHours(data);
        populateContact(data);
        populateSocial(data, 'social-links');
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

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
