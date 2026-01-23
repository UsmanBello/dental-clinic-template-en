Overview
Create a modern, minimal single-page website for a dental practice. The website should function as a glorified business card with essential information displayed in a clean, professional layout. All content will be dynamically populated from a Google Sheets API.

Technical Requirements
Data Source

API Endpoint: [same endpoint as the one used in the dental-clinic-template, but do not call it yet, and just use the mockResponse for testing]
The API returns JSON data structured by sections (Hero, Contact, About, Services, Hours, Social)
Fetch data on page load and populate all sections dynamically
Handle loading states and potential API errors gracefully

Technology Stack

vanilla JavaScript
vanilla CSS (Do not do inline styles, make ids ANCHOR FOR NAVIGATING TO SECTIONS AND make classnames intuitive and clean)
VANILLA html


Color Palette
Same as the dental-clinic-template. Do not over engineer. 


Page Structure & Sections
1. Hero Section

Full-width header with background image from hero.hero_image
Display hero.business_name as large heading (h1)
Display hero.tagline as subheading
Include a subtle overlay for text readability
Add a "Book Appointment" CTA button that scrolls to contact section

2. About Section

Side-by-side layout (image left, text right on desktop; stacked on mobile)
Display about.image
Show about.description as main text
Highlight about.years_experience as a badge or statistic
Keep it concise - this is not a full "About Us" page

3. Services Section

Grid layout showing 3-5 services (2 columns on desktop, 1 on mobile)
Each service card displays:

service.name as heading
service.description (truncate if too long)
service.price prominently displayed


Cards should have subtle hover effects
Use icons if appropriate (generic dental icons)

4. Hours Section

Simple, scannable table or list format
Display all 7 days with their hours from the hours object
Highlight current day or indicate "Closed" clearly
Mobile-friendly layout

5. Contact Section

Display all contact information clearly:

contact.phone (make it clickable with tel: link)
contact.email (make it clickable with mailto: link)
contact.address (consider adding a Google Maps embed or link)


Include social media icons linking to social.facebook, social.instagram, etc.
Optional: Simple contact form (if you want to add this functionality)

6. Footer

Minimal footer with copyright, business name
Quick links to social media
Optional: "Website powered by [Your Brand]" credit