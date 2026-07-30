import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { Map, Layers, RefreshCcw, ShieldCheck, CheckCircle2, Building, LineChart, Users } from 'lucide-react';

export default function MultiLocation() {
  return (
    <ServiceTemplate
      badge={"MULTI-LOCATION MANAGEMENT"}
      title={"Consistent, Professional Local Presence Across All Your Business Locations"}
      description={`Managing multiple business locations requires a coordinated approach to ensure consistent branding, accurate information, and strong local visibility for every branch or store.\n\nAt TOFU, we help growing businesses, franchises, and regional companies manage multiple Google Business Profiles efficiently. We establish unified strategies that protect your brand identity while maximizing local search performance for each individual location.`}
      whyMattersTitle={"Why Multi-Location Management Matters"}
      whyMattersDesc={`When a business operates in multiple locations, managing its digital presence becomes significantly more complex.\n\nA coordinated multi-location strategy helps you:\n\n* Maintain consistent brand information\n* Avoid duplicate or conflicting profiles\n* Improve local visibility for every branch\n* Streamline profile management\n* Monitor reviews across all locations\n* Present a professional image\n* Improve customer experience\n* Support regional business growth\n\nInconsistent business information across multiple locations can confuse customers and weaken your overall local search presence.`}
      challenges={["Inconsistent business information", "Unverified branch profiles", "Duplicate business listings", "Poor visibility for specific locations", "Time-consuming profile management", "Difficulty tracking performance across locations", "Inconsistent customer reviews", "Lack of a unified digital strategy"]}
      solutionsTitle={"Our Multi-Location Management Services"}
      solutions={[
        { title: "Profile Consolidation & Audit", desc: "Review all existing Google Business Profiles, identify duplicates, and ensure every location is properly verified and organized." },
        { title: "Brand Consistency Review", desc: "Help ensure business names, logos, branding, descriptions, and categories remain consistent across all locations." },
        { title: "Location-Specific Optimization", desc: "Optimize each location's profile with accurate contact information, service areas, and local relevance." },
        { title: "Centralized Review Management", desc: "Develop a coordinated approach to monitoring and responding to customer reviews across all branches." },
        { title: "Multi-Location Strategy", desc: "Establish guidelines and best practices for adding new locations, managing updates, and maintaining profile health." },
        { title: "Performance Reporting", desc: "Monitor visibility, customer engagement, and profile performance at both the organizational and individual location levels." }
      ]}
      benefits={["Protect your brand identity", "Improve local visibility for every location", "Streamline profile updates", "Strengthen online credibility", "Enhance customer experience", "Reduce administrative time", "Identify growth opportunities", "Support future expansion"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Regional Businesses", "Franchises", "Retail Chains", "Restaurant Groups", "Healthcare Networks", "Educational Institutions", "Banking & Finance Branches", "Real Estate Agencies", "Multi-Office Law Firms", "Automotive Groups", "Growing Service Providers"]}
      process={[
        { title: "1. Multi-Location Audit", desc: "Identify and evaluate all existing profiles, locations, and potential inconsistencies." },
        { title: "2. Consolidation & Organization", desc: "Help organize profiles, address duplicates, and verify missing locations." },
        { title: "3. Standardization", desc: "Establish consistent business information, branding, and profile structures across the organization." },
        { title: "4. Optimization", desc: "Optimize each individual location for local search visibility and customer engagement." },
        { title: "5. Ongoing Management", desc: "Provide continuous monitoring, updates, and reporting for all locations." }
      ]}
      whyChooseUs={[
        { title: "Scalable Solutions", desc: "We build strategies that accommodate your current locations and support future growth." },
        { title: "Brand Protection", desc: "We help ensure your brand is represented professionally and consistently across all local markets." },
        { title: "Coordinated Support", desc: "We manage the complexity of multi-location profiles so you can focus on your business operations." },
        { title: "Comprehensive Reporting", desc: "We provide insights that help you understand performance across your entire network." },
        { title: "Complete Digital Growth Strategy", desc: "Multi-Location Management integrates seamlessly with our website, SEO, branding, and automation services." }
      ]}
      faqs={[
        { q: "How do you manage multiple Google Business Profiles?", a: "We help organize profiles, establish consistent management practices, and ensure updates are applied systematically across all locations." },
        { q: "Can you help add a new location?", a: "Yes. We can guide you through the process of setting up and verifying new business locations." },
        { q: "Do all locations need the same information?", a: "While core branding and categories should remain consistent, location-specific details like address, phone number, operating hours, and service areas must be accurate for each individual profile." },
        { q: "Can you help with duplicate profiles?", a: "Yes. We can help identify and provide guidance on resolving duplicate or unauthorized profiles." },
        { q: "Do you monitor reviews for all locations?", a: "Yes. We can help develop a coordinated review monitoring and response strategy across your entire organization." }
      ]}
      relatedServices={["Google Business Profile Setup", "Google Business Verification", "Google Business Optimization", "Google Business Management", "Google Maps SEO", "Review & Reputation Management", "Local SEO Services"]}
      ctaTitle={"Unify and Strengthen Your Local Presence"}
      ctaDesc={"Managing multiple locations requires consistency, strategy, and continuous attention. Partner with TOFU to streamline your digital presence, protect your brand, and maximize local visibility across all your business locations."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Multi-Location Success Strategy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Audit & Consolidate */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Layers className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Audit & Consolidate</h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">We identify all existing profiles, resolve duplicates, and ensure proper ownership and verification for every location.</p>
              <ul className="space-y-2 mt-auto">
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-blue-500 mr-2 shrink-0 mt-0.5" /> Profile Discovery
                </li>
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-blue-500 mr-2 shrink-0 mt-0.5" /> Duplicate Resolution
                </li>
              </ul>
            </div>
            
            {/* Standardize Brand */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col h-full">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Standardize Brand</h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">We establish consistent business information, branding, and categories across the entire organization.</p>
              <ul className="space-y-2 mt-auto">
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-indigo-500 mr-2 shrink-0 mt-0.5" /> Brand Consistency
                </li>
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-indigo-500 mr-2 shrink-0 mt-0.5" /> Category Alignment
                </li>
              </ul>
            </div>

            {/* Localize Strategy */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col h-full">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Map className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Localize Strategy</h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">We optimize each individual profile for its specific local market, ensuring accurate details and local relevance.</p>
              <ul className="space-y-2 mt-auto">
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-purple-500 mr-2 shrink-0 mt-0.5" /> Local Optimization
                </li>
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-purple-500 mr-2 shrink-0 mt-0.5" /> Accurate Operations
                </li>
              </ul>
            </div>

            {/* Manage & Grow */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col h-full">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <RefreshCcw className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Manage & Grow</h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">We provide ongoing management, reputation monitoring, and coordinated reporting to support continuous growth.</p>
              <ul className="space-y-2 mt-auto">
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-green-500 mr-2 shrink-0 mt-0.5" /> Ongoing Updates
                </li>
                <li className="flex items-start text-xs text-gray-500">
                  <CheckCircle2 className="w-3 h-3 text-green-500 mr-2 shrink-0 mt-0.5" /> Network Reporting
                </li>
              </ul>
            </div>
          </div>
        </div>
      }
    />
  );
}
