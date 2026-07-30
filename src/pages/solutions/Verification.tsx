import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2 } from 'lucide-react';

export default function Verification() {
  return (
    <ServiceTemplate
      badge={"GOOGLE BUSINESS VERIFICATION"}
      title={"Verify Your Business and Build a Trusted Presence on Google"}
      description={`A verified Google Business Profile is essential for appearing in Google Search and Google Maps while building trust with potential customers. Without verification, your business profile may have limited visibility and functionality.\n\nAt TOFU, we guide businesses through Google's verification process, helping ensure that profiles are properly prepared and submitted according to Google's requirements.`}
      whyMattersTitle={"Why Google Business Verification Matters"}
      whyMattersDesc={`Verification confirms to Google that your business is legitimate and authorized to manage its Business Profile.\n\nA verified profile allows you to:\n\n* Display your business on Google Search\n* Appear on Google Maps\n* Manage your business information\n* Respond to customer reviews\n* Publish updates and posts\n* Add products and services\n* Access performance insights\n* Build customer trust\n\nVerification is one of the most important steps in establishing your online business presence.`}
      challenges={["Difficulty completing verification", "Confusion about Google's verification methods", "Missing business documentation", "Delayed verification requests", "Verification failures", "Incorrect business information", "Duplicate business profiles", "Limited understanding of Google's policies"]}
      solutionsTitle={"Our Google Business Verification Services"}
      solutions={[
        { title: "Verification Preparation", desc: "Review your Business Profile to ensure all essential information is complete and accurate before beginning verification." },
        { title: "Business Information Review", desc: "Verify that your business name, address, phone number, website, categories, and operating hours meet Google's guidelines." },
        { title: "Verification Guidance", desc: "Provide step-by-step assistance throughout the verification process based on the methods made available by Google." },
        { title: "Duplicate Profile Review", desc: "Help identify duplicate or conflicting profiles that may interfere with successful verification." },
        { title: "Compliance Review", desc: "Evaluate your profile against Google's Business Profile policies to reduce common issues during verification." },
        { title: "Verification Support", desc: "Provide guidance if additional information or follow-up actions are requested during the verification process." }
      ]}
      benefits={["Increase confidence in the verification process", "Reduce common setup mistakes", "Ensure accurate business information", "Improve profile readiness", "Build customer trust", "Unlock Google Business Profile features", "Prepare for future optimization", "Establish a strong local presence"]}
      targetAudienceTitle={"Who Is This Service For?"}
      targetAudience={["Newly established businesses", "Local service providers", "Retail stores", "Restaurants & cafés", "Healthcare providers", "Educational institutions", "Law firms", "Real estate agencies", "Hotels", "Professional service firms", "Businesses opening new locations"]}
      process={[
        { title: "1. Business Assessment", desc: "Review your business details and existing Google Business Profile." },
        { title: "2. Profile Preparation", desc: "Ensure your profile is complete, accurate, and aligned with Google's requirements." },
        { title: "3. Verification Guidance", desc: "Assist you through the available verification process provided by Google." },
        { title: "4. Issue Resolution", desc: "Help identify and address common issues that may delay or affect verification." },
        { title: "5. Confirmation & Review", desc: "Review your verified profile and recommend next steps for optimization and ongoing management." }
      ]}
      whyChooseUs={[
        { title: "Best-Practice Guidance", desc: "We help prepare your profile according to Google's published requirements and recommended practices." },
        { title: "Accurate Business Information", desc: "We ensure your business details are complete, consistent, and professionally presented." },
        { title: "Personalized Support", desc: "Every business is different, and we provide guidance based on your specific situation." },
        { title: "Foundation for Long-Term Growth", desc: "Verification is just the beginning—we also help optimize, manage, and grow your Google Business Profile over time." },
        { title: "Complete Digital Business Support", desc: "Beyond Google Business, TOFU can support your website, branding, SEO, automation, and broader digital growth strategy." }
      ]}
      faqs={[
        { q: "Is verification guaranteed?", a: "No. Verification decisions are made solely by Google. While we help prepare your profile and guide you through the process, the final approval is determined by Google." },
        { q: "What verification methods are available?", a: "Google may offer different verification methods depending on your business, such as video verification, phone, email, or other options. The available method is determined by Google." },
        { q: "Can you help if my verification fails?", a: "Yes. We can review your profile, identify possible issues, and provide guidance on the next steps." },
        { q: "Do I need a physical business location?", a: "Not always. Some service-area businesses may be eligible for a Business Profile without displaying a public address, depending on Google's policies." },
        { q: "What should I do after verification?", a: "After verification, we recommend optimizing your profile, adding photos, managing reviews, and implementing a local SEO strategy to maximize visibility." }
      ]}
      relatedServices={["Google Business Profile Setup", "Google Business Optimization", "Google Business Management", "Google Maps SEO", "Local SEO Services"]}
      ctaTitle={"Take the Next Step Toward a Trusted Online Presence"}
      ctaDesc={"Verification is a key milestone in establishing your business on Google. Let TOFU help you prepare your profile, navigate the verification process, and build a strong foundation for long-term local growth."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Verification Readiness Checklist</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Accurate Business Name", "Correct Business Category", "Complete Address or Service Area", "Valid Phone Number",
                "Official Website (if available)", "Business Hours", "Business Photos", "Consistent Business Information",
                "Compliance with Google Business Profile Policies", "Ready for Google's Available Verification Method"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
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
