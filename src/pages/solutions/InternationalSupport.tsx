import React from 'react';
import { Languages, Volume2, FileCheck, Network, LineChart, Compass, Package, UserCheck } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function InternationalSupport() {
  const customFramework = (
    <div className="container mx-auto px-4 max-w-7xl mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Business Success Framework</h2>
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
            <h3 className="font-bold text-gray-900 mb-2">Prepare</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Market Readiness<br/>
              Business Strategy<br/>
              Documentation<br/>
              Localization
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
            <h3 className="font-bold text-gray-900 mb-2">Connect</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Global Partners<br/>
              Suppliers & Customers<br/>
              Stakeholders Alignment
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
            <h3 className="font-bold text-gray-900 mb-2">Operate</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Communication Flow<br/>
              Documentation Sourcing<br/>
              Procurement Operations<br/>
              Executive Support
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
            <h3 className="font-bold text-gray-900 mb-2">Expand</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              New Markets Entry<br/>
              Strategic Partnerships<br/>
              International Operations<br/>
              Sustainable Growth
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
            <h3 className="font-bold text-gray-900 mb-2">Scale</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Multi-Country Presence<br/>
              Global Teams & Talents<br/>
              International Revenue<br/>
              Long-Term Success
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="INTERNATIONAL BUSINESS SUPPORT"
      title="Expand Beyond Borders with Global Business Support"
      description="Growing internationally involves much more than entering a new market. Businesses must overcome language barriers, cultural differences, regulatory requirements, documentation challenges, international communication, and operational complexities."
      whyMattersTitle="Why International Business Support Matters"
      whyMattersDesc="Global opportunities require global readiness. Professional International Business Support helps organizations communicate effectively, navigate cross-border operations, prepare international documentation, conduct market research, and build successful global partnerships."
      challenges={[
        "Language barriers",
        "Cultural misunderstandings",
        "Complex international documentation",
        "Difficulty finding reliable overseas partners",
        "Limited market intelligence",
        "Cross-border communication issues",
        "Regulatory uncertainty",
        "Vendor verification challenges",
        "International operational coordination",
        "Global expansion risks"
      ]}
      solutions={[
        {
          title: "Translation & Localization Services",
          desc: "Professional translation and localization for business documents, websites, software, marketing materials, and multilingual business communication.",
          link: "/solutions/international-support/translation-localization",
          icon: Languages,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Interpretation Services",
          desc: "Real-time language interpretation for meetings, negotiations, conferences, virtual events, and executive communications.",
          link: "/solutions/international-support/interpretation",
          icon: Volume2,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        },
        {
          title: "International Documentation Support",
          desc: "Preparation, review, organization, and compliance support for export, import, customs, contracts, and international business documentation.",
          link: "/solutions/international-support/documentation",
          icon: FileCheck,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Cross-Border Business Support",
          desc: "Support international communication, partner sourcing, supplier coordination, business networking, and operational collaboration across countries.",
          link: "/solutions/international-support/cross-border",
          icon: Network,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "Global Market Research",
          desc: "Research international markets, competitors, customer behavior, industry trends, and business opportunities for strategic expansion.",
          link: "/solutions/international-support/market-research",
          icon: LineChart,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "International Business Consulting",
          desc: "Develop international growth strategies, market entry plans, localization frameworks, risk assessments, and expansion roadmaps.",
          link: "/solutions/international-support/consulting",
          icon: Compass,
          color: "text-teal-600 bg-teal-50 border-teal-100"
        },
        {
          title: "International Procurement Support",
          desc: "Support supplier sourcing, quotation management, procurement coordination, vendor evaluation, and international purchasing activities.",
          link: "/solutions/international-support/procurement",
          icon: Package,
          color: "text-amber-600 bg-amber-50 border-amber-100"
        },
        {
          title: "Global Virtual Executive Support",
          desc: "Provide executive assistance for international scheduling, travel coordination, email management, documentation, and cross-time-zone operations.",
          link: "/solutions/international-support/global-executive",
          icon: UserCheck,
          color: "text-violet-600 bg-violet-50 border-violet-100"
        }
      ]}
      benefits={[
        "Faster international expansion",
        "Better global communication",
        "Reduced operational risks",
        "Stronger international partnerships",
        "Professional multilingual support",
        "Improved regulatory readiness",
        "Better market intelligence",
        "Sustainable global growth"
      ]}
      targetAudienceTitle="Industries We Support"
      targetAudience={[
        "Technology",
        "Manufacturing",
        "Healthcare",
        "Education",
        "Logistics",
        "Retail",
        "E-commerce",
        "Government",
        "NGOs",
        "Professional Services"
      ]}
      process={[
        { title: "1. Business Assessment", desc: "Understand your international objectives, target markets, operational challenges, and business goals." },
        { title: "2. Global Strategy", desc: "Develop customized international support strategies based on your industry, market, and expansion plans." },
        { title: "3. Service Implementation", desc: "Deliver translation, documentation, communication, research, procurement, consulting, and operational support." },
        { title: "4. International Coordination", desc: "Manage ongoing collaboration between your business, overseas partners, suppliers, and stakeholders." },
        { title: "5. Continuous Growth Support", desc: "Provide long-term strategic guidance, market intelligence, and operational support as your international business expands." }
      ]}
      whyChooseUs={[
        { title: "Global Business Perspective", desc: "We understand the challenges businesses face when operating across borders." },
        { title: "End-to-End International Support", desc: "From communication to documentation, research, procurement, and strategic consulting—we support every stage of international business." },
        { title: "Enterprise-Level Standards", desc: "Our services follow structured workflows, quality assurance, confidentiality, and professional business practices." },
        { title: "Scalable Global Solutions", desc: "Whether you're entering one country or managing operations across multiple regions, our services scale with your growth." },
        { title: "Long-Term International Partnership", desc: "We aim to become your trusted international business support partner—not just a service provider." }
      ]}
      faqs={[
        { q: "Which countries do you support?", a: "We provide international business support for organizations operating across Asia, Europe, North America, the Middle East, Africa, and other global markets." },
        { q: "Can TOFU support multilingual communication?", a: "Yes. We provide translation, localization, interpretation, and cross-cultural communication support for international business activities." },
        { q: "Do you help businesses entering new international markets?", a: "Absolutely. We assist with market research, business strategy, documentation, localization, and operational planning." },
        { q: "Can you coordinate with overseas suppliers and partners?", a: "Yes. We facilitate communication, documentation, coordination, and relationship management with international stakeholders." },
        { q: "Is this service suitable for startups?", a: "Yes. Whether you're a startup exploring your first overseas market or an enterprise expanding globally, our solutions are tailored to your business stage." }
      ]}
      relatedServices={[
        "Business Consulting",
        "Project Management",
        "Corporate Support Services",
        "AI & Automation",
        "Website Solutions"
      ]}
      ctaTitle="Take Your Business Beyond Borders"
      ctaDesc="International growth requires more than ambition—it requires the right expertise, strategy, and operational support. Partner with TOFU to expand confidently, build stronger global relationships, and unlock new business opportunities worldwide."
      customSection={customFramework}
    />
  );
}
