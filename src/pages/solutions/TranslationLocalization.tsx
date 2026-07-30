import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function TranslationLocalization() {
  const customFramework = (
    <div className="container mx-auto px-4 max-w-7xl mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Localization Framework</h2>
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
            <h3 className="font-bold text-gray-900 mb-2">Understand</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Business Goals<br/>
              Target Audience<br/>
              Industry Terminology<br/>
              Brand Voice
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
            <h3 className="font-bold text-gray-900 mb-2">Translate</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Business Documents<br/>
              Websites & Apps<br/>
              Software & Assets<br/>
              Marketing Content
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
            <h3 className="font-bold text-gray-900 mb-2">Localize</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Linguistic Nuances<br/>
              Cultural Relevance<br/>
              User Experience<br/>
              Market Expectations
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
            <h3 className="font-bold text-gray-900 mb-2">Validate</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Proofreading & QA<br/>
              Quality Assurance<br/>
              Terminology Consistency<br/>
              Client Review
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
            <h3 className="font-bold text-gray-900 mb-2">Launch</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Global Communication<br/>
              International Branding<br/>
              Local Market Engagement<br/>
              Business Growth
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="TRANSLATION & LOCALIZATION SERVICES"
      title="Break Language Barriers. Connect with Global Markets."
      description="Expanding into international markets requires more than direct translation. Your business documents, website, marketing materials, software, and customer communications must be culturally appropriate, linguistically accurate, and locally relevant."
      whyMattersTitle="Why Translation & Localization Matter"
      whyMattersDesc="Global communication requires more than language—it requires cultural understanding. Professional Translation & Localization helps organizations speak their customer's language to build stronger, trusted international relationships."
      challenges={[
        "Poor machine translations",
        "Cultural misunderstandings",
        "Inconsistent terminology",
        "Website translation issues",
        "Incorrect technical translations",
        "Weak multilingual branding",
        "Low customer engagement",
        "Unlocalized marketing campaigns",
        "Translation quality inconsistencies",
        "Communication barriers"
      ]}
      solutions={[
        {
          title: "Business Document Translation",
          desc: "Translate contracts, proposals, reports, manuals, presentations, business plans, invoices, policies, and corporate documents while preserving professional accuracy."
        },
        {
          title: "Website Localization",
          desc: "Adapt websites for international audiences by translating content while considering local language preferences, cultural expectations, SEO, and user experience."
        },
        {
          title: "Software & App Localization",
          desc: "Localize software interfaces, mobile applications, SaaS platforms, dashboards, error messages, onboarding flows, and user documentation."
        },
        {
          title: "Marketing Content Localization",
          desc: "Adapt advertisements, brochures, social media content, email campaigns, landing pages, and promotional materials for local markets."
        },
        {
          title: "Technical Document Translation",
          desc: "Translate user manuals, engineering documentation, product specifications, operating procedures, and technical guides with terminology consistency."
        },
        {
          title: "Legal & Business Documentation",
          desc: "Support professional translation of agreements, contracts, business forms, compliance documents, certificates, and official documentation."
        },
        {
          title: "Multilingual Content Management",
          desc: "Maintain consistent multilingual content across websites, digital platforms, product documentation, knowledge bases, and business communications."
        },
        {
          title: "Proofreading & Linguistic Quality Assurance",
          desc: "Review translated content for grammar, terminology, consistency, readability, cultural relevance, and overall quality before publication."
        }
      ]}
      whatsIncluded={[
        "Translation Assessment",
        "Terminology Management",
        "Localization Strategy",
        "Native Language Review",
        "Proofreading & Editing",
        "Cultural Adaptation",
        "Quality Assurance",
        "Formatting Preservation",
        "Multilingual Content Delivery",
        "Revision Support"
      ]}
      benefits={[
        "Accurate communication",
        "Stronger international branding",
        "Better customer engagement",
        "Improved user experience",
        "Greater cultural relevance",
        "Higher translation consistency",
        "Reduced communication risks",
        "Faster international expansion"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "SaaS Companies",
        "E-commerce Businesses",
        "Technology Companies",
        "Manufacturers",
        "Healthcare Organizations",
        "Educational Institutions",
        "Legal Firms",
        "NGOs",
        "Government Agencies",
        "Global Enterprises"
      ]}
      process={[
        { title: "1. Content Assessment", desc: "Review the source material, business objectives, target audience, industry terminology, and localization requirements." },
        { title: "2. Translation & Localization", desc: "Translate and adapt content while maintaining linguistic accuracy, cultural appropriateness, and brand consistency." },
        { title: "3. Proofreading & Quality Review", desc: "Perform grammar checks, terminology validation, formatting verification, and linguistic quality assurance." },
        { title: "4. Client Review", desc: "Collaborate with your team to review translated content, collect feedback, and make refinements where necessary." },
        { title: "5. Final Delivery", desc: "Deliver professionally localized content ready for publication, distribution, or implementation across your business." }
      ]}
      whyChooseUs={[
        { title: "Business-Oriented Translation", desc: "We understand business communication—not just language translation." },
        { title: "Localization Beyond Translation", desc: "We adapt your message for local cultures, customer expectations, and market-specific communication styles." },
        { title: "Consistent Brand Voice", desc: "Your tone, messaging, and professional identity remain consistent across every language." },
        { title: "Quality Assurance Process", desc: "Every project undergoes structured proofreading, terminology review, formatting checks, and quality validation." },
        { title: "Global Business Perspective", desc: "Our localization services help businesses communicate confidently across international markets." }
      ]}
      faqs={[
        { q: "Which languages do you support?", a: "We support a wide range of global languages through professional translation and localization workflows based on project requirements." },
        { q: "Can you localize our website and software?", a: "Yes. We localize websites, web applications, SaaS platforms, mobile apps, and digital products for international audiences." },
        { q: "Do you translate technical and legal documents?", a: "Yes. We support technical manuals, legal agreements, contracts, policies, and business documentation while maintaining professional terminology." },
        { q: "Will the translated content maintain our brand voice?", a: "Absolutely. We ensure your messaging remains clear, professional, and consistent across every supported language." },
        { q: "Do you provide proofreading services?", a: "Yes. Every engagement includes quality review, proofreading, and linguistic validation to ensure accuracy and readability." }
      ]}
      relatedServices={[
        "Interpretation Services",
        "International Documentation Support",
        "Global Market Research",
        "International Business Consulting",
        "Website Solutions"
      ]}
      ctaTitle="Speak the Language of Global Business"
      ctaDesc="Effective communication builds trust, strengthens brands, and opens international opportunities. Partner with TOFU to translate, localize, and connect with global audiences confidently."
      customSection={customFramework}
    />
  );
}
