import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { Target, Search, CheckCircle2, TrendingUp, Map, Globe, Shield, Activity } from 'lucide-react';

export default function LocalSEO() {
  return (
    <ServiceTemplate
      badge={"LOCAL SEO SERVICES"}
      title={"Help Local Customers Find Your Business Where It Matters Most"}
      description={`When people search for products or services in their area, they expect relevant local businesses to appear instantly. Local SEO helps your business become more visible in local search results, attract qualified customers, and strengthen your online presence across Google Search, Google Maps, and your website.\n\nAt TOFU, we develop strategic Local SEO solutions designed to improve discoverability, increase customer engagement, and support sustainable business growth.`}
      whyMattersTitle={"Why Local SEO Matters"}
      whyMattersDesc={`Today's customers search before they buy.\n\nIf your business isn't visible when customers search locally, you're losing valuable opportunities.\n\nA strong Local SEO strategy helps you:\n\n* Improve local search visibility\n* Reach nearby customers\n* Increase qualified leads\n* Strengthen brand credibility\n* Generate more website traffic\n* Increase phone calls\n* Drive more store visits\n* Build long-term business growth\n\nLocal SEO connects your business with customers who are actively looking for your products or services.`}
      challenges={["Low local search visibility", "Poor Google rankings", "Inconsistent business information", "Weak website optimization", "Limited local content", "Few customer reviews", "Low website traffic", "Strong local competition"]}
      solutionsTitle={"Our Local SEO Services"}
      solutions={[
        { title: "Local SEO Audit", desc: "Evaluate your current local search performance, website health, and Google Business Profile to identify growth opportunities." },
        { title: "Local Keyword Research", desc: "Identify the search terms your ideal customers use and develop a strategy around high-intent local keywords." },
        { title: "On-Page Local SEO", desc: "Optimize website pages, headings, meta information, content, internal linking, and local relevance." },
        { title: "Google Business Integration", desc: "Align your Google Business Profile with your website to strengthen local search signals." },
        { title: "Local Content Strategy", desc: "Develop location-focused content that helps customers find your business through relevant searches." },
        { title: "Citation & Business Listing Review", desc: "Review your business information across online directories to improve consistency and trust." },
        { title: "Technical SEO Review", desc: "Assess website performance, mobile usability, indexing, crawlability, structured data, and other technical SEO factors." },
        { title: "Performance Monitoring", desc: "Track local search performance and provide recommendations for continuous improvement." }
      ]}
      benefits={["Improve local search visibility", "Attract more qualified customers", "Increase website traffic", "Generate more inquiries", "Build stronger local authority", "Strengthen customer trust", "Support long-term growth", "Improve digital marketing performance"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Restaurants & Cafés", "Retail Businesses", "Healthcare Providers", "Educational Institutions", "Law Firms", "Real Estate Agencies", "Hotels", "Construction Companies", "Automotive Businesses", "Professional Service Firms", "Multi-Location Businesses", "Growing Local Brands"]}
      process={[
        { title: "1. Discovery & Audit", desc: "Understand your business, target market, competitors, and current online presence." },
        { title: "2. Strategy Development", desc: "Build a customized Local SEO roadmap based on your business objectives and market opportunities." },
        { title: "3. Implementation", desc: "Optimize your website, Google Business Profile, and supporting local SEO elements." },
        { title: "4. Monitoring & Reporting", desc: "Measure performance, analyze trends, and identify opportunities for improvement." },
        { title: "5. Continuous Optimization", desc: "Refine your strategy to adapt to business growth, customer behavior, and search engine updates." }
      ]}
      whyChooseUs={[
        { title: "Business-First SEO Strategy", desc: "We focus on generating meaningful business outcomes—not just improving rankings." },
        { title: "Ethical SEO Practices", desc: "Our optimization strategies follow Google's best practices and emphasize sustainable, long-term growth." },
        { title: "Data-Driven Decisions", desc: "We use analytics and performance insights to guide optimization and measure success." },
        { title: "Integrated Digital Strategy", desc: "Local SEO works alongside your website, Google Business Profile, branding, and marketing to create a complete growth ecosystem." },
        { title: "Long-Term Partnership", desc: "We continuously support your business as your market evolves and new opportunities emerge." }
      ]}
      faqs={[
        { q: "How long does Local SEO take?", a: "Local SEO is an ongoing strategy. Results vary depending on your industry, competition, website, and current online presence." },
        { q: "Can you guarantee first-page rankings?", a: "No. Search rankings are determined by search engines and cannot be guaranteed. We focus on implementing best practices that improve visibility and business performance over time." },
        { q: "Do I need a Google Business Profile?", a: "Yes. A well-managed Google Business Profile is an important component of an effective Local SEO strategy." },
        { q: "Is Local SEO different from traditional SEO?", a: "Yes. Local SEO focuses on improving visibility for location-based searches, while traditional SEO often targets broader national or global search queries." },
        { q: "Will you optimize my website as part of Local SEO?", a: "Yes. When appropriate, we provide recommendations and optimizations that strengthen your website's local search performance." }
      ]}
      relatedServices={["Google Maps SEO", "Google Business Optimization", "Google Business Management", "Website Development", "Review & Reputation Management"]}
      ctaTitle={"Grow Your Business Through Local Search"}
      ctaDesc={"Customers are already searching for businesses like yours. Let TOFU help you improve your local visibility, attract qualified customers, and build a stronger digital presence through a strategic Local SEO approach."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Local Growth Framework</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Foundation */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-t-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="w-5 h-5 text-blue-500 mr-2" /> Foundation
              </h3>
              <ul className="space-y-3">
                {["Google Business Profile", "Website Optimization", "Technical SEO", "Local Citations"].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gray-400 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Visibility */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-t-4 border-indigo-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Search className="w-5 h-5 text-indigo-500 mr-2" /> Visibility
              </h3>
              <ul className="space-y-3">
                {["Local Keyword Strategy", "Google Maps Presence", "Location Pages", "Structured Data"].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gray-400 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Authority */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-t-4 border-purple-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Activity className="w-5 h-5 text-purple-500 mr-2" /> Authority
              </h3>
              <ul className="space-y-3">
                {["Customer Reviews", "High-Quality Content", "Brand Consistency", "Local Trust Signals"].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gray-400 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-t-4 border-green-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 text-green-500 mr-2" /> Growth
              </h3>
              <ul className="space-y-3">
                {["Performance Monitoring", "Monthly Reporting", "Continuous Optimization", "Business Expansion Strategy"].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-gray-400 mr-2 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      }
    />
  );
}
