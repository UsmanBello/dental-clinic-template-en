Section          | Key                  | Value                                                    | Order
-----------------|----------------------|----------------------------------------------------------|-------
Theme            | brand_color          | #0d9488                                                  | 0
Theme            | brand_logo           | https://example.com/logo.png                             | 1
Hero             | business_name        | BrightSmile Dental Care                                  | 1
Hero             | tagline              | Modern Dentistry for Confident Smiles                    | 2
Hero             | hero_image           | https://images.unsplash.com/photo-1606811971618...       | 3
Contact          | title                | Contact Us                                               | 0
Contact          | phone                | (555) 347-8921                                           | 1
Contact          | email                | info@brightsmiledentalcare.com                           | 2
Contact          | address              | 2458 Maple Avenue, Suite 310, San Diego, CA 92103        | 3
About            | description          | We provide quality dental care in a comfortable...       | 1
About            | image                | https://images.unsplash.com/photo-1580281657521...       | 3
Services         | title                | Our Services                                             | 0
Services         | service_name         | Dental Exam & Cleaning                                   | 1
Services         | service_name         | Teeth Whitening                                          | 2
Services         | service_name         | Dental Implants                                          | 3
Hours            | title                | Office Hours                                             | 0
Hourse           | Monday  - Thursday   | 8:00 AM - 5:00 PM                                        | 1
Hours            | Friday               | 8:00 AM - 3:00 PM                                        | 2
Hours            | saturday             | Closed (Emergency only)                                  | 3
Hours            | sunday               | Closed                                                   | 4
Social           | facebook             | https://www.facebook.com/brightsmiledentalcare           | 1
Social           | instagram            | https://www.instagram.com/brightsmiledentalcare          | 2



interface ApiResponse {
  theme: {
    brand_color: string;       // hex, e.g. "#0d9488"
    brand_logo?: string;       // optional logo image URL; if set, nav shows logo instead of initial
  };
  hero: {
    business_name: string;
    tagline: string;
    hero_image: string;
  };
  contact: {
    title: string;
    phone: string;
    email: string;
    address: string;
  };
  about: {
    title: string
    description: string;
    image: string;
  };
  services: {
    title: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  hours: {
    title: string;
    items: Array<{
      days: string;
      time: string;
    }>;
  };
  policy: {
    website_address: string; // [adres strony]
    business_name: string; // [nazwa firmy / imię i nazwisko]
    city_country: string; // [miasto/kraj]
    email: string; // [adres e-mail]
  };
}



