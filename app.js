// API Configuration
// Supported languages (ISO 639-1): 'en' (English), 'pl' (Polish)
const LANG = 'pl';

// Simple UI translations for hardcoded labels & messages
const TRANSLATIONS = {
    en: {
        navHome: 'Home',
        navAbout: 'About',
        navServices: 'Services',
        navContact: 'Contact',
        navCall: 'Call Us',
        contactGetInTouch: 'Get in Touch',
        footerPrivacy: 'Privacy Policy',
        aboutImageAlt: 'Dental clinic',
        errorTitle: 'Error loading content',
        errorMessage: 'Please refresh the page or contact us directly.',
        pageTitleMain: 'Dental Clinic',
        pageTitlePrivacy: 'Privacy Policy - Dental Clinic',
        brandPlaceholder: 'Business Name',
        contactPhoneLabel: 'Phone:',
        contactEmailLabel: 'Email:',
        contactAddressLabel: 'Address:',
        loadingWelcome: 'Welcome',
        loadingMessage: 'Preparing your experience…',
        errorScreenTitle: 'Page loading failed',
        errorScreenMessage: 'We couldn\'t load the page. Please check your connection and try again.',
        errorScreenTryAgain: 'Try again',
    },
    pl: {
        navHome: 'Start',
        navAbout: 'O nas',
        navServices: 'Usługi',
        navContact: 'Kontakt',
        navCall: 'Zadzwoń',
        contactGetInTouch: 'Skontaktuj się z nami',
        footerPrivacy: 'Polityka prywatności',
        contactPhoneLabel: 'Telefon:',
        contactEmailLabel: 'E-mail:',
        contactAddressLabel: 'Adres:',
        aboutImageAlt: 'Klinika stomatologiczna',
        errorTitle: 'Błąd ładowania treści',
        errorMessage: 'Odśwież stronę lub skontaktuj się z nami bezpośrednio.',
        pageTitleMain: 'Klinika stomatologiczna',
        pageTitlePrivacy: 'Polityka prywatności - Klinika stomatologiczna',
        brandPlaceholder: 'Nazwa firmy',
        loadingWelcome: 'Witamy',
        loadingMessage: 'Przygotowujemy dla Ciebie stronę…',
        errorScreenTitle: 'Nie udało się załadować strony',
        errorScreenMessage: 'Nie mogliśmy załadować treści. Sprawdź połączenie i spróbuj ponownie.',
        errorScreenTryAgain: 'Spróbuj ponownie',
    }
};
const API_BASE_URL = 'https://spreadsheet-cms-service-v2-99965753e5fb.herokuapp.com/api/dental-client-no-cache/brightsmile'; // Will be set when backend is ready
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
            {
                title: "Dental Exam & Cleaning",
                description: "Comprehensive check-up and professional cleaning to keep your teeth and gums healthy."
            },
            {
                title: "Teeth Whitening",
                description: "Safe, effective whitening treatments to restore a brighter, more confident smile."
            },
            {
                title: "Dental Implants",
                description: "Permanent tooth replacement that looks and feels like your natural teeth."
            },
            {
                title: "Dental Fillings",
                description: "Repair cavities and restore damaged teeth with durable, tooth-colored fillings."
            },
            {
                title: "Emergency Dental Care",
                description: "Prompt care when you need it most—pain relief, trauma, and urgent dental issues."
            }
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
    },
    theme: {
        brand_color: "#0d9488",
        brand_logo: ""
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
        throw error;
    }
}

// localStorage cache for stale-while-revalidate
const CACHE_KEY = 'dentalData_v1';

// Apply theme from API (e.g. brand color -> --primary)
function applyTheme(data) {
    if (data.theme?.brand_color) {
        document.documentElement.style.setProperty('--primary', data.theme.brand_color);
    }
}

// Apply theme from cache as soon as script runs (reduces flash of default brand color before DOMContentLoaded)
(function applyThemeFromCacheEarly() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (data?.theme?.brand_color) {
            document.documentElement.style.setProperty('--primary', data.theme.brand_color);
        }
    } catch (e) { }
})();

// Populate all sections from data (shared for cache + fresh render)
function renderData(data) {
    applyTheme(data);
    populateNavigation(data);
    populateHero(data);
    populateAbout(data);
    populateServices(data);
    populateContact(data);
    populateContactHours(data);
    populateFooter(data);
}

// Read cached data from localStorage (returns null if missing or invalid)
function getCachedFromStorage() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

// Write data to localStorage
function setCachedInStorage(data) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (e) {
        console.warn('Could not write cache to localStorage', e);
    }
}

