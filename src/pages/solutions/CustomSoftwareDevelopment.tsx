import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function CustomSoftwareDevelopment() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Company Ready for Proprietary Software Development?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Building bespoke software systems allows organizations to own their core technological assets, operate with zero licensing limits, and build a massive competitive barrier.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Generic off-the-shelf software packages fail to match your proprietary operational models.",
            "You want to build high-performance, custom-compiled systems that you own entirely.",
            "Legacy applications are slow, prone to crashing, or hard to secure on modern clouds.",
            "Your team struggles to connect disconnected databases, spreadsheets, and external apps.",
            "Rising subscription overhead for software seats is restricting your organizational growth.",
            "You need to build a specialized customer portal, booking ledger, or field tracking program.",
            "You lack the high-performance internal engineering team to design, code, and deploy your product.",
            "You must pass complex regulatory data retention audits that generic SaaS tools fail."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these technical challenges, you are ready for custom software development with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request a Custom Software Consultation
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="CUSTOM SOFTWARE DEVELOPMENT"
      title="Bespoke Software Systems Engineered for High Performance"
      description="TOFU doesn't just develop software—we build proprietary technology as a competitive advantage. We construct fast, secure, and clean code bases that you own 100% with zero ongoing platform licensing fees."
      whyMattersTitle="Why Custom Software Matters"
      whyMattersDesc="Your unique business workflows are what set you apart from your competitors. Forcing your operations into rigid, off-the-shelf SaaS templates compromises your efficiency and caps your growth. Custom software engineering provides a limitless, robust foundation built strictly to accelerate your proprietary workflows, optimize load speeds, and scale with your volume."
      challenges={[
        "Restrictive software packages that refuse to map to your real operational needs",
        "Fragile third-party connections causing persistent database out-of-sync states",
        "Slow, un-optimized legacy systems hindering team productivity and client satisfaction",
        "Vast, rising per-user subscription fees draining company budgets",
        "Failure to pass secure enterprise-level data compliance and auditing standards",
        "Lack of modularity slowing down development of new required features"
      ]}
      solutions={[
        {
          title: "Bespoke Web Applications",
          desc: "We build secure, high-contrast, lightning-fast web applications utilizing modern React and high-throughput Node engines."
        },
        {
          title: "Scalable Microservices",
          desc: "Orchestrate distributed, loosely-coupled backend services to isolate processing loads and maximize uptime."
        },
        {
          title: "Custom Customer Portals",
          desc: "Design beautiful, interactive client dashboards to handle file uploads, bookings, secure messaging, and invoices."
        },
        {
          title: "Database modeling & Migration",
          desc: "Refactor legacy, bloated database schemas into secure, relational or document models designed for sub-millisecond query loads."
        }
      ]}
      whatsIncluded={[
        "Modern TypeScript Frontends",
        "Secure REST/GraphQL Backends",
        "Relational Schema Engineering",
        "Microservices & API Architecture",
        "Granular User Access Gating",
        "CI/CD Automated Deployments",
        "Complete Intellectual Property Ownership",
        "SLA Maintenance & Live Monitoring"
      ]}
      benefits={[
        "Complete ownership of source code and assets",
        "Perfect alignment with proprietary company methods",
        "Elimination of perpetual software subscription bills",
        "Sub-millisecond application and database response times",
        "Advanced data encryption and localized hosting",
        "Ability to adapt and add features with zero limits"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "High-Growth Startups & Founders",
        "Data-Sensitive Medical Networks",
        "High-Ticket Logistics Operators",
        "Enterprise Financial Planners",
        "Multi-Branch Corporate Divisions",
        "E-Commerce & Wholesale Networks"
      ]}
      process={[
        { title: "1. Discover", desc: "Audit business requirements, map software specifications, and define technical constraints." },
        { title: "2. Design", desc: "Prototype interface systems, wireframe data schemas, and design cloud server frameworks." },
        { title: "3. Build", desc: "Write clean, compiled TypeScript, implement security protocols, and test database loads." },
        { title: "4. Deploy", desc: "Deploy products using automated CI/CD to secure cloud systems, execute quality assurance, and onboard teams." },
        { title: "5. Grow", desc: "Provide dedicated technical support, scale database nodes, and add modular features as needed." }
      ]}
      whyChooseUs={[
        { title: "Sovereign Tech Ownership", desc: "Upon project completion, all intellectual property, source code, and assets are 100% owned by your company." },
        { title: "Clean Code Guarantee", desc: "We write highly documented, modular, and linted code, allowing any technical team to scale it effortlessly." },
        { title: "Secure by Architecture", desc: "We bake encryption, secure authentication (OAuth2/JWT), and rate-limiting straight into the core stack." }
      ]}
      faqs={[
        { q: "Who owns the code upon project completion?", a: "Your organization owns 100% of the custom software code, data schemas, design assets, and operational documents upon final payment. There are zero ongoing license fees." },
        { q: "Which tech stack do you use for custom development?", a: "We primarily utilize highly performant and secure modern tools, including React, TypeScript, Vite, Node.js, Express, Tailwind CSS, PostgreSQL, and AWS/GCP cloud services." },
        { q: "How do we handle application updates or bug fixes in the future?", a: "We provide comprehensive post-launch SLA maintenance packages to monitor servers, apply security patches, and quickly add new features as your business scales." }
      ]}
      relatedServices={[
        "ERP Development",
        "SaaS Platform Development",
        "Business Automation Systems",
        "API Development & Integration"
      ]}
      ctaTitle="Build Your Proprietary Technology Asset"
      ctaDesc="Bypass rigid templates and rising subscription fees. Partner with TOFU to engineer a high-performance, custom software system built to dominate."
      customSection={customSection}
    />
  );
}
