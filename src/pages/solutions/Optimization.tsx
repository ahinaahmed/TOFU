import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2 } from 'lucide-react';

export default function Optimization() {
  return (
    <ServiceTemplate
      badge={"GOOGLE BUSINESS OPTIMIZATION"}
      title={"Optimize Your Google Business Profile to Increase Visibility and Attract More Customers"}
      description={`Creating a Google Business Profile is only the first step. To stand out in local search results and Google Maps, your profile needs continuous optimization. At TOFU, we optimize every aspect of your Google Business Profile to improve visibility, strengthen credibility, and help potential customers choose your business with confidence.\n\nOur optimization strategies are designed to maximize your local presence while supporting long-term business growth.`}
      whyMattersTitle={"Why Google Business Optimization Matters"}
      whyMattersDesc={`A complete and optimized profile performs significantly better than an incomplete one.\n\nProper optimization helps your business:\n\n* Increase visibility in Google Search\n* Improve Google Maps presence\n* Build customer trust\n* Generate more phone calls\n* Increase website visits\n* Encourage customer actions\n* Improve local search performance\n* Support long-term Local SEO\n\nOptimization helps transform your Business Profile from a simple listing into a powerful marketing asset.`}
      challenges={["Low Google Maps visibility", "Incomplete business information", "Poor category selection", "Weak business descriptions", "Missing services and products", "Outdated business hours", "Low customer engagement", "Underperforming business profiles"]}
      solutionsTitle={"Our Google Business Optimization Services"}
      solutions={[
        { title: "Business Information Optimization", desc: "Review and optimize your business name, contact details, operating hours, website, and service areas to ensure accuracy and consistency." },
        { title: "Category Optimization", desc: "Select and refine primary and secondary business categories to improve relevance in local search results." },
        { title: "Business Description Optimization", desc: "Create keyword-aware, customer-focused business descriptions that clearly communicate your expertise and services." },
        { title: "Products & Services Optimization", desc: "Organize and present your products and services in a structured and user-friendly way to help customers quickly understand what you offer." },
        { title: "Photo & Media Optimization", desc: "Guide you in adding high-quality business photos and visual assets that increase customer confidence and profile engagement." },
        { title: "Attributes & Business Features", desc: "Configure relevant business attributes such as accessibility, payment options, service features, and customer amenities where applicable." },
        { title: "Questions & Answers Optimization", desc: "Prepare helpful questions and answers that address common customer inquiries and improve the user experience." },
        { title: "Performance Review", desc: "Analyze your profile to identify strengths, opportunities, and areas for ongoing improvement." }
      ]}
      benefits={["Improve Google Search visibility", "Increase Google Maps exposure", "Build customer trust", "Strengthen local brand presence", "Improve customer engagement", "Support Local SEO performance", "Increase inquiries and leads", "Create a professional online presence"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Newly verified businesses", "Established local businesses", "Restaurants & Cafés", "Healthcare Providers", "Retail Stores", "Educational Institutions", "Real Estate Agencies", "Law Firms", "Beauty & Wellness Businesses", "Hotels & Hospitality", "Professional Service Firms"]}
      process={[
        { title: "1. Business Profile Audit", desc: "Review your existing Google Business Profile to identify opportunities for improvement." },
        { title: "2. Strategy Development", desc: "Create a tailored optimization plan based on your business goals, industry, and competition." },
        { title: "3. Profile Optimization", desc: "Optimize categories, descriptions, services, products, attributes, photos, and other profile elements." },
        { title: "4. Quality Review", desc: "Verify that your profile is accurate, complete, and aligned with Google's best practices." },
        { title: "5. Recommendations & Next Steps", desc: "Provide strategic guidance for ongoing profile management, review generation, and Local SEO improvements." }
      ]}
      whyChooseUs={[
        { title: "Strategic Optimization", desc: "We optimize your profile with both customers and search visibility in mind." },
        { title: "Business-Focused Approach", desc: "Every improvement is designed to support real business growth—not just profile completion." },
        { title: "Long-Term Local Growth", desc: "Our optimization process creates a strong foundation for future Local SEO and Google Maps performance." },
        { title: "Industry-Specific Strategy", desc: "Optimization recommendations are tailored to your business type and target audience." },
        { title: "Complete Digital Growth Partner", desc: "Beyond optimization, TOFU supports websites, branding, Local SEO, automation, and digital business strategy." }
      ]}
      faqs={[
        { q: "How often should my Google Business Profile be optimized?", a: "Your profile should be reviewed regularly to keep business information, services, photos, and customer-facing content up to date." },
        { q: "Can optimization improve my Google Maps ranking?", a: "Optimization can strengthen your profile and improve its relevance, which supports local visibility. However, rankings depend on many factors determined by Google's algorithms." },
        { q: "Do I need professional photos?", a: "High-quality photos are strongly recommended because they help build trust and increase customer engagement." },
        { q: "Can you optimize an existing profile?", a: "Yes. Whether your profile is new or several years old, we can review and optimize it." },
        { q: "What happens after optimization?", a: "We recommend ongoing profile management, review management, and Local SEO to maintain and improve performance over time." }
      ]}
      relatedServices={["Google Business Profile Setup", "Google Business Verification", "Google Business Management", "Google Maps SEO", "Local SEO Services", "Review & Reputation Management"]}
      ctaTitle={"Turn Your Google Business Profile into a Powerful Growth Tool"}
      ctaDesc={"An optimized profile helps customers find your business, trust your brand, and take action. Partner with TOFU to improve your local visibility, strengthen your online presence, and create more opportunities for business growth."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Google Business Optimization Scorecard</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                "Business Information Accuracy", "Primary & Secondary Categories", "Business Description Quality",
                "Services & Products", "Photos & Visual Assets", "Business Attributes", "Questions & Answers",
                "Contact Information", "Website & Appointment Links", "Overall Profile Completeness"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center border border-gray-200">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Profile Health Score Target</span>
              <div className="flex items-baseline">
                <span className="text-5xl font-extrabold text-blue-600">100</span>
                <span className="text-2xl font-bold text-gray-400">/100</span>
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center max-w-md">Our goal is to bring your profile to perfect health for maximum visibility and conversion.</p>
            </div>
          </div>
        </div>
      }
    />
  );
}