// Hide the welcome loading screen (called once we have content to show)
function hideLoadingScreen() {
    const el = document.getElementById('loading-screen');
    if (el) {
        el.classList.add('hidden');
        el.setAttribute('aria-hidden', 'true');
    }
}

// Show the loading screen again (e.g. when retrying after error)
function showLoadingScreen() {
    const el = document.getElementById('loading-screen');
    if (el) {
        el.classList.remove('hidden');
        el.setAttribute('aria-hidden', 'false');
    }
}

// Show the error screen when server/fetch fails (no fallback data)
function showErrorScreen() {
    const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const t = TRANSLATIONS[lang] || TRANSLATIONS.pl;
    const screen = document.getElementById('error-screen');
    const titleEl = document.getElementById('error-screen-title');
    const messageEl = document.getElementById('error-screen-message');
    const btnEl = document.getElementById('error-screen-try-again');
    if (titleEl && t.errorScreenTitle) titleEl.textContent = t.errorScreenTitle;
    if (messageEl && t.errorScreenMessage) messageEl.textContent = t.errorScreenMessage;
    if (btnEl && t.errorScreenTryAgain) btnEl.textContent = t.errorScreenTryAgain;
    if (screen) {
        screen.classList.remove('hidden');
        screen.setAttribute('aria-hidden', 'false');
    }
    if (btnEl) {
        btnEl.onclick = function () {
            document.getElementById('error-screen').classList.add('hidden');
            document.getElementById('error-screen').setAttribute('aria-hidden', 'true');
            showLoadingScreen();
            retryLoad();
        };
    }
}

// Retry loading data (used by error screen "Try again" button)
async function retryLoad() {
    const data = await getData();
    if (data) {
        applyStaticTranslations();
        initMobileMenu();
    }
}

// Get data: show localStorage cache immediately if available, then fetch and replace with fresh data. On fetch failure, show error screen (no fallback data).
async function getData() {

    try {
        const data = await fetchData();
        setCachedInStorage(data);
        renderData(data);
        hideLoadingScreen();
        return data;
    } catch (error) {
        hideLoadingScreen();
        showErrorScreen();
        return null;
    }
}

// Format phone number for tel: link
function formatPhoneLink(phone) {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
}


// Populate Navigation
function populateNavigation(data) {
    const hero = data.hero;
    const theme = data.theme;
    const navBusinessNameEl = document.getElementById('nav-business-name');
    const logoMarkEl = document.getElementById('nav-logo-mark');
    const logoLinkEl = logoMarkEl?.closest('.logo');

    if (logoMarkEl && hero?.business_name) {
        if (theme?.brand_logo) {
            // Logo image only: hide initial and business name
            logoMarkEl.classList.add('logo-mark--img');
            logoMarkEl.innerHTML = '';
            const img = document.createElement('img');
            img.src = theme.brand_logo;
            img.alt = hero.business_name;
            img.className = 'logo-mark-image';
            logoMarkEl.appendChild(img);
            if (logoLinkEl) logoLinkEl.classList.add('logo--image-only');
            if (navBusinessNameEl) navBusinessNameEl.setAttribute('aria-hidden', 'true');
        } else {
            // No logo: show initial and business name
            logoMarkEl.classList.remove('logo-mark--img');
            logoMarkEl.textContent = hero.business_name.charAt(0).toUpperCase();
            if (logoLinkEl) logoLinkEl.classList.remove('logo--image-only');
            if (navBusinessNameEl) {
                navBusinessNameEl.setAttribute('aria-hidden', 'false');
                navBusinessNameEl.textContent = hero.business_name;
            }
        }
    }
    // Nav labels for About and Services from API (match section titles)
    if (data.about?.title) {
        const navAbout = document.getElementById('nav-link-about');
        const navAboutMobile = document.getElementById('nav-link-about-mobile');
        if (navAbout) navAbout.textContent = data.about.title;
        if (navAboutMobile) navAboutMobile.textContent = data.about.title;
    }
    if (data.services?.title) {
        const navServices = document.getElementById('nav-link-services');
        const navServicesMobile = document.getElementById('nav-link-services-mobile');
        if (navServices) navServices.textContent = data.services.title;
        if (navServicesMobile) navServicesMobile.textContent = data.services.title;
    }
}

