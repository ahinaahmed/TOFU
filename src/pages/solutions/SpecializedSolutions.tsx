import React from 'react';
import { 
  Database, 
  Layers, 
  Cloud, 
  Brain, 
  Smartphone, 
  Cpu, 
  Zap, 
  BarChart2, 
  Code2, 
  RefreshCw, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function SpecializedSolutions() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* 10 Specialized Solutions Subservices Grid */}
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block mb-2">Division Services</span>
          <h2 className="text-3xl font-bold text-gray-950">Engineering Custom Technology Solutions</h2>
          <p className="text-gray-600 text-sm mt-3">
            Explore our specialized sub-service divisions. Each system is engineered to solve specific operational bottlenecks and establish permanent competitive advantages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "CRM Development",
              desc: "Engineer customized customer relationship engines aligned perfectly with your high-ticket B2B sales pipelines.",
              link: "/solutions/specialized/crm-development",
              icon: Database,
              color: "text-emerald-600 bg-emerald-50 border-emerald-100"
            },
            {
              title: "ERP Development",
              desc: "Centralize supply chains, financial ledgers, inventories, and HR operations into a single cohesive platform.",
              link: "/solutions/specialized/erp-development",
              icon: Layers,
              color: "text-blue-600 bg-blue-50 border-blue-100"
            },
            {
              title: "SaaS Platform Development",
              desc: "Deploy scalable, cloud-native, and highly secure multi-tenant SaaS products designed for market dominance.",
              link: "/solutions/specialized/saas-development",
              icon: Cloud,
              color: "text-purple-600 bg-purple-50 border-purple-100"
            },
            {
              title: "AI Solutions",
              desc: "Integrate custom machine learning modeling, NLP context parsing, and secure vector-search RAG pipelines.",
              link: "/solutions/specialized/ai-solutions",
              icon: Brain,
              color: "text-indigo-600 bg-indigo-50 border-indigo-100"
            },
            {
              title: "Mobile Application Development",
              desc: "Develop native and cross-platform iOS/Android products with seamless offline synchronization structures.",
              link: "/solutions/specialized/mobile-development",
              icon: Smartphone,
              color: "text-rose-600 bg-rose-50 border-rose-100"
            },
            {
              title: "API Development & Integration",
              desc: "Build highly available, securely documented developer APIs to safely bridge modern cloud apps and legacy systems.",
              link: "/solutions/specialized/api-integration",
              icon: Cpu,
              color: "text-cyan-600 bg-cyan-50 border-cyan-100"
            },
            {
              title: "Business Automation Systems",
              desc: "Streamline multi-department approvals, contract generation, and operations with robust automated rule engines.",
              link: "/solutions/specialized/business-automation",
              icon: Zap,
              color: "text-amber-600 bg-amber-50 border-amber-100"
            },
            {
              title: "Enterprise Dashboard & BI Solutions",
              desc: "Synthesize scattered data lakes into blazing-fast interactive visual reporting panels for executive decisions.",
              link: "/solutions/specialized/dashboard-bi",
              icon: BarChart2,
              color: "text-violet-600 bg-violet-50 border-violet-100"
            },
            {
              title: "Custom Software Development",
              desc: "Create bespoke, proprietary high-performance software tailored from the ground up to address complex needs.",
              link: "/solutions/specialized/custom-software",
              icon: Code2,
              color: "text-teal-600 bg-teal-50 border-teal-100"
            },
            {
              title: "Digital Transformation Solutions",
              desc: "Modernize organizations by auditing legacy infrastructures, sunsetting obsolete systems, and organizing cloud migrations.",
              link: "/solutions/specialized/digital-transformation",
              icon: RefreshCw,
              color: "text-sky-600 bg-sky-50 border-sky-100"
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <a 
                key={idx} 
                href={item.link}
                className="group block bg-white border border-gray-100 p-6 rounded-[24px] hover:shadow-md hover:border-gray-200 transition"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-4 transition ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition flex items-center gap-2">
                  {item.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                </h3>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </a>
            );
          })}
        </div>
      </div>

      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Organization Ready for a Specialized Enterprise Upgrade?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Building bespoke, proprietary technological solutions allows organizations to unlock massive hidden efficiencies, bypass monthly SaaS licensing, and build deep barriers to competition.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your workflows are bottlenecked by off-the-shelf software limitations.",
            "You pay mounting monthly per-user subscription fees for commercial products.",
            "Your departments are working in isolated data silos, causing manual communication gaps.",
            "Legacy systems are slow, prone to errors, and highly insecure against modern threats.",
            "Integrating custom third-party systems, custom VOIP, or internal databases is impossible.",
            "Executive leadership cannot get aggregated, accurate real-time metrics instantly."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-blue-500 font-bold shrink-0">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
              </span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization experiences two or more of these operational challenges, you are ready for a custom technological system with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book an Enterprise Architecture Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="SPECIALIZED SOLUTIONS"
      title="High-Ticket Custom Technology Engineered to Modernize Enterprises"
      description="TOFU doesn't sell software—we engineer custom digital solutions that transform businesses. We construct scalable, highly-available, and proprietary platforms to accelerate operations, unify data layers, and secure technology assets."
      whyMattersTitle="Why Custom Technology Solutions Matter"
      whyMattersDesc="Generic software packages force complex corporate processes into rigid templates. This creates operational friction, forces staff into manual data duplication, and drains budgets with perpetual per-user licensing fees. Custom technological architecture integrates seamlessly with your proprietary operations, giving you absolute ownership of secure, high-performance business software."
      challenges={[
        "Fragmented, isolated data across multiple business silos",
        "Inefficient workflows not addressed by commercial software platforms",
        "High recurring licensing overhead draining enterprise technology budgets",
        "Slow legacy software slowing down staff productivity and client delivery",
        "Difficulty enforcing regulatory data privacy and auditing security",
        "Brittle interfaces causing persistent data tracking failures"
      ]}
      solutions={[
        {
          title: "Bespoke System Development",
          desc: "We design and engineer enterprise-grade CRMs, ERPs, SaaS applications, and custom databases from scratch."
        },
        {
          title: "API Architecture & Connection",
          desc: "Build highly available API gateways, connect legacy servers, and bridge cloud platforms securely."
        },
        {
          title: "Process Workflow Automation",
          desc: "Deploy automated multi-level approval layers, digital document generation pipelines, and automated triggers."
        },
        {
          title: "Cognitive AI Integration",
          desc: "Deploy context-aware RAG pipelines, fine-tuned open-source LLMs, and real-time analytical forecasts."
        }
      ]}
      whatsIncluded={[
        "Custom Database Schema Engineering",
        "High-Performance System Architecture",
        "Seamless Cross-Platform Integrations",
        "Granular Role-Based Permissions",
        "Interactive Executive Visual Analytics",
        "Complete Intellectual Property Ownership",
        "Zero-Downtime Migration Services",
        "Proactive 24/7 SLA Engineering Support"
      ]}
      benefits={[
        "100% workflow matching with proprietary processes",
        "Complete data sovereignty and maximum encryption security",
        "Massive long-term operational cost reduction",
        "Instant real-time executive dashboard reporting",
        "Sub-millisecond software processing speed",
        "Absolute freedom to update features without limits"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "High-Growth Technology Pioneers",
        "Medium to Large-Scale Global Enterprises",
        "Healthcare & Patient Service Networks",
        "Finance & Asset Investment Firms",
        "Multi-Location Logistics Operators",
        "Regulatory & Legal Corporate Groups"
      ]}
      process={[
        { title: "1. Discover", desc: "Detailed technical audits, process mapping, and architecture planning." },
        { title: "2. Design", desc: "Interactive layout prototypes, database design, and interface wiring plans." },
        { title: "3. Build", desc: "Clean, performant TypeScript coding, rigorous API builds, and secure access settings." },
        { title: "4. Deploy", desc: "Zero-downtime database migrations, staging verification, cloud deployment, and user onboarding." },
        { title: "5. Grow", desc: "Continuous scale adjustments, regular feature enhancements, and proactive SLA support." }
      ]}
      whyChooseUs={[
        { title: "Bespoke Craftsmanship", desc: "We reject cheap templates. Every database index, API payload, and user interface is custom-coded for your organization." },
        { title: "Sovereign Asset Control", desc: "Upon final delivery, your company owns all source code, databases, and assets with zero ongoing licensing fees." },
        { title: "High-Ticket Reliability", desc: "We deploy on secure cloud clusters with failover protection, automatic backups, and low-latency servers." }
      ]}
      faqs={[
        { q: "How long does a typical specialized solution project take?", a: "Depending on system scope, custom development ranges from 8 to 24 weeks to complete rigorous auditing, prototyping, coding, testing, migrating, and launching." },
        { q: "Who owns the intellectual property?", a: "Your company retains absolute ownership of the entire custom software solution, code repositories, data configurations, and assets." },
        { q: "Can we integrate on-premise systems or existing third-party platforms?", a: "Yes. We build secure API translation gates and tunnels to synchronize modern clouds and legacy systems." }
      ]}
      relatedServices={[
        "Business Consulting",
        "AI & Automation",
        "Corporate Support Services"
      ]}
      ctaTitle="Accelerate Your Digital Modernization"
      ctaDesc="Stop accommodating generic software limitations. Partner with TOFU to engineer high-performance, proprietary solutions that scale your operations."
      customSection={customSection}
    />
  );
}
