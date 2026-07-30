import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, TrendingUp, MapPin, Eye, MousePointer, PhoneCall, Image as ImageIcon, Star } from 'lucide-react';

export default function MapsSEO() {
  return (
    <ServiceTemplate
      badge={"GOOGLE MAPS SEO"}
      title={"Improve Your Local Visibility on Google Search and Google Maps"}
      description={`When customers search for businesses near them, Google Maps is often where they make their decision. A strong presence on Google Maps helps increase visibility, build trust, and generate more calls, website visits, and direction requests.\n\nAt TOFU, we provide strategic Google Maps SEO services that help strengthen your local search presence through profile optimization, local SEO best practices, and ongoing performance improvements.`}
      whyMattersTitle={"Why Google Maps SEO Matters"}
      whyMattersDesc={`Most local customers begin their buying journey with a Google search.\n\nIf your business is difficult to find on Google Maps, you're likely missing valuable opportunities.\n\nGoogle Maps SEO helps businesses:\n\n* Improve local visibility\n* Increase Google Maps exposure\n* Generate more customer inquiries\n* Build stronger local credibility\n* Drive more website visits\n* Increase phone calls\n* Encourage in-store visits\n* Support long-term local growth\n\nGoogle Maps has become one of the most important channels for local customer acquisition.`}
      challenges={["Low Google Maps visibility", "Limited local search exposure", "Incomplete business profiles", "Weak local SEO signals", "Poor business category optimization", "Inconsistent business information", "Low customer engagement", "Difficulty competing in local markets"]}
      solutionsTitle={"Our Google Maps SEO Services"}
      solutions={[
        { title: "Local Visibility Audit", desc: "Analyze your Google Business Profile, local presence, and visibility to identify opportunities for improvement." },
        { title: "Business Profile Optimization", desc: "Strengthen your Google Business Profile by improving completeness, accuracy, and relevance." },
        { title: "Local Keyword Strategy", desc: "Identify relevant local search terms and optimize your profile to better align with how customers search for your products and services." },
        { title: "Category & Service Optimization", desc: "Refine business categories, services, and profile content to improve local relevance." },
        { title: "Local Citation Consistency", desc: "Review the consistency of your business information across major online directories and platforms to support local SEO." },
        { title: "Photo & Content Optimization", desc: "Improve customer engagement with high-quality visuals and regularly updated business content." },
        { title: "Review Strategy", desc: "Develop a strategy to encourage authentic customer reviews and strengthen your online reputation." },
        { title: "Performance Monitoring", desc: "Track profile performance and identify opportunities for ongoing local search improvements." }
      ]}
      benefits={["Improve local search visibility", "Increase Google Maps exposure", "Build customer trust", "Generate more qualified local leads", "Strengthen online credibility", "Improve customer engagement", "Support Local SEO performance", "Create sustainable local growth"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Restaurants & Cafés", "Retail Stores", "Medical Clinics", "Dental Practices", "Law Firms", "Real Estate Agencies", "Hotels", "Educational Institutions", "Beauty Salons & Spas", "Construction Companies", "Local Service Providers", "Multi-Location Businesses"]}
      process={[
        { title: "1. Local SEO Audit", desc: "Evaluate your current local search performance and Google Maps presence." },
        { title: "2. Strategy Development", desc: "Develop a customized Google Maps SEO strategy based on your business, competitors, and target market." },
        { title: "3. Optimization", desc: "Improve your Google Business Profile, local relevance, and supporting local SEO signals." },
        { title: "4. Monitoring", desc: "Track visibility, customer interactions, and profile performance over time." },
        { title: "5. Continuous Improvement", desc: "Provide recommendations and ongoing optimization to strengthen your local presence." }
      ]}
      whyChooseUs={[
        { title: "Local Search Expertise", desc: "We understand how businesses can improve their visibility through Google's local search ecosystem." },
        { title: "Ethical SEO Practices", desc: "We use sustainable optimization techniques that align with Google's guidelines and best practices." },
        { title: "Business-Focused Strategy", desc: "Our recommendations are designed to support real customer engagement and long-term growth." },
        { title: "Data-Driven Optimization", desc: "We monitor performance and make informed recommendations based on measurable insights." },
        { title: "Complete Digital Growth Partner", desc: "Google Maps SEO is integrated with your broader digital strategy, including your website, branding, Local SEO, and marketing efforts." }
      ]}
      faqs={[
        { q: "Can you guarantee a #1 ranking on Google Maps?", a: "No. No agency can legitimately guarantee rankings because Google determines search results using many factors. We focus on implementing best practices that improve your local visibility over time." },
        { q: "How long does Google Maps SEO take?", a: "Results vary depending on your industry, competition, and current profile. Local SEO is an ongoing process rather than a one-time activity." },
        { q: "Is Google Maps SEO different from traditional SEO?", a: "Yes. Google Maps SEO focuses specifically on improving visibility in local search results and Google Maps, while traditional SEO primarily targets website rankings." },
        { q: "Do I need a website?", a: "A website is highly recommended because it supports your overall local SEO strategy, but Google Maps optimization can still provide value on its own." },
        { q: "Do you provide ongoing optimization?", a: "Yes. We offer continuous optimization and management services to help maintain and improve your local search presence." }
      ]}
      relatedServices={["Google Business Optimization", "Google Business Management", "Local SEO Services", "Review & Reputation Management", "Website Design", "Website Development"]}
      ctaTitle={"Help More Local Customers Discover Your Business"}
      ctaDesc={"Your next customer is already searching on Google. Let TOFU strengthen your visibility on Google Search and Google Maps with a strategic, data-driven approach to local SEO that supports long-term business growth."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Local Visibility Dashboard</h2>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 bg-gray-50 border-r border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Visibility Indicators</h3>
                <ul className="space-y-4">
                  {[
                    "Google Search Visibility", "Google Maps Visibility", "Business Profile Completeness",
                    "Category Relevance", "Local Citation Consistency", "Review Rating & Volume",
                    "Customer Engagement", "Profile Health Score"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-600" /> Performance Metrics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <Eye className="w-4 h-4 mr-2" /> Search Impressions
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <MapPin className="w-4 h-4 mr-2" /> Maps Impressions
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <MousePointer className="w-4 h-4 mr-2" /> Website Clicks
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <PhoneCall className="w-4 h-4 mr-2" /> Phone Calls
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <ImageIcon className="w-4 h-4 mr-2" /> Photo Views
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <Star className="w-4 h-4 mr-2" /> Customer Actions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
