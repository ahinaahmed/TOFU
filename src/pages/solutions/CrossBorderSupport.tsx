import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function CrossBorderSupport() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU Global Partnership Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Partnership Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Identify</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Target Countries<br/>
                Business Opportunities<br/>
                Potential Partners<br/>
                Qualified Suppliers
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Connect</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Business Introductions<br/>
                B2B Matchmaking<br/>
                Executive Meetings<br/>
                Cross-Border Comms
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Coordinate</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Relationship Management<br/>
                Supplier Collaboration<br/>
                Project Coordination<br/>
                Document Exchanges
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Strengthen</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Long-Term Partnerships<br/>
                Cultural Understanding<br/>
                Mutual Trust<br/>
                Operational Efficiency
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Expand</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                New Markets Entry<br/>
                Strategic Alliances<br/>
                International Revenue<br/>
                Sustainable Growth
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Business Ready to Operate Across Borders?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Global expansion often fails because businesses underestimate the importance of communication, coordination, and relationship management.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Difficulty finding reliable overseas partners",
            "International supplier communication is inconsistent",
            "Time zone differences delay operations",
            "Cultural misunderstandings affect negotiations",
            "Business relationships are difficult to maintain",
            "Vendor evaluation lacks a structured process",
            "Cross-border projects experience frequent delays",
            "International growth opportunities are missed due to limited networks"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these challenges, it's time for a Cross-Border Business Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a Cross-Border Business Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="CROSS-BORDER BUSINESS SUPPORT"
      title="Build Strong International Business Relationships"
      description="Expanding internationally requires more than finding customers or suppliers. Successful global business depends on reliable partnerships, effective communication, cultural understanding, and seamless coordination across different countries and time zones."
      whyMattersTitle="Why Cross-Border Business Support Matters"
      whyMattersDesc="International partnerships require trust, coordination, and communication. Professional Cross-Border Business Support helps organizations build networks, improve supplier coordination, and minimize expansion risks."
      challenges={[
        "Finding reliable overseas partners",
        "Communicating across cultures",
        "Managing international suppliers",
        "Coordinating global business activities",
        "Time zone challenges",
        "Vendor verification difficulties",
        "Partnership management issues",
        "Business networking limitations",
        "Cross-border operational delays",
        "International relationship building"
      ]}
      solutions={[
        {
          title: "International Partner Sourcing",
          desc: "Identify qualified distributors, resellers, strategic partners, investors, manufacturers, and business collaborators aligned with your goals."
        },
        {
          title: "Supplier Identification & Sourcing",
          desc: "Research and connect businesses with reliable international suppliers, manufacturers, wholesalers, and service providers."
        },
        {
          title: "Vendor Verification Support",
          desc: "Conduct preliminary business verification by reviewing publicly available company information, certifications, online presence, and business credibility indicators. (Note: We provide administrative verification only.)"
        },
        {
          title: "B2B Matchmaking",
          desc: "Facilitate introductions between businesses, potential clients, distributors, suppliers, investors, and strategic partners to create mutually beneficial opportunities."
        },
        {
          title: "Cross-Border Communication Coordination",
          desc: "Coordinate professional communication between your business and international clients, suppliers, partners, and stakeholders."
        },
        {
          title: "Cultural Business Advisory",
          desc: "Provide guidance on cultural etiquette, communication styles, meeting expectations, and business practices to support stronger international relationships."
        },
        {
          title: "International Relationship Management",
          desc: "Support ongoing communication, meeting coordination, follow-ups, reporting, and relationship maintenance with overseas business partners."
        },
        {
          title: "Business Coordination Support",
          desc: "Coordinate international projects, supplier communications, purchase discussions, documentation exchanges, and operational activities across multiple countries."
        }
      ]}
      whatsIncluded={[
        "International Business Assessment",
        "Partner & Supplier Research",
        "Business Introduction Support",
        "Communication Coordination",
        "Meeting Scheduling",
        "Vendor Verification Checklist",
        "Cultural Communication Guidance",
        "Progress Reporting",
        "Relationship Tracking",
        "Ongoing Business Support"
      ]}
      benefits={[
        "Faster global expansion",
        "Better international relationships",
        "Improved supplier coordination",
        "Stronger partner networks",
        "Better communication",
        "Reduced operational delays",
        "Increased business opportunities",
        "Higher international confidence"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Export & Import Companies",
        "Manufacturers",
        "Trading Businesses",
        "Technology Companies",
        "E-commerce Brands",
        "Startups",
        "SMEs",
        "Enterprise Organizations",
        "Investors",
        "Professional Service Firms"
      ]}
      process={[
        { title: "1. Business Discovery", desc: "Understand your expansion goals, target countries, partnership requirements, and operational objectives." },
        { title: "2. Partner & Supplier Research", desc: "Identify qualified partners, suppliers, distributors, manufacturers, or service providers based on your business criteria." },
        { title: "3. Business Coordination", desc: "Facilitate introductions, coordinate communications, schedule meetings, and support relationship development." },
        { title: "4. Ongoing Collaboration", desc: "Maintain communication, monitor progress, assist with follow-ups, and coordinate ongoing international business activities." },
        { title: "5. Relationship Growth", desc: "Support long-term partnerships, improve collaboration, and identify additional opportunities for international expansion." }
      ]}
      whyChooseUs={[
        { title: "Global Business Perspective", desc: "We understand the complexities of operating across different countries, cultures, and business environments." },
        { title: "Relationship-Driven Approach", desc: "We focus on building long-term business partnerships—not just making introductions." },
        { title: "Professional Communication", desc: "Every interaction is handled with professionalism, confidentiality, and respect for cultural differences." },
        { title: "Scalable International Support", desc: "Whether you're entering one new market or managing multiple international partnerships, our support scales with your business." },
        { title: "Long-Term Global Partnership", desc: "We become an extension of your international business development efforts, helping you maintain strong global relationships." }
      ]}
      faqs={[
        { q: "Can TOFU help us find international suppliers?", a: "Yes. We research and identify potential suppliers, manufacturers, distributors, and business partners based on your specific requirements." },
        { q: "Do you guarantee business partnerships?", a: "No. We facilitate research, introductions, coordination, and communication, but the final business decisions and agreements remain between the involved parties." },
        { q: "Can you coordinate meetings with overseas partners?", a: "Absolutely. We manage scheduling, communication, follow-ups, and meeting coordination across different time zones." },
        { q: "Do you provide cultural business guidance?", a: "Yes. We help businesses understand cultural communication styles and professional business practices for different international markets." },
        { q: "Can you support long-term international partnerships?", a: "Yes. We provide ongoing coordination, relationship management support, and communication assistance." }
      ]}
      relatedServices={[
        "International Documentation Support",
        "Translation & Localization Services",
        "Interpretation Services",
        "International Procurement Support",
        "International Business Consulting"
      ]}
      ctaTitle="Build Stronger Global Business Relationships"
      ctaDesc="International success depends on trusted partnerships, effective communication, and consistent collaboration. Partner with TOFU to connect, coordinate, and grow confidently across global markets."
      customSection={customSection}
    />
  );
}
