// Privacy Policy JavaScript

// Extract city and country from address
function extractCityCountry(address) {
    if (!address) return '';
    const parts = address.split(',');
    if (parts.length >= 3) {
        const city = parts[parts.length - 2]?.trim() || '';
        const stateZip = parts[parts.length - 1]?.trim() || '';
        const stateCountry = stateZip.split(' ')[0] || '';
        return city && stateCountry ? `${city}/${stateCountry}` : address;
    }
    return address;
}

// Populate privacy policy placeholders
function populatePrivacyPolicy(data) {
    // Use policy data if available, otherwise fallback to other data sources
    const websiteAddress = data.policy?.website_address ||
        (typeof window !== 'undefined' && window.location ? window.location.origin : '[website address]');
    const businessName = data.policy?.business_name || data.hero.business_name || '[business name]';
    const cityCountry = data.policy?.city_country || extractCityCountry(data.contact.address) || '[city/country]';
    const email = data.policy?.email || data.contact.email || '[e-mail address]';

    const mapping = {
        '.pp-website-address': websiteAddress,
        '.pp-business-name': businessName,
        '.pp-city-country': cityCountry,
        '.pp-email': email
    };

    Object.keys(mapping).forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            if (mapping[selector]) {
                el.textContent = mapping[selector];
            }
        });
    });
}

// Apply a data object to the privacy page (nav, footer, theme, policy). Used for both cached and fetched data.
function applyDataToPrivacyPage(data) {
    const navBusinessNameEl = document.getElementById('nav-business-name');
    const footerBusinessNameEl = document.getElementById('footer-business-name');
    const yearEl = document.getElementById('footer-year');
    const logoMarkEl = document.getElementById('nav-logo-mark');

    const langForFallback = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const tForFallback = (typeof TRANSLATIONS === 'object' && TRANSLATIONS[langForFallback])
        ? TRANSLATIONS[langForFallback]
        : { brandPlaceholder: 'Business Name' };
    const brandPlaceholderFallback = tForFallback.brandPlaceholder || 'Business Name';
    const businessName = data.hero?.business_name || brandPlaceholderFallback;

    if (footerBusinessNameEl && data.hero) footerBusinessNameEl.textContent = data.hero.business_name || brandPlaceholderFallback;
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    const logoLinkEl = logoMarkEl ? logoMarkEl.closest('.logo') : null;
    if (logoMarkEl && businessName) {
        if (data.theme?.brand_logo) {
            logoMarkEl.classList.add('logo-mark--img');
            logoMarkEl.innerHTML = '';
            const img = document.createElement('img');
            img.src = data.theme.brand_logo;
            img.alt = businessName;
            img.className = 'logo-mark-image';
            logoMarkEl.appendChild(img);
            if (logoLinkEl) logoLinkEl.classList.add('logo--image-only');
            if (navBusinessNameEl) navBusinessNameEl.setAttribute('aria-hidden', 'true');
        } else {
            logoMarkEl.classList.remove('logo-mark--img');
            logoMarkEl.textContent = businessName.charAt(0).toUpperCase();
            if (logoLinkEl) logoLinkEl.classList.remove('logo--image-only');
            if (navBusinessNameEl) {
                navBusinessNameEl.setAttribute('aria-hidden', 'false');
                navBusinessNameEl.textContent = businessName;
            }
        }
    }

    if (typeof applyStaticTranslations === 'function') applyStaticTranslations();
    const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const sectionPl = document.getElementById('privacy-section-pl');
    const sectionEn = document.getElementById('privacy-section-en');
    if (sectionPl && sectionEn) {
        if (lang === 'en') {
            sectionPl.style.display = 'none';
            sectionEn.style.display = 'block';
        } else {
            sectionPl.style.display = 'block';
            sectionEn.style.display = 'none';
        }
    }
    if (typeof applyTheme === 'function') {
        applyTheme(data);
    } else if (data.theme?.brand_color) {
        document.documentElement.style.setProperty('--primary', data.theme.brand_color);
    }
    populatePrivacyPolicy(data);
    if (typeof initMobileMenu === 'function') initMobileMenu();
}

// Run as soon as script loads (before init, before any API call). Script is at end of body so DOM is ready.
var privacyPageHadCachedData = false;
if (typeof getCachedFromStorage === 'function') {
    var stored = getCachedFromStorage();
    if (stored) {
        privacyPageHadCachedData = true;
        applyDataToPrivacyPage(stored);
        if (typeof hideLoadingScreen === 'function') hideLoadingScreen();
    }
}

// Initialize privacy page (fetch fresh data, then update UI)
async function initPrivacyPage() {
    try {
        if (!privacyPageHadCachedData) {
            if (typeof applyLoadingScreenTranslations === 'function') applyLoadingScreenTranslations();
        }

        // Fetch fresh data and update (or keep showing cache if fetch fails)
        let data;
        if (typeof fetchData === 'function') {
            try {
                data = await fetchData();
            } catch (error) {
                console.error('Error fetching data on privacy page:', error);
                if (privacyPageHadCachedData) return; // Already showing cached data
                data = getFallbackPrivacyData();
            }
        } else {
            try {
                const response = await fetch('mock-api.json');
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                data = await response.json();
            } catch (error) {
                console.error('Error fetching mock data:', error);
                data = getFallbackPrivacyData();
            }
        }

        applyDataToPrivacyPage(data);
        if (typeof hideLoadingScreen === 'function') hideLoadingScreen();
    } catch (error) {
        console.error('Error initializing privacy page:', error);
        if (typeof hideLoadingScreen === 'function') hideLoadingScreen();
    }
}

function getFallbackPrivacyData() {
    const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
    const t = (typeof TRANSLATIONS === 'object' && TRANSLATIONS[lang]) ? TRANSLATIONS[lang] : { brandPlaceholder: 'Business Name' };
    const brandPlaceholder = t.brandPlaceholder || 'Business Name';
    return {
        hero: { business_name: brandPlaceholder },
        contact: { email: '', address: '' },
        policy: {
            website_address: window.location?.origin || '',
            business_name: brandPlaceholder,
            city_country: '',
            email: ''
        },
        theme: { brand_color: '', brand_logo: '' }
    };
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrivacyPage);
} else {
    initPrivacyPage();
}
