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

// Initialize privacy page
async function initPrivacyPage() {
    try {
        // Wait a bit for app.js to load if it's being loaded
        await new Promise(resolve => setTimeout(resolve, 100));

        // Fetch data (using the same fetchData function from app.js if available)
        let data;
        if (typeof fetchData === 'function') {
            data = await fetchData();
        } else {
            // Fallback: fetch from mock API
            try {
                const response = await fetch('mock-api.json');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                data = await response.json();
            } catch (error) {
                console.error('Error fetching mock data:', error);
                // Use fallback data structure, localized placeholder name
                const lang = (typeof LANG === 'string' ? LANG.toLowerCase() : 'pl');
                const t = (typeof TRANSLATIONS === 'object' && TRANSLATIONS[lang])
                    ? TRANSLATIONS[lang]
                    : { brandPlaceholder: 'Business Name' };
                const brandPlaceholder = t.brandPlaceholder || 'Business Name';

                data = {
                    hero: { business_name: brandPlaceholder },
                    contact: { email: '', address: '' },
                    policy: {
                        website_address: window.location?.origin || '',
                        business_name: brandPlaceholder,
                        city_country: '',
                        email: ''
                    },
                    theme: {
                        brand_color: '',
                        brand_logo: ''
                    }
                };
            }
        }

        // Populate navigation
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

        // Apply language-specific labels for nav/CTAs on the privacy page as well
        if (typeof applyStaticTranslations === 'function') {
            applyStaticTranslations();
        }

        // Toggle privacy sections based on global LANG ('pl' | 'en')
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

        // Apply theme (brand color) from fetched data
        if (typeof applyTheme === 'function') {
            applyTheme(data);
        } else if (data.theme?.brand_color) {
            // Fallback: apply theme directly if applyTheme function not available
            document.documentElement.style.setProperty('--primary', data.theme.brand_color);
        }

        // Populate privacy policy
        populatePrivacyPolicy(data);

        // Initialize mobile menu if function exists
        if (typeof initMobileMenu === 'function') {
            initMobileMenu();
        }
    } catch (error) {
        console.error('Error initializing privacy page:', error);
        // Don't show error message, just log it - the page should still display
    }
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrivacyPage);
} else {
    initPrivacyPage();
}
