import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, TrendingUp, Users, MapPin, MousePointer, PhoneCall, ArrowRight, Eye, Star } from 'lucide-react';

export default function Management() {
  return (
    <ServiceTemplate
      badge={"GOOGLE BUSINESS MANAGEMENT"}
      title={"Keep Your Google Business Profile Active, Accurate, and Optimized"}
      description={`A Google Business Profile is not a one-time setup—it requires continuous updates, monitoring, and optimization to remain effective. At TOFU, we provide ongoing Google Business Management services that help businesses maintain an accurate, engaging, and high-performing presence on Google Search and Google Maps.\n\nFrom updating business information to monitoring profile performance and customer interactions, we help ensure your business stays visible, trustworthy, and competitive.`}
      whyMattersTitle={"Why Ongoing Management Matters"}
      whyMattersDesc={`Your business changes over time—and your Google Business Profile should reflect those changes.\n\nRegular management helps you:\n\n* Keep business information up to date\n* Maintain customer trust\n* Improve profile engagement\n* Support local search visibility\n* Publish fresh business updates\n* Monitor profile performance\n* Respond to customer interactions\n* Stay competitive in local search\n\nAn active profile sends stronger trust signals to both customers and Google.`}
      challenges={["Outdated business information", "Inactive Google Business Profiles", "Missed customer questions", "Unanswered reviews", "Irregular profile updates", "Low customer engagement", "Inconsistent business information", "Lack of time to manage their profile"]}
      solutionsTitle={"Our Google Business Management Services"}
      solutions={[
        { title: "Business Information Updates", desc: "Keep your address, phone number, website, operating hours, services, and business details accurate and current." },
        { title: "Products & Services Management", desc: "Regularly update products, services, pricing (if applicable), and descriptions to reflect your latest offerings." },
        { title: "Business Posts", desc: "Publish professional business updates, announcements, promotions, events, and company news to keep your profile active." },
        { title: "Photo & Media Updates", desc: "Help maintain a fresh, professional visual presence by adding and organizing business photos." },
        { title: "Review Monitoring", desc: "Monitor customer reviews and provide guidance for timely, professional responses." },
        { title: "Questions & Answers Monitoring", desc: "Track customer questions and help ensure accurate, helpful responses are available." },
        { title: "Performance Monitoring", desc: "Review Google Business Profile Insights to understand customer interactions, profile visibility, and engagement trends." },
        { title: "Continuous Optimization", desc: "Identify opportunities to improve profile completeness, customer experience, and local visibility over time." }
      ]}
      benefits={["Keep your profile accurate", "Increase customer confidence", "Maintain an active business presence", "Improve profile engagement", "Strengthen local visibility", "Save valuable time", "Support long-term Local SEO", "Ensure consistent business communication"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Local Businesses", "Restaurants & Cafés", "Retail Stores", "Healthcare Providers", "Educational Institutions", "Hotels & Hospitality", "Law Firms", "Real Estate Agencies", "Service-Based Businesses", "Multi-Location Companies", "Growing Organizations"]}
      process={[
        { title: "1. Initial Profile Audit", desc: "Evaluate your current profile and identify management priorities." },
        { title: "2. Monthly Management Plan", desc: "Create a customized schedule based on your business needs." },
        { title: "3. Ongoing Updates", desc: "Regularly update business information, products, services, and business posts." },
        { title: "4. Monitoring & Reporting", desc: "Monitor profile performance and provide actionable recommendations through regular reports." },
        { title: "5. Continuous Improvement", desc: "Refine and optimize your profile based on customer engagement, business changes, and new opportunities." }
      ]}
      whyChooseUs={[
        { title: "Proactive Management", desc: "We don't just react to changes—we help your business stay ahead with consistent updates and optimization." },
        { title: "Business-Focused Support", desc: "Every update is aligned with your business goals and customer experience." },
        { title: "Consistent Local Presence", desc: "We help ensure your business information remains accurate and professional across your Google Business Profile." },
        { title: "Data-Driven Decisions", desc: "We monitor performance and recommend improvements based on real profile insights." },
        { title: "Long-Term Growth Partnership", desc: "Our goal is to help your business grow sustainably through continuous management and optimization." }
      ]}
      faqs={[
        { q: "How often is my profile managed?", a: "Management frequency depends on your selected service plan and your business requirements. We tailor our approach based on your needs." },
        { q: "Can you update business hours and contact information?", a: "Yes. We can update your profile whenever your business information changes." },
        { q: "Will you monitor customer reviews?", a: "Yes. We monitor reviews and provide guidance or assistance with professional responses as part of applicable management plans." },
        { q: "Do you provide monthly reports?", a: "Yes. Our management service can include regular performance reports and optimization recommendations." },
        { q: "Is this a one-time service?", a: "No. Google Business Management is designed as an ongoing service to keep your profile accurate, active, and effective over time." }
      ]}
      relatedServices={["Google Business Profile Setup", "Google Business Verification", "Google Business Optimization", "Google Maps SEO", "Review & Reputation Management", "Local SEO Services"]}
      ctaTitle={"Keep Your Google Business Profile Working for Your Business Every Day"}
      ctaDesc={"A well-managed Google Business Profile builds trust, improves visibility, and helps attract more local customers. Let TOFU handle the ongoing management so you can focus on running your business with confidence."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Monthly Management Dashboard</h2>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 bg-gray-50 border-r border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Monthly Activities</h3>
                <ul className="space-y-4">
                  {[
                    "Business Information Updated", "New Business Posts Published", "Products & Services Reviewed",
                    "Photos Added & Optimized", "Reviews Monitored", "Customer Questions Reviewed",
                    "Performance Insights Analyzed", "Optimization Recommendations Provided"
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
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-600" /> Monthly KPI Snapshot
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <Eye className="w-4 h-4 mr-2" /> Profile Views
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Tracked</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <MapPin className="w-4 h-4 mr-2" /> Maps Appearances
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Tracked</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <MousePointer className="w-4 h-4 mr-2" /> Website Clicks
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Tracked</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <PhoneCall className="w-4 h-4 mr-2" /> Phone Calls
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Tracked</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <ArrowRight className="w-4 h-4 mr-2" /> Direction Requests
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Tracked</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center text-gray-500 mb-2">
                      <Star className="w-4 h-4 mr-2" /> Review Growth
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Tracked</div>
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
