import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2 } from 'lucide-react';

export default function ProfileSetup() {
  return (
    <ServiceTemplate
      badge={"GOOGLE BUSINESS PROFILE SETUP"}
      title={"Launch Your Business on Google with a Professional Business Profile"}
      description={`Your Google Business Profile is the foundation of your local online presence. It helps customers discover your business on Google Search and Google Maps, making it easier for them to contact you, visit your location, or learn about your services.\n\nAt TOFU, we professionally set up Google Business Profiles that are accurate, optimized, and ready to support your long-term business growth.`}
      whyMattersTitle={"Why Google Business Profile Setup Matters"}
      whyMattersDesc={`When people search for products or services nearby, Google Business Profiles appear before most websites.\n\nA properly configured profile helps your business:\n\n* Appear on Google Search\n* Show up on Google Maps\n* Build customer trust\n* Receive phone calls\n* Generate website visits\n* Increase local visibility\n* Display accurate business information\n* Create a professional online presence\n\nFor many customers, your Google Business Profile is the first impression of your business.`}
      challenges={["No Google Business Profile", "Incorrect business information", "Missing business categories", "Incomplete profile setup", "Poor visibility in local search", "Confusing business details", "Unoptimized service listings", "Weak online presence"]}
      solutionsTitle={"What's Included"}
      solutions={[
        { title: "Business Information Setup", desc: "Configure your business name, category, address, phone number, website, and operating hours accurately." },
        { title: "Business Description", desc: "Create a professional business description that clearly communicates your services and value." },
        { title: "Service Configuration", desc: "Organize your services so customers can easily understand what your business offers." },
        { title: "Product Listings (If Applicable)", desc: "Add products with descriptions, pricing (optional), and images where appropriate." },
        { title: "Business Categories", desc: "Select the most relevant primary and secondary categories to improve discoverability." },
        { title: "Contact Information", desc: "Ensure customers can reach you quickly through accurate phone numbers, email, website, and directions." },
        { title: "Photo Recommendations", desc: "Guide you on the best business photos to improve trust and customer engagement." },
        { title: "Initial Profile Optimization", desc: "Apply foundational optimization best practices to improve your business presence from day one." }
      ]}
      benefits={["Improve your online visibility", "Create a trustworthy first impression", "Make it easier for customers to contact you", "Increase Google Search visibility", "Improve Google Maps presence", "Build a stronger digital foundation", "Support future Local SEO efforts", "Prepare your business for long-term growth"]}
      targetAudienceTitle={"Who Is This Service For?"}
      targetAudience={["New Businesses", "Local Service Providers", "Restaurants & Cafés", "Retail Stores", "Medical Clinics", "Educational Institutions", "Real Estate Agencies", "Law Firms", "Beauty Salons", "Hotels", "Corporate Offices", "Professional Service Businesses"]}
      process={[
        { title: "1. Business Consultation", desc: "Understand your business, services, target audience, and goals." },
        { title: "2. Information Collection", desc: "Gather essential business information required for profile creation." },
        { title: "3. Profile Creation", desc: "Create and configure your Google Business Profile according to Google's best practices." },
        { title: "4. Optimization", desc: "Optimize categories, services, descriptions, contact details, and profile structure." },
        { title: "5. Client Review", desc: "Review all information with you before finalizing the setup." },
        { title: "6. Ready for Verification", desc: "Prepare your profile for the verification process and provide guidance on the next steps." }
      ]}
      whyChooseUs={[
        { title: "Professional Setup", desc: "We follow Google's recommended best practices to create a complete and accurate profile." },
        { title: "Business-Focused Approach", desc: "Every profile is built to support your visibility, credibility, and customer growth." },
        { title: "Future-Ready Foundation", desc: "Your profile is prepared for future optimization, Local SEO, review management, and business expansion." },
        { title: "Personalized Guidance", desc: "We help you understand how your Google Business Profile supports your broader digital strategy." },
        { title: "Long-Term Partnership", desc: "TOFU can continue managing, optimizing, and growing your Google Business presence after setup." }
      ]}
      faqs={[
        { q: "Do I need an existing website?", a: "No. A website is recommended but not required to create a Google Business Profile." },
        { q: "Can I update my profile later?", a: "Yes. Your business information can be updated whenever necessary." },
        { q: "Does profile setup include verification?", a: "Profile setup prepares your account for verification. Verification itself depends on Google's available methods and may require a separate verification process." },
        { q: "How long does setup take?", a: "Most profiles can be professionally configured within a short timeframe once all required business information is available." },
        { q: "Can TOFU manage my profile after setup?", a: "Yes. We offer ongoing optimization, management, review monitoring, and Local SEO services." }
      ]}
      relatedServices={["Google Business Verification", "Google Business Optimization", "Google Business Management", "Google Maps SEO", "Local SEO Services"]}
      ctaTitle={"Build a Strong Foundation for Your Local Business"}
      ctaDesc={"Your customers are already searching on Google. Make sure they find the right information, trust your business, and choose you over the competition. Let TOFU create a professional Google Business Profile that supports your long-term success."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Business Setup Checklist</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Business Name Configuration", "Primary & Secondary Categories", "Business Description", "Contact Information",
                "Website Link", "Business Hours", "Service Areas", "Products & Services", "Photos & Logo", "Opening Date",
                "Attributes & Amenities", "Verification Ready"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
}