// Apply language-specific labels for navigation, CTAs, etc.
function applyStaticTranslations() {
    const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const t = TRANSLATIONS[lang] || TRANSLATIONS.pl;

    // Desktop nav links (About & Services labels come from API in populateNavigation)
    const navHome = document.getElementById('nav-link-home');
    const navContact = document.getElementById('nav-link-contact');
    const navBtnCall = document.getElementById('nav-btn-call');

    if (navHome) navHome.textContent = t.navHome;
    // navAbout and navServices come from API in populateNavigation (section titles)
    if (navContact) navContact.textContent = t.navContact;
    if (navBtnCall) navBtnCall.textContent = t.navCall;

    // Mobile nav links
    const navHomeMobile = document.getElementById('nav-link-home-mobile');
    const navContactMobile = document.getElementById('nav-link-contact-mobile');
    const navBtnCallMobile = document.getElementById('nav-btn-call-mobile');

    if (navHomeMobile) navHomeMobile.textContent = t.navHome;
    // About and Services labels set from API in populateNavigation
    if (navContactMobile) navContactMobile.textContent = t.navContact;
    if (navBtnCallMobile) navBtnCallMobile.textContent = t.navCall;

    // Hero CTA
    const heroCta = document.getElementById('hero-cta');
    if (heroCta) heroCta.textContent = t.navCall;

    // Contact card subheading
    const contactSubheading = document.querySelector('.contact-card-title');
    if (contactSubheading) {
        contactSubheading.textContent = t.contactGetInTouch;
    }

    // Contact box labels (Phone, Email, Address)
    const contactPhoneLabelEl = document.getElementById('contact-phone-label');
    const contactEmailLabelEl = document.getElementById('contact-email-label');
    const contactAddressLabelEl = document.getElementById('contact-address-label');
    if (contactPhoneLabelEl) contactPhoneLabelEl.textContent = t.contactPhoneLabel;
    if (contactEmailLabelEl) contactEmailLabelEl.textContent = t.contactEmailLabel;
    if (contactAddressLabelEl) contactAddressLabelEl.textContent = t.contactAddressLabel;

    // Footer privacy link (only on main page; privacy page already localized)
    const footerPrivacyLink = document.querySelector('.footer-link[href="privacy.html"]');
    if (footerPrivacyLink) {
        footerPrivacyLink.textContent = t.footerPrivacy;
    }

    // Document title (main vs privacy page)
    const isPrivacyPage = window.location.pathname.includes('privacy.html') ||
        document.querySelector('#privacy-section-pl') ||
        document.querySelector('#privacy-section-en');
    if (isPrivacyPage) {
        if (t.pageTitlePrivacy) {
            document.title = t.pageTitlePrivacy;
        }
    } else if (t.pageTitleMain) {
        document.title = t.pageTitleMain;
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
    const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const t = TRANSLATIONS[lang] || TRANSLATIONS.pl;
    imageEl.alt = t.aboutImageAlt;
}

// Populate Services Section
function populateServices(data) {
    const servicesSection = data.services;
    const servicesTitleEl = document.getElementById('services-title');
    const servicesList = document.getElementById('services-list');

    if (servicesTitleEl && servicesSection.title) {
        servicesTitleEl.textContent = servicesSection.title;
    }

    servicesList.innerHTML = servicesSection.items.map(service => {
        const title = service.title || (typeof service === 'string' ? service : '');
        const description = service.description || '';
        return `
    <li class="service-item">
        <div class="service-item-content">
            <span class="service-item-title">${title}</span>
            ${description ? `<p class="service-item-description">${description}</p>` : ''}
        </div>
    </li>
  `;
    }).join('');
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

// Set loading screen copy from current language (runs before getData)
function applyLoadingScreenTranslations() {
    const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const t = TRANSLATIONS[lang] || TRANSLATIONS.pl;
    const titleEl = document.getElementById('loading-screen-title');
    const messageEl = document.getElementById('loading-screen-message');
    if (titleEl && t.loadingWelcome) titleEl.textContent = t.loadingWelcome;
    if (messageEl && t.loadingMessage) messageEl.textContent = t.loadingMessage;
}

// Initialize page
var mainPageHadCachedData = false;

async function init() {
    try {
        if (!mainPageHadCachedData) {
            applyLoadingScreenTranslations();
        }
        const data = await getData();
        if (!data) return; // Error screen is already shown; "Try again" will call retryLoad()

        // Apply language-specific UI labels
        applyStaticTranslations();

        // Initialize mobile menu
        initMobileMenu();
    } catch (error) {
        console.error('Error initializing page:', error);
        hideLoadingScreen();
        showErrorScreen();
    }
}

// Check if we're on the privacy page
const isPrivacyPage = window.location.pathname.includes('privacy.html') ||
    window.location.pathname.endsWith('privacy.html') ||
    document.querySelector('#privacy-content');

// Load all cached data as early as possible (when script runs), same as privacy page. Only on main page.
if (!isPrivacyPage) {
    var stored = getCachedFromStorage();
    if (stored) {
        mainPageHadCachedData = true;
        renderData(stored);
        hideLoadingScreen();
    }
}

// Run when DOM is ready (only on main page, not privacy page)
if (!isPrivacyPage) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}
