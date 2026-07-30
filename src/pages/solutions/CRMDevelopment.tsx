import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function CRMDevelopment() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Organization Ready for a Customized CRM System?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Standard, generic SaaS CRM platforms can hold back enterprise sales velocities with restrictive structures and mounting per-seat subscription fees.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "You are paying excessive monthly licenses for features your team never uses.",
            "Sales executives waste hours on manual double-data entry across disconnected systems.",
            "Pipeline visibility is fragmented, making sales forecasting highly inaccurate.",
            "Your proprietary sales and qualification workflows cannot be mapped to your current CRM.",
            "Your database feels slow, cluttered, or difficult for representatives to navigate.",
            "Integrating custom communication channels (e.g., WhatsApp, custom VoIP) is impossible.",
            "You lack secure, localized role-based access for complex international client pipelines.",
            "Executive leadership cannot get customized, unified real-time reports instantly."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these operational bottlenecks, you are ready for an enterprise-grade custom CRM system.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request a Custom CRM Architecture Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="CRM DEVELOPMENT"
      title="Bespoke CRM Solutions Built around Your Sales Workflows"
      description="TOFU doesn't just build CRMs—we engineer relationship engines that maximize customer lifetime value. We develop proprietary, high-ticket systems designed specifically for your corporate pipelines and operational scale."
      whyMattersTitle="Why Custom CRM Architecture Matters"
      whyMattersDesc="Your customers are your most valuable asset. Off-the-shelf CRMs often force your teams into generic, restrictive workflows that hurt sales velocity and lead to scattered customer data. A custom CRM aligns perfectly with your proprietary sales processes, unifies your databases, and automates tracking so your team can focus on closing deals."
      challenges={[
        "Disorganized lead tracking and fragmented databases",
        "Clunky manual data entry wasting valuable sales hours",
        "Poor pipeline visibility and highly inaccurate forecasting",
        "Difficult integration with custom communication channels",
        "Expensive per-seat licensing fees of commercial SaaS platforms",
        "Lack of granular, custom reporting for executive leadership"
      ]}
      solutions={[
        {
          title: "Custom CRM Design & Integration",
          desc: "We craft scalable CRM ecosystems custom-tailored to your sales cycle, featuring centralized leads, account records, and interactive pipelines."
        },
        {
          title: "Pipeline & Workflow Automation",
          desc: "Automate lead assignment, triggers, follow-up scheduling, contract generation, and state transitions to eliminate administrative friction."
        },
        {
          title: "Multi-Channel Comms Integration",
          desc: "Seamlessly bind email, VoIP, WhatsApp, and live-chat logs straight into your customer profiles, establishing a clean audit trail."
        },
        {
          title: "Customer Support & Experience Modules",
          desc: "Incorporate customer ticketing systems, post-sale workflows, and automated client feedback loops to maximize retention and loyalty."
        }
      ]}
      whatsIncluded={[
        "Bespoke Lead & Deal Management",
        "Sales Automation Engines",
        "Unified Contact Timelines",
        "Granular Role-Based Access Support",
        "Custom Executive Analytics Boards",
        "Third-Party Tool & API Sync",
        "Data Migration & Cleanup",
        "Deployment & Ongoing Support"
      ]}
      benefits={[
        "Accelerated sales pipeline velocity",
        "Complete 360-degree customer visibility",
        "Elimination of monthly per-user licensing fees",
        "Perfect mapping of proprietary sales methods",
        "Significantly reduced manual overhead",
        "Advanced data privacy and proprietary ownership"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "Enterprise B2B Sales Teams",
        "Multi-Location Professional Agencies",
        "Healthcare & Legal Practices",
        "High-Ticket Real Estate Developers",
        "Logistics & Industrial Suppliers",
        "Scaling Tech Startups"
      ]}
      process={[
        { title: "1. Discover", desc: "Deep-dive sales process mapping, system auditing, and business requirements definition." },
        { title: "2. Design", desc: "High-fidelity interface prototypes, database relation mapping, and custom integration plans." },
        { title: "3. Build", desc: "Clean TypeScript engineering, secure role-based access controls, and robust back-office APIs." },
        { title: "4. Deploy", desc: "Automated cloud orchestration, safe data migration from legacy files, and thorough team onboarding." },
        { title: "5. Grow", desc: "Continuous scale optimizations, proactive feature integrations, and dedicated SLA maintenance." }
      ]}
      whyChooseUs={[
        { title: "Proprietary Growth Assets", desc: "We build custom systems that you own entirely—gaining a true, proprietary technological asset." },
        { title: "Absolute Integration Capability", desc: "Our systems integrate seamlessly with existing ERPs, databases, websites, and external API gateways." },
        { title: "Zero Subscription Bloat", desc: "Eliminate ongoing per-user license fees. Pay only for the technology you need and use." }
      ]}
      faqs={[
        { q: "Can you migrate data from our existing HubSpot or Salesforce?", a: "Yes. We execute secure, end-to-end data parsing, mapping, and cleansing to migrate your historical lead database into your new custom CRM safely." },
        { q: "Who owns the intellectual property of the custom CRM?", a: "You do. Upon project completion, all source code, proprietary algorithms, and data structures are 100% owned by your organization with zero ongoing fees." },
        { q: "How long does a typical custom CRM development project take?", a: "Depending on the scope, a custom CRM ranges from 8 to 16 weeks to design, develop, test, migrate, and deploy safely to your production cloud." }
      ]}
      relatedServices={[
        "ERP Development",
        "SaaS Platform Development",
        "Business Automation Systems",
        "Enterprise Dashboard & BI Solutions"
      ]}
      ctaTitle="Accelerate Your Sales Velocity Today"
      ctaDesc="Stop fighting generic tools. Partner with TOFU to engineer a high-performing relationship engine built for your business growth."
      customSection={customSection}
    />
  );
}
