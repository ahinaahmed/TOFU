import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function ERPDevelopment() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Enterprise Ready for a Customized ERP System?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Forcing complex operational processes into generic ERP platforms leads to expensive consulting, clunky workarounds, and massive communication gaps.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your departments are operating in isolated data silos, relying on spreadsheets to sync records.",
            "You are using multiple disconnected SaaS platforms, leading to constant double-data entry.",
            "Inventory counts, supply chain timelines, and warehouse metrics are prone to human error.",
            "Financial statements, billing, and resource cost allocations are manually compiled over days.",
            "Legacy systems lack modern mobile-friendly portals for warehouse, field, or remote workers.",
            "Commercial ERP upgrades are extremely expensive and threaten to break your custom plugins.",
            "You struggle to enforce regulatory compliance, data retention, and precise auditing trails.",
            "Real-time operational efficiency reports are slow, incomplete, or difficult to compile."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these operational bottlenecks, you are ready for a custom technological system with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request a Custom ERP Architecture Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="ERP DEVELOPMENT"
      title="Unified ERP Architecture Tailored to Your Enterprise Workflows"
      description="TOFU doesn't just build ERPs—we orchestrate unified business operations that drive absolute efficiency. We align database schemas directly with your real-world processes to eliminate administrative friction."
      whyMattersTitle="Why Custom ERP Architecture Matters"
      whyMattersDesc="Commercial ERP software is built to serve generic business structures. To make it fit, enterprises are forced to undergo costly modifications, or worse, distort their proprietary operational processes. A custom ERP solves this by serving as a tailored, high-performance foundation built strictly for your unique supply chains, inventory models, and departmental relationships."
      challenges={[
        "Fragmented, isolated data across multiple business silos",
        "Inefficient supply chain operations and inaccurate inventory monitoring",
        "Manual overhead and error-prone billing, payroll, or cost allocations",
        "Extremely high implementation and recurring licensing costs of generic systems",
        "Poor legacy databases that slow down decision-making and operational velocity",
        "Vulnerability to operational downtime during standard software upgrades"
      ]}
      solutions={[
        {
          title: "Supply Chain & Inventory Management",
          desc: "Track raw materials, finished stock, purchase orders, and supplier cycles in real time with integrated scanning support."
        },
        {
          title: "Financial Ledger & Billing Systems",
          desc: "Automate accounts payable/receivable, multi-currency ledger reconciliations, payroll mapping, and financial audit trails."
        },
        {
          title: "Human Resource Planning (HRP)",
          desc: "Centralize employee roles, compliance documents, hours tracking, commission structures, and performance indicators."
        },
        {
          title: "Operational Logistics & Dispatch",
          desc: "Design specialized dashboards to schedule delivery paths, coordinate field personnel, and manage asset maintenance."
        }
      ]}
      whatsIncluded={[
        "Custom Database Schema Design",
        "Inventory Tracking Systems",
        "Automated Accounting & Billing",
        "Multi-Department Resource Planners",
        "Granular Financial Audit Trails",
        "Cross-System Integration APIs",
        "Secure Legacy System Migration",
        "24/7 Dedicated Devops Support"
      ]}
      benefits={[
        "A single source of truth across all enterprise departments",
        "Absolute optimization of resource allocations",
        "Massive reduction in administrative overhead and error",
        "Elimination of expensive, recurring software fees",
        "Uncompromising data security and regulatory compliance",
        "Complete freedom to scale operations without friction"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "Medium to Large-Scale Manufacturers",
        "Global Logistics & Distribution Centers",
        "Multi-Branch Retail Chains",
        "B2B Wholesale & Supply Networks",
        "Complex Real Estate & Construction Firms",
        "Enterprise Health & Care Networks"
      ]}
      process={[
        { title: "1. Discover", desc: "Exhaustive operational audits, resource-flow mapping, and system blueprints definition." },
        { title: "2. Design", desc: "Detailed software architecture plans, database relationship models, and user interface maps." },
        { title: "3. Build", desc: "Bespoke database engineering, clean multi-tier TypeScript codebase, and highly secure APIs." },
        { title: "4. Deploy", desc: "Staged, zero-downtime cloud orchestration, legacy data migration, and extensive staff training." },
        { title: "5. Grow", desc: "SLA technical support, performance scaling, and ongoing feature updates as operations expand." }
      ]}
      whyChooseUs={[
        { title: "Zero Proprietary Limits", desc: "Every module we build is open, custom-tailored, and completely owned by your organization." },
        { title: "Modern Technology Stack", desc: "We bypass outdated enterprise technology. Our ERPs are lightning-fast, mobile-ready, and cloud-native." },
        { title: "Rigorous Security Measures", desc: "We implement advanced encryption, detailed activity logging, and rigorous access controls to protect your data." }
      ]}
      faqs={[
        { q: "Can we develop our ERP in stages to avoid operational disruption?", a: "Yes. We specialize in phased, modular rollouts. We build and deploy the most critical modules first (e.g., inventory) and progressively connect other components seamlessly." },
        { q: "Is custom ERP development more expensive than commercial platforms?", a: "While a custom ERP requires an upfront development investment, it eliminates perpetual user licensing fees and costly modification consulting, usually breaking even within 12 to 18 months." },
        { q: "Can we integrate existing tools like QuickBooks, SAP, or legacy databases?", a: "Yes. We build high-throughput, secure API layers to sync data perfectly between your new ERP and any existing systems or databases you need to keep." }
      ]}
      relatedServices={[
        "CRM Development",
        "Business Automation Systems",
        "Enterprise Dashboard & BI Solutions",
        "Custom Software Development"
      ]}
      ctaTitle="Orchestrate Your Enterprise Resources Perfectly"
      ctaDesc="Eliminate operational chaos and spreadsheets. Partner with TOFU to engineer a unified, custom ERP system designed for absolute operational efficiency."
      customSection={customSection}
    />
  );
}
