import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function InternationalBusinessConsulting() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU Global Growth Strategy Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Growth Strategy Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Assess</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Business Readiness<br/>
                Market Opportunities<br/>
                Competitive Position<br/>
                Expansion Goals
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Strategize</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Market Entry Plan<br/>
                Localization Strategy<br/>
                Operations Mapping<br/>
                Risk Management
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Strategic Launch<br/>
                Partnerships Set<br/>
                Operational Setup<br/>
                Performance Tracking
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                KPI Monitoring<br/>
                Process Improvement<br/>
                Market Adaptation<br/>
                Strategic Adjustments
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Scale</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Regional Expansion<br/>
                Global Operations<br/>
                Sustainable Revenue<br/>
                Competitive Advantage
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Business Strategically Ready for Global Expansion?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Many businesses fail internationally—not because of poor products, but because of poor planning.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Expansion decisions are reactive instead of strategic",
            "Target markets haven't been properly evaluated",
            "International operations lack clear processes",
            "Growth plans don't include localization",
            "Leadership lacks measurable expansion KPIs",
            "International risks haven't been assessed",
            "Cross-border teams operate without alignment",
            "Long-term global objectives are unclear"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these challenges, it's time for a Global Business Strategy Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a Global Business Strategy Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="INTERNATIONAL BUSINESS CONSULTING"
      title="Build a Successful Global Business Strategy"
      description="Expanding into international markets requires strategic planning, local market understanding, operational readiness, and long-term vision. Without the right strategy, businesses often face unnecessary risks, operational inefficiencies, and missed growth opportunities."
      whyMattersTitle="Why International Business Consulting Matters"
      whyMattersDesc="International growth requires more than ambition—it requires strategy. Professional International Business Consulting helps organizations develop global expansion roadmaps, reduce international operational risks, and build scalable cross-border models."
      challenges={[
        "Expanding without a clear strategy",
        "Choosing the wrong international markets",
        "Operational inefficiencies across countries",
        "Limited understanding of international business environments",
        "High expansion risks",
        "Poor localization planning",
        "Weak global business positioning",
        "Lack of scalable international processes",
        "Difficulty coordinating cross-border operations",
        "Unclear international growth roadmaps"
      ]}
      solutions={[
        {
          title: "Global Expansion Strategy",
          desc: "Develop customized strategies for entering new international markets while aligning with your long-term business goals."
        },
        {
          title: "Market Entry Strategy",
          desc: "Evaluate target countries, entry models, competitive landscapes, customer demand, and operational requirements before expansion."
        },
        {
          title: "International Business Planning",
          desc: "Create comprehensive international business plans covering growth objectives, operational structures, investment priorities, and execution roadmaps."
        },
        {
          title: "International Risk Assessment",
          desc: "Identify operational, commercial, financial, and market-related risks while developing mitigation strategies for global expansion. (Note: We provide strategic assessments, not legal or tax advice.)"
        },
        {
          title: "Localization Strategy",
          desc: "Adapt products, services, branding, marketing, customer experience, and business operations for different international markets."
        },
        {
          title: "International Operations Planning",
          desc: "Design scalable workflows, organizational structures, communication processes, and operational frameworks for global business."
        },
        {
          title: "Cross-Border Growth Strategy",
          desc: "Develop sustainable strategies for international partnerships, regional expansion, customer acquisition, and long-term growth."
        },
        {
          title: "Global KPI & Performance Framework",
          desc: "Define measurable KPIs, reporting structures, business dashboards, and performance metrics to monitor international operations."
        }
      ]}
      whatsIncluded={[
        "Business Readiness Assessment",
        "Market Opportunity Evaluation",
        "International Growth Roadmap",
        "Risk Assessment Report",
        "Localization Strategy",
        "Operations Planning",
        "KPI Framework",
        "Executive Strategy Workshop",
        "Strategic Recommendations",
        "Ongoing Advisory Support"
      ]}
      benefits={[
        "Smarter expansion decisions",
        "Reduced international risks",
        "Stronger market positioning",
        "Better operational efficiency",
        "Scalable global business model",
        "Faster international growth",
        "Improved leadership confidence",
        "Sustainable long-term success"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Startups",
        "SMEs",
        "Enterprise Organizations",
        "Export & Import Businesses",
        "SaaS Companies",
        "Manufacturers",
        "Technology Companies",
        "Investors",
        "Professional Service Firms",
        "Family Businesses"
      ]}
      process={[
        { title: "1. Global Readiness Assessment", desc: "Evaluate your business capabilities, goals, resources, target markets, and expansion readiness." },
        { title: "2. Strategic Planning", desc: "Develop a customized international growth strategy, operational model, localization plan, and execution roadmap." },
        { title: "3. Implementation Guidance", desc: "Support leadership teams with execution planning, partner coordination, process development, and operational alignment." },
        { title: "4. Performance Monitoring", desc: "Measure KPIs, review expansion progress, evaluate business performance, and identify improvement opportunities." },
        { title: "5. Continuous Strategic Advisory", desc: "Provide ongoing consulting, market updates, business intelligence, and strategic recommendations as your global business evolves." }
      ]}
      whyChooseUs={[
        { title: "Strategy Before Execution", desc: "We believe international success starts with a well-defined strategy—not assumptions." },
        { title: "Practical Business Consulting", desc: "Our recommendations are designed to be actionable, measurable, and aligned with real business objectives." },
        { title: "Cross-Functional Expertise", desc: "We combine strategy, operations, technology, branding, documentation, and communication into one integrated consulting approach." },
        { title: "Scalable Growth Frameworks", desc: "We help businesses build international systems that support long-term expansion." },
        { title: "Long-Term Global Partnership", desc: "We work alongside leadership teams as trusted advisors throughout their international growth journey." }
      ]}
      faqs={[
        { q: "Can TOFU help us choose the right country for expansion?", a: "Yes. We evaluate markets based on business potential, customer demand, competition, operational feasibility, and strategic alignment." },
        { q: "Do you create international business strategies?", a: "Absolutely. We develop customized global expansion strategies, market entry plans, and long-term growth roadmaps." },
        { q: "Can you support businesses already operating internationally?", a: "Yes. We help optimize existing international operations, improve performance, and identify new growth opportunities." },
        { q: "Do you provide implementation support?", a: "Yes. We don't just deliver strategies—we also support execution, monitoring, and continuous improvement." },
        { q: "Is this service suitable for startups?", a: "Yes. Whether you're exploring your first international market or expanding globally, our consulting approach is tailored to your business stage." }
      ]}
      relatedServices={[
        "Global Market Research",
        "Cross-Border Business Support",
        "International Procurement Support",
        "Translation & Localization Services",
        "Business Consulting & Development"
      ]}
      ctaTitle="Turn Global Ambitions into Business Success"
      ctaDesc="International expansion is most successful when it's backed by a clear strategy, informed decisions, and strong execution. Partner with TOFU to build a scalable roadmap for sustainable global growth."
      customSection={customSection}
    />
  );
}
