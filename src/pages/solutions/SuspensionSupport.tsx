import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { AlertCircle, FileText, CheckCircle2, ShieldCheck, Activity, Search } from 'lucide-react';

export default function SuspensionSupport() {
  return (
    <ServiceTemplate
      badge={"SUSPENSION & REINSTATEMENT SUPPORT"}
      title={"Professional Assistance for Suspended Google Business Profiles"}
      description={`A suspended Google Business Profile can significantly affect your online visibility, customer trust, and business operations. If your profile has been suspended or restricted, TOFU provides professional assessment, policy guidance, and reinstatement support to help you navigate Google's review process.\n\nWe identify potential issues, review profile compliance, and assist you throughout the reinstatement journey while following Google's Business Profile guidelines.`}
      whyMattersTitle={"Why Suspension Support Matters"}
      whyMattersDesc={`When a Business Profile is suspended, customers may no longer find your business on Google Search or Google Maps.\n\nThis can lead to:\n\n* Reduced online visibility\n* Loss of customer inquiries\n* Decreased phone calls\n* Fewer website visits\n* Reduced store traffic\n* Lower customer trust\n* Business disruption\n* Missed growth opportunities\n\nA structured approach can help you understand the situation and prepare an appropriate response.`}
      challenges={["Suspended Google Business Profiles", "Soft or hard suspensions", "Profile restrictions", "Policy compliance issues", "Duplicate profile conflicts", "Incorrect business information", "Verification complications", "Reinstatement uncertainty"]}
      solutionsTitle={"Our Suspension & Reinstatement Services"}
      solutions={[
        { title: "Suspension Assessment", desc: "Review your suspended profile to identify possible causes and assess your current situation." },
        { title: "Compliance Audit", desc: "Evaluate your Business Profile against Google's Business Profile policies to identify potential compliance issues." },
        { title: "Business Information Review", desc: "Check your business name, address, phone number, categories, website, and profile details for consistency and accuracy." },
        { title: "Documentation Guidance", desc: "Help you understand what supporting business documentation may be appropriate during the reinstatement process, depending on your situation and Google's requirements." },
        { title: "Reinstatement Guidance", desc: "Assist you in preparing and submitting a reinstatement request in accordance with Google's available processes." },
        { title: "Communication Support", desc: "Provide guidance on responding to requests for additional information or clarification during the review process." },
        { title: "Post-Reinstatement Recommendations", desc: "If your profile is reinstated, we provide recommendations to help reduce the risk of future policy issues and strengthen your ongoing profile management." }
      ]}
      benefits={["Better understand the reason for suspension", "Improve profile compliance", "Reduce common profile errors", "Receive structured guidance", "Prepare stronger reinstatement submissions", "Protect your business presence", "Build a healthier Google Business Profile", "Support long-term profile stability"]}
      targetAudienceTitle={"Who Is This Service For?"}
      targetAudience={["Businesses with suspended Google Business Profiles", "Companies facing verification-related issues", "Multi-location organizations", "Service-area businesses", "Retail stores", "Restaurants", "Healthcare providers", "Professional service firms", "Growing local businesses"]}
      process={[
        { title: "1. Initial Assessment", desc: "Review your suspended profile and gather information about your business." },
        { title: "2. Compliance Review", desc: "Compare your profile against Google's Business Profile policies and identify potential issues." },
        { title: "3. Action Plan", desc: "Develop a customized reinstatement strategy based on your specific circumstances." },
        { title: "4. Submission Support", desc: "Provide guidance throughout the reinstatement request process and any follow-up communication, where applicable." },
        { title: "5. Future Protection", desc: "Recommend best practices for maintaining a compliant and healthy Business Profile after the review process." }
      ]}
      whyChooseUs={[
        { title: "Policy-Aware Guidance", desc: "We work within Google's published Business Profile guidelines and best practices." },
        { title: "Personalized Support", desc: "Every suspension is different. We tailor our recommendations to your specific business situation." },
        { title: "Ethical Approach", desc: "We do not use shortcuts or misleading practices. Our focus is on sustainable, policy-compliant solutions." },
        { title: "Long-Term Business Partnership", desc: "Beyond reinstatement support, we help optimize, manage, and grow your Google Business presence." },
        { title: "Complete Digital Business Solutions", desc: "TOFU supports businesses with websites, branding, Local SEO, Google Business management, automation, and consulting under one roof." }
      ]}
      faqs={[
        { q: "Can you guarantee reinstatement?", a: "No. Only Google can decide whether a suspended Business Profile will be reinstated. We provide professional guidance, compliance reviews, and support throughout the process, but we cannot guarantee outcomes." },
        { q: "Why was my profile suspended?", a: "Suspensions can occur for many reasons, including policy violations, inconsistent business information, verification concerns, or other issues identified by Google. We help review your profile to identify possible causes." },
        { q: "How long does reinstatement take?", a: "Processing times vary depending on Google's review process and the complexity of each case." },
        { q: "Can you help if my profile has been suspended multiple times?", a: "Yes. We can review recurring issues, assess compliance, and recommend improvements to reduce future risks." },
        { q: "What happens after reinstatement?", a: "We recommend ongoing profile optimization, management, and Local SEO to help maintain a healthy and compliant Business Profile." }
      ]}
      relatedServices={["Google Business Verification", "Google Business Optimization", "Google Business Management", "Google Maps SEO", "Local SEO Services", "Review & Reputation Management"]}
      ctaTitle={"Get Professional Support for Your Suspended Business Profile"}
      ctaDesc={"A suspended Google Business Profile doesn't always mean the end of your online presence. With a structured, policy-aware approach, TOFU helps businesses assess their situation, improve compliance, and navigate the reinstatement process with confidence."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Business Profile Compliance Assessment</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Profile Status Review */}
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Search className="w-6 h-6 text-blue-600 mr-2" /> Profile Status Review
              </h3>
              <ul className="space-y-4">
                {[
                  "Business Information Accuracy", "Category Compliance", "Address & Service Area Review",
                  "Website & Contact Information", "Duplicate Profile Check", "Verification Status",
                  "Policy Compliance Review", "Profile Completeness"
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recovery Roadmap */}
            <div className="bg-blue-50/50 p-8 rounded-xl shadow-md border border-blue-100 relative">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Activity className="w-6 h-6 text-blue-600 mr-2" /> Recovery Roadmap
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-200 before:to-transparent">
                {[
                  { step: "Step 1", title: "Assess the Suspension" },
                  { step: "Step 2", title: "Identify Compliance Issues" },
                  { step: "Step 3", title: "Prepare Supporting Information" },
                  { step: "Step 4", title: "Submit the Reinstatement Request" },
                  { step: "Step 5", title: "Monitor the Review Process" },
                  { step: "Step 6", title: "Optimize & Protect the Profile" }
                ].map((item, index) => (
                  <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-blue-100 text-blue-600 font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                      {index + 1}
                    </div>
                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-white p-3 rounded shadow-sm border border-gray-100">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-bold text-gray-900">{item.step}</div>
                      </div>
                      <div className="text-gray-600 text-sm">{item.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
