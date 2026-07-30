import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function EnterpriseDashboardBISolutions() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Enterprise Ready for Advanced BI Visualizations?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Moving beyond delayed PowerBI screens requires high-performance, real-time data streams, custom SQL caching, and clean client-side React rendering.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your executive team makes critical decisions based on outdated reports compiled weeks ago.",
            "Operational data is scattered across isolated databases, requiring slow, manual consolidation.",
            "You want beautiful, responsive charts embedded directly within your core software products.",
            "High monthly software seat licenses for Tableau or PowerBI are scaling excessively.",
            "Database querying is slow, causing dashboard screens to load with massive delays.",
            "You cannot customize metrics, chart types, or layouts to match your executive workflows.",
            "You lack secure, cell-level data access rules to restrict visibility by department or branch.",
            "Your data pipelines struggle to handle streams of concurrent operational events in real-time."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these data bottlenecks, you are ready for custom BI engineering with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request a Custom BI Architecture Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="ENTERPRISE DASHBOARD & BI SOLUTIONS"
      title="Synthesize Raw Enterprise Data into Real-Time Visual Action"
      description="TOFU doesn't just build dashboards—we synthesize raw data into strategic execution. We engineer high-performance data lakes, model analytical databases, and build beautiful interactive dashboards using modern web technology."
      whyMattersTitle="Why Custom Business Intelligence Matters"
      whyMattersDesc="Data is worthless if it remains trapped in unreadable logs or delayed spreadsheets. Commercial BI platforms often impose steep recurring license costs, load sluggishly, and limit your ability to embed custom layouts inside internal tools. Custom dashboard engineering delivers real-time pipelines, blazing-fast loads, and precise visualizations designed around your exact key performance indicators (KPIs)."
      challenges={[
        "Critical executive decisions delayed by outdated manual spreadsheet reports",
        "Dispersed databases creating major synchronization and consolidation gaps",
        "Sluggish query rendering causing executive dashboard screens to lag",
        "Prohibitive monthly seat licenses of corporate BI tools (PowerBI/Tableau)",
        "Rigid formatting limits preventing custom chart views or branded styles",
        "Vulnerability to data leaks due to weak granular database access rules"
      ]}
      solutions={[
        {
          title: "Real-Time Ingestion & Pipelines",
          desc: "Connect disparate ERPs, CRMs, and servers to clean, consolidated database lakes utilizing lightning-fast ingestion protocols."
        },
        {
          title: "Interactive Charts & Visualizations",
          desc: "Deploy custom charts (utilizing Recharts, D3, or Canvas libraries) that allow executives to slice, filter, and dive deep into metrics."
        },
        {
          title: "Granular Access Security",
          desc: "Implement cell-level and row-level access permissions, ensuring managers only view records matching their department or location."
        },
        {
          title: "Embedded Product Analytics",
          desc: "Embed high-contrast, beautiful dashboard analytics directly within your client-facing SaaS portals to increase product value."
        }
      ]}
      whatsIncluded={[
        "Consolidated Data Warehouse Setup",
        "Real-Time Query Ingestion Engines",
        "Interactive Charting Layouts",
        "Custom Executive KPIs Boards",
        "Embedded Analytics Frameworks",
        "Granular Security Role Setup",
        "Automated Export Systems (PDF/Excel)",
        "Performance Optimization Review"
      ]}
      benefits={[
        "Instant, real-time visibility into company KPIs",
        "Drastic reduction in data consolidation hours",
        "Sub-second load times for complex analytical sheets",
        "Elimination of expensive Tableau/PowerBI subscription bills",
        "Seamless embedding inside existing software",
        "Uncompromised, role-based database security"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "Enterprise C-Suite Executives",
        "Multi-Branch Retail Operations",
        "Financial & Investment Managers",
        "SaaS Founders Elevating Products",
        "Supply Chain & Procurement Directors",
        "Healthcare Operational Boards"
      ]}
      process={[
        { title: "1. Discover", desc: "Audit data sources, define core executive KPIs, and identify security restrictions." },
        { title: "2. Design", desc: "Architect query caching structures, create interactive interface wireframes, and map database flows." },
        { title: "3. Build", desc: "Construct high-performance database layers, code interactive React charts, and integrate API syncs." },
        { title: "4. Deploy", desc: "Deploy pipelines on secure cloud servers, configure automatic caches, and execute load testing." },
        { title: "5. Grow", desc: "Continuously optimize query speeds, add requested chart views, and scale storage nodes." }
      ]}
      whyChooseUs={[
        { title: "Proprietary Data Power", desc: "We build analytics platforms that you own entirely—gaining a private, scalable BI asset with zero seat licenses." },
        { title: "High-Performance Caching", desc: "We implement advanced server caching, ensuring complex historical reports load instantly." },
        { title: "Flawless UX & Design", desc: "We focus on typography hierarchy, color scales, and negative space to make data scannable and beautiful." }
      ]}
      faqs={[
        { q: "Can we embed these dashboards inside our client portals?", a: "Yes. We specialize in building secure, embedded analytics using modern React components, allowing your customers to view their metrics inside your product securely." },
        { q: "How do you protect database speeds when running heavy queries?", a: "We utilize advanced query pre-aggregation, materialized views, Redis caching, and optimized analytical storage (e.g., PostgreSQL/BigQuery) to ensure zero speed impact on your main operations." },
        { q: "Can you consolidate data from multiple different platforms?", a: "Absolutely. We build pipelines to pull and clean data from Stripe, HubSpot, Google Analytics, ERPs, and custom databases into a unified, consolidated dashboard." }
      ]}
      relatedServices={[
        "CRM Development",
        "ERP Development",
        "API Development & Integration",
        "Custom Software Development"
      ]}
      ctaTitle="Take Command of Your Enterprise Data"
      ctaDesc="Bypass lagging reports and chaotic spreadsheets. Partner with TOFU to engineer a high-performance, custom BI dashboard designed for executive clarity."
      customSection={customSection}
    />
  );
}
