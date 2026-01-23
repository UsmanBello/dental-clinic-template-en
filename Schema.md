Section          | Key                  | Value                                                    | Order
-----------------|----------------------|----------------------------------------------------------|-------
Hero             | business_name        | BrightSmile Dental Care                                  | 1
Hero             | tagline              | Modern Dentistry for Confident Smiles                    | 2
Hero             | hero_image           | https://images.unsplash.com/photo-1606811971618...       | 3
Contact          | phone                | (555) 347-8921                                           | 1
Contact          | email                | info@brightsmiledentalcare.com                           | 2
Contact          | address              | 2458 Maple Avenue, Suite 310, San Diego, CA 92103        | 3
About            | description          | We provide quality dental care in a comfortable...       | 1
About            | years_experience     | 18                                                       | 2
About            | image                | https://images.unsplash.com/photo-1580281657521...       | 3
Services         | service_name         | Dental Exam & Cleaning                                   | 1
Services         | service_description  | Full oral health evaluation including X-rays...          | 1
Services         | service_price        | $120                                                     | 1
Services         | service_name         | Teeth Whitening                                          | 2
Services         | service_description  | Professional whitening treatment...                      | 2
Services         | service_price        | $450                                                     | 2
Services         | service_name         | Dental Implants                                          | 3
Services         | service_description  | Permanent tooth replacement solution...                  | 3
Services         | service_price        | $3,500+                                                  | 3
Hours            | monday               | 8:00 AM - 5:00 PM                                        | 1
Hours            | tuesday              | 8:00 AM - 5:00 PM                                        | 2
Hours            | wednesday            | 7:00 AM - 6:00 PM                                        | 3
Hours            | thursday             | 8:00 AM - 3:00 PM                                        | 4
Hours            | friday               | 8:00 AM - 3:00 PM                                        | 5
Hours            | saturday             | Closed (Emergency only)                                  | 6
Hours            | sunday               | Closed                                                   | 7
Social           | facebook             | https://www.facebook.com/brightsmiledentalcare           | 1
Social           | instagram            | https://www.instagram.com/brightsmiledentalcare          | 2



interface ApiResponse {
  hero: {
    business_name: string;
    tagline: string;
    hero_image: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  about: {
    description: string;
    years_experience: string;
    image: string;
  };
  services: Array<{
    name: string;
    description: string;
    price: string;
  }>;
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
   social: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}