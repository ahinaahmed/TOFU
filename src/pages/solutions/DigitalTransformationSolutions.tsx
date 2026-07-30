import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function DigitalTransformationSolutions() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Organization Ready for Digital Modernization?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          True digital transformation goes beyond buying a new tool. It requires a complete technical audit, legacy migration strategies, and cultural alignment.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your company relies heavily on outdated legacy databases, spreadsheets, or physical paperwork.",
            "Operational processes are slow, leading to high turnaround times and low team output.",
            "You are maintaining slow, on-premise servers that are expensive and hard to secure.",
            "Different departments use isolated software platforms that refuse to communicate.",
            "Your business model is losing market share to modern, technology-first competitors.",
            "You want to digitize customer experiences (e.g., self-service, online booking, dynamic client files).",
            "Your team experiences high friction and friction points when adopting new digital systems.",
            "You lack a coherent, executive-level technological road map for the next 3 to 5 years."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these technical bottlenecks, you are ready for structured digital transformation.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request an Enterprise Transformation Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="DIGITAL TRANSFORMATION SOLUTIONS"
      title="Comprehensive Digital Modernization for Market Leaders"
      description="TOFU doesn't just digitize processes—we modernize organizations to dominate the digital age. We audit operations, sunset legacy systems, orchestrate scalable cloud platforms, and train teams for seamless transitions."
      whyMattersTitle="Why Structured Digital Transformation Matters"
      whyMattersDesc="Sticking with outdated legacy software and manual workflows is a major business risk. It slows down operations, makes your organization vulnerable to security threats, and invites nimbler competitors to steal market share. True digital transformation consolidates your tech stack, unlocks real-time operational metrics, secures your databases on modern clouds, and streamlines workflows so your enterprise can operate with maximum speed and flexibility."
      challenges={[
        "Slow, insecure on-premise servers costing excessive maintenance capital",
        "Disorganized departmental silos that block real-time communication",
        "Vulnerability to security breaches due to unpatched legacy technologies",
        "Inefficient workflows that delay service delivery times for customers",
        "Lack of central reporting dashboards for executive planning and auditing",
        "High friction and team resistance during unguided software deployments"
      ]}
      solutions={[
        {
          title: "Legacy Modernization & Sunsetting",
          desc: "Audit, map, and refactor slow on-premise codebases and databases into modern, cloud-native software assets."
        },
        {
          title: "Cloud Migration & Infrastructure Setup",
          desc: "Safely orchestrate, migrate, and host enterprise data and workloads on secure cloud platforms (AWS/GCP VPC)."
        },
        {
          title: "Tech Stack Consolidation",
          desc: "Review company platforms to eliminate duplicate SaaS licenses and connect systems using robust APIs."
        },
        {
          title: "Self-Service Digital Customer portals",
          desc: "Engineer beautiful customer dashboards for real-time document sharing, automated billing, and instant communications."
        }
      ]}
      whatsIncluded={[
        "Complete Legacy Infrastructure Audit",
        "Data Migration Mapping & Cleansing",
        "Secure Cloud-Native Architecture",
        "Departmental API Orchestration",
        "Beautiful Client-Facing Portals",
        "Automated System Activity Logs",
        "Executive Strategy Road Maps",
        "Extensive Team Training & Documentation"
      ]}
      benefits={[
        "Massive increase in operational turnaround speed",
        "Substantial reduction in on-premise maintenance costs",
        "Uncompromised, modern cloud data security",
        "Clear, data-driven real-time executive insights",
        "Significantly improved customer experiences",
        "An agile tech stack ready for future market growth"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "Legacy-Heavy Corporate Enterprises",
        "Multi-Location Professional Organizations",
        "Financial & Lending Institutions",
        "Manufacturing & Distribution Operations",
        "Public & Non-Profit Sector Networks",
        "Asset Management & Real Estate Firms"
      ]}
      process={[
        { title: "1. Discover", desc: "Audit legacy tech, map departmental processes, and identify system bottlenecks." },
        { title: "2. Design", desc: "Formulate technical consolidation blueprints, design target schemas, and draft roadmap schedules." },
        { title: "3. Build", desc: "Develop cloud-native software databases, configure secure networks, and code custom API integrations." },
        { title: "4. Deploy", desc: "Execute zero-downtime database migration, launch cloud portals, and conduct staff training." },
        { title: "5. Grow", desc: "Monitor server scale speeds, iterate on user feedback, and continuously update features." }
      ]}
      whyChooseUs={[
        { title: "Strategic Technology Maps", desc: "We don't just write code. We deliver detailed 3-year technological plans designed for sustainable growth." },
        { title: "Zero-Downtime Migration", desc: "Our data extraction and cleansing protocols ensure no business downtime or data loss during the move." },
        { title: "Comprehensive Training", desc: "We provide thorough, interactive team training sessions and clean documentation to ensure smooth user adoption." }
      ]}
      faqs={[
        { q: "How do you prevent business downtime during a cloud migration?", a: "We run data migrations in isolated phases, setting up secure staging clouds to test systems before initiating quick, zero-downtime cutovers during off-peak hours." },
        { q: "Do we have to rewrite our entire software catalog?", a: "Not necessarily. We audit your systems to find what works. We frequently modernize legacy systems by wrapping them in modern cloud APIs or adding fast, custom customer-facing portal layers." },
        { q: "What is the typical timeline for an enterprise transformation?", a: "Depending on system complexity, structured digital transformation ranges from 3 to 9 months to audit, design, develop, migrate, test, deploy, and onboard completely." }
      ]}
      relatedServices={[
        "ERP Development",
        "Business Automation Systems",
        "Custom Software Development",
        "Enterprise Dashboard & BI Solutions"
      ]}
      ctaTitle="Lead Your Industry in the Digital Era"
      ctaDesc="Stop holding your enterprise back with legacy debt. Partner with TOFU to modernize your operations, secure your data, and accelerate growth."
      customSection={customSection}
    />
  );
}
