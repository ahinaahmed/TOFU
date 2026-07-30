import React from 'react';
import { 
  UserPlus, 
  ShieldCheck, 
  Sliders, 
  ClipboardList, 
  MapPin, 
  Star, 
  ShieldAlert, 
  Search, 
  Building2 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function GoogleBusinessSolutions() {
  return (
    <ServiceTemplate
      badge={"GOOGLE BUSINESS SOLUTIONS"}
      title={"Grow Your Local Business with Professional Google Business Solutions"}
      description={`Your customers are searching on Google every day. If your business isn't visible in local search results or Google Maps, you're missing valuable opportunities. TOFU helps businesses establish, optimize, and grow their online presence through professional Google Business Solutions that improve visibility, build trust, and attract more local customers.\n\nWhether you're launching a new business, managing multiple locations, or looking to increase local leads, our solutions are designed to help you succeed.`}
      whyMattersTitle={"Why Google Business Matters"}
      whyMattersDesc={`When customers search for products or services near them, Google is often the first place they look.\n\nA professionally managed Google Business Profile helps your business:\n\n* Appear in Google Search\n* Rank higher on Google Maps\n* Build customer trust\n* Generate phone calls\n* Increase website traffic\n* Drive store visits\n* Collect customer reviews\n* Improve local visibility\n\nGoogle Business is no longer optional—it's an essential part of every modern business strategy.`}
      challenges={["No Google Business Profile", "Verification issues", "Suspended profiles", "Low visibility on Google Maps", "Poor local rankings", "Few customer reviews", "Outdated business information", "Negative online reputation", "Managing multiple locations", "Inconsistent business information across the web"]}
      solutionsTitle={"Our Google Business Solutions"}
      solutions={[
        { title: "Google Business Profile Setup", desc: "Create and configure a professional Google Business Profile that accurately represents your business.", link: "/solutions/google-business/profile-setup", icon: UserPlus, color: "text-blue-600 bg-blue-50 border-blue-100" },
        { title: "Google Business Verification", desc: "Assistance with verifying your business so it becomes visible on Google Search and Maps.", link: "/solutions/google-business/verification", icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
        { title: "Google Business Optimization", desc: "Optimize your profile with the right categories, descriptions, services, products, photos, and business information.", link: "/solutions/google-business/optimization", icon: Sliders, color: "text-purple-600 bg-purple-50 border-purple-100" },
        { title: "Google Business Management", desc: "Ongoing profile management, updates, performance monitoring, and business information maintenance.", link: "/solutions/google-business/management", icon: ClipboardList, color: "text-cyan-600 bg-cyan-50 border-cyan-100" },
        { title: "Google Maps SEO", desc: "Improve your visibility in Google Maps and local search results through strategic optimization.", link: "/solutions/google-business/maps-seo", icon: MapPin, color: "text-rose-600 bg-rose-50 border-rose-100" },
        { title: "Review & Reputation Management", desc: "Build trust by managing customer reviews, responding professionally, and strengthening your online reputation.", link: "/solutions/google-business/reputation-management", icon: Star, color: "text-amber-600 bg-amber-50 border-amber-100" },
        { title: "Suspension & Reinstatement Support", desc: "Expert assistance for suspended or restricted Google Business Profiles, helping you navigate the reinstatement process.", link: "/solutions/google-business/suspension-support", icon: ShieldAlert, color: "text-red-600 bg-red-50 border-red-100" },
        { title: "Local SEO Services", desc: "Strengthen your local online presence with strategies that improve rankings, visibility, and customer reach.", link: "/solutions/google-business/local-seo", icon: Search, color: "text-sky-600 bg-sky-50 border-sky-100" },
        { title: "Multi-Location Business Management", desc: "Manage multiple business locations consistently while maintaining brand standards and local visibility.", link: "/solutions/google-business/multi-location-management", icon: Building2, color: "text-indigo-600 bg-indigo-50 border-indigo-100" }
      ]}
      benefits={["Increase local visibility", "Generate more customer inquiries", "Improve Google Maps rankings", "Build customer trust", "Strengthen online reputation", "Increase website traffic", "Drive more phone calls", "Support long-term business growth"]}
      targetAudienceTitle={"Industries We Serve"}
      targetAudience={["Restaurants & Cafés", "Healthcare Providers", "Educational Institutions", "Retail Stores", "Real Estate Agencies", "Law Firms", "Construction Companies", "Hotels & Hospitality", "Beauty Salons & Spas", "Automotive Businesses", "Local Service Providers", "Professional Service Firms"]}
      process={[
        { title: "1. Business Discovery", desc: "Understand your business, goals, and local market." },
        { title: "2. Profile Audit", desc: "Review your existing Google Business Profile or identify setup requirements." },
        { title: "3. Strategy Development", desc: "Develop a customized optimization strategy based on your business and competition." },
        { title: "4. Implementation", desc: "Set up, verify, optimize, or improve your Google Business Profile." },
        { title: "5. Monitoring & Support", desc: "Track performance, update information, and continuously improve your local presence." }
      ]}
      whyChooseUs={[
        { title: "Local Search Expertise", desc: "We understand how customers search for businesses on Google and Google Maps." },
        { title: "Business-Focused Strategy", desc: "Every optimization is designed to increase visibility, credibility, and customer engagement." },
        { title: "Long-Term Growth", desc: "We focus on sustainable improvements rather than short-term fixes." },
        { title: "Professional Support", desc: "Our team provides guidance throughout setup, optimization, and ongoing management." },
        { title: "Complete Digital Ecosystem", desc: "Your Google Business Profile becomes part of a broader digital growth strategy that can include websites, branding, SEO, automation, and business consulting." }
      ]}
      faqs={[
        { q: "Do I need a physical business location?", a: "Not always. Depending on your business model, service-area businesses may also be eligible for a Google Business Profile." },
        { q: "How long does verification take?", a: "Verification timelines vary depending on Google's available verification methods and review process." },
        { q: "Can you optimize an existing Google Business Profile?", a: "Yes. We can audit, optimize, and improve your current profile to maximize its effectiveness." },
        { q: "Can you help if my profile is suspended?", a: "Yes. We provide professional guidance and support throughout the reinstatement process." },
        { q: "Do you provide ongoing management?", a: "Yes. We offer continuous profile management, updates, monitoring, and optimization services." }
      ]}
      relatedServices={["Website Design", "Website Development", "Local SEO Services", "Branding & Creative Solutions", "Business Consulting", "AI & Automation Solutions"]}
      ctaTitle={"Get Found Where Your Customers Are Searching"}
      ctaDesc={"A professionally managed Google Business Profile helps customers discover, trust, and choose your business. Partner with TOFU to improve your local visibility, strengthen your reputation, and grow your business through Google Search and Google Maps."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Google Business Success Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">1</div>
                <div><h3 className="font-semibold text-gray-900">Establish Your Presence</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">2</div>
                <div><h3 className="font-semibold text-gray-900">Verify Your Business</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">3</div>
                <div><h3 className="font-semibold text-gray-900">Optimize for Local Search</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">4</div>
                <div><h3 className="font-semibold text-gray-900">Build Customer Trust</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">5</div>
                <div><h3 className="font-semibold text-gray-900">Improve Google Maps Visibility</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">6</div>
                <div><h3 className="font-semibold text-gray-900">Generate Reviews</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">7</div>
                <div><h3 className="font-semibold text-gray-900">Monitor Performance</h3></div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4 shrink-0">8</div>
                <div><h3 className="font-semibold text-gray-900">Scale Across Multiple Locations</h3></div>
              </div>
            </div>
            <p className="mt-8 text-gray-600 text-center">At TOFU, we provide an end-to-end local business growth strategy to help your business dominate local search.</p>
          </div>
        </div>
      }
    />
  );
}
