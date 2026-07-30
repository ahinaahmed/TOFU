import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function SaaSPlatformDevelopment() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your SaaS Vision Ready for High-Ticket Engineering?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Building a modern SaaS requires robust architecture to support multi-tenancy, rapid database query loads, and uncompromised subscriber security.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your existing software architecture struggles to handle rising concurrent user traffic.",
            "You lack a robust, secure tenant isolation model to prevent subscriber data leakage.",
            "Structuring complex subscription billing (e.g., usage-based, tiered, metered) is blocking launch.",
            "Your platform is slow, leading to high user churn and low customer satisfaction scores.",
            "Integrating custom payment processors, webhooks, or external developer APIs is difficult.",
            "Legacy, rigid frameworks prevent rapid deployment of new requested user features.",
            "You struggle to implement secure, granular tenant role and user permission management.",
            "Your team lacks deep cloud security, horizontal scaling, and modern DevOps pipelines."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these technical hurdles, it's time for a Custom SaaS Architecture Review with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a SaaS Architecture Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="SAAS PLATFORM DEVELOPMENT"
      title="Scale-First SaaS Engineering for Tech Pioneers"
      description="TOFU doesn't just build SaaS platforms—we engineer scalable, multi-tenant digital businesses. We develop cloud-native architectures that support high throughput, complete tenant isolation, and modern subscription engines."
      whyMattersTitle="Why Custom SaaS Engineering Matters"
      whyMattersDesc="The subscription economy demands speed, reliability, and security. Off-the-shelf development templates or rigid legacy frameworks cannot support modern user expectations, leading to slow load times, high server costs, and potential data leaks. Custom SaaS platform development provides the flexible, scale-first technical foundation you need to handle millions of requests, capture market opportunities, and outpace the competition."
      challenges={[
        "Performance degradation and server crashes during sudden traffic spikes",
        "Risk of data leakage due to weak tenant isolation layers",
        "Difficulty implementing complex, variable enterprise billing models",
        "Slow feature delivery and developer bottlenecks with outdated monoliths",
        "Clunky API layers that prevent third-party integrations or developer ecosystems",
        "Inadequate security protocols failing enterprise compliance audits"
      ]}
      solutions={[
        {
          title: "Multi-Tenant Architecture",
          desc: "Implement rock-solid database separation (shared-db or schema-per-tenant) to isolate data securely and reduce cloud overhead."
        },
        {
          title: "Variable Subscription Engines",
          desc: "Deploy custom billing logic to support tiered pricing, metered usage, dynamic seats, and enterprise contract plans seamlessly."
        },
        {
          title: "API Gateways & SDKs",
          desc: "Build highly available, securely documented developer APIs, enabling your subscribers to connect their existing tech stacks."
        },
        {
          title: "High-Performance User Dashboards",
          desc: "Create beautiful, lightning-fast React interfaces that give your customers immediate, responsive control of their accounts."
        }
      ]}
      whatsIncluded={[
        "Cloud-Native Multi-Tenant Backend",
        "Custom Subscription Billing Sync",
        "Tenant Data Isolation Layer",
        "Dynamic User Permission Controls",
        "Secure Public Developer APIs",
        "High-Performance Frontend",
        "CI/CD Automated Deployment",
        "Cloud Cost Optimization Review"
      ]}
      benefits={[
        "Zero architectural limits on product features",
        "Maximum security and compliance readiness",
        "Highly optimized cloud resource footprints",
        "Ability to support complex enterprise contracts",
        "Faster development velocity and releases",
        "Superior user satisfaction and minimal churn"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "B2B Enterprise SaaS Founders",
        "Modern Digital Marketplace Pioneers",
        "Fintech & Payment Platform Innovators",
        "Healthtech & Telehealth Startups",
        "Edtech & Custom Learning Platforms",
        "Industrial IoT Cloud Providers"
      ]}
      process={[
        { title: "1. Discover", desc: "Define functional specifications, database scale models, and tenant isolation requirements." },
        { title: "2. Design", desc: "SaaS database diagramming, API gateway designs, high-fidelity UI flows, and cloud infrastructure plans." },
        { title: "3. Build", desc: "Secure multi-tenant coding, billing integration, permission gates development, and robust backend services." },
        { title: "4. Deploy", desc: "Orchestrate horizontally scalable cloud infrastructure (AWS/GCP), CI/CD setups, and initial user testing." },
        { title: "5. Grow", desc: "Monitor application performance, optimize cloud budgets, and add continuous features as subscribers rise." }
      ]}
      whyChooseUs={[
        { title: "Scale-First DNA", desc: "We design software to scale horizontally, supporting your user growth from hundreds to millions of active sessions." },
        { title: "Clean, Maintainable Code", desc: "Our TypeScript and modern Node/Vite stacks are heavily modular, allowing your internal teams to scale the product effortlessly." },
        { title: "Uncompromising Security", desc: "We implement advanced encryption, OAuth2/OIDC standards, and strict data-security practices." }
      ]}
      faqs={[
        { q: "How do you ensure data isolation in multi-tenant environments?", a: "We utilize rigorous query-level tenant filters, separate schemas, or dedicated databases depending on your product's compliance requirements and budget." },
        { q: "Which cloud infrastructure providers do you support?", a: "We architect solutions primarily for Google Cloud Platform (GCP) and Amazon Web Services (AWS), utilizing Kubernetes, serverless runtimes, and optimized database nodes." },
        { q: "Can we build a custom API for our enterprise subscribers?", a: "Yes. We specialize in building robust, secure public APIs with standard OpenAPI/Swagger documentation, rate limiting, and webhooks." }
      ]}
      relatedServices={[
        "CRM Development",
        "API Development & Integration",
        "Custom Software Development",
        "Digital Transformation Solutions"
      ]}
      ctaTitle="Launch a High-Performing SaaS Business"
      ctaDesc="Bypass technical debt and slow load times. Partner with TOFU to engineer a secure, highly scalable SaaS platform that users love."
      customSection={customSection}
    />
  );
}
