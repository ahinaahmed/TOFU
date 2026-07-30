import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function InternationalProcurement() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU Global Procurement Excellence Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Procurement Excellence Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Plan</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Procurement Strategy<br/>
                Supplier Requirements<br/>
                Budget Planning<br/>
                Purchasing Objectives
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Source</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Supplier Identification<br/>
                RFQ Management<br/>
                Vendor Evaluation<br/>
                Quotation Comparison
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Coordinate</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Supplier Comms<br/>
                Documentation Prep<br/>
                Purchase Orders<br/>
                Workflow Management
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Monitor</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Supplier Performance<br/>
                Procurement KPIs<br/>
                Delivery Tracking<br/>
                Sourcing Cost Analysis
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Supplier Relationships<br/>
                Process Improvement<br/>
                Procurement Efficiency<br/>
                Long-Term Value Setup
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Procurement Process Supporting Business Growth?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          An inefficient procurement process can increase costs, delay operations, and weaken supplier relationships.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Supplier selection lacks a structured evaluation process",
            "Procurement documentation is inconsistent",
            "Quotations are difficult to compare",
            "Overseas supplier communication is inefficient",
            "Purchasing approvals take too long",
            "Procurement performance is rarely measured",
            "Supplier records are scattered across multiple systems",
            "Procurement decisions rely on manual processes"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these challenges, it's time for a Global Procurement Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a Global Procurement Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="INTERNATIONAL PROCUREMENT SUPPORT"
      title="Build a Smarter Global Procurement Process"
      description="International procurement involves more than purchasing products. Businesses must identify reliable suppliers, compare quotations, evaluate vendors, coordinate documentation, manage communication, and ensure procurement activities align with business objectives."
      whyMattersTitle="Why International Procurement Matters"
      whyMattersDesc="Reliable suppliers are the foundation of reliable businesses. Professional International Procurement Support helps organizations find qualified suppliers, improve purchasing workflows, and optimize sourcing costs."
      challenges={[
        "Difficulty finding reliable suppliers",
        "Inconsistent quotation comparisons",
        "Limited vendor evaluation",
        "Procurement delays",
        "Communication barriers with overseas suppliers",
        "Poor purchasing documentation",
        "Weak procurement workflows",
        "Supplier performance issues",
        "Unstructured procurement records",
        "Inefficient procurement coordination"
      ]}
      solutions={[
        {
          title: "Global Supplier Sourcing",
          desc: "Identify qualified manufacturers, wholesalers, distributors, service providers, and suppliers that align with your procurement requirements."
        },
        {
          title: "RFQ (Request for Quotation) Management",
          desc: "Prepare, distribute, collect, organize, and compare supplier quotations to support informed purchasing decisions."
        },
        {
          title: "Vendor Evaluation Support",
          desc: "Evaluate suppliers using structured criteria such as capabilities, certifications, responsiveness, quality systems, pricing, and business credibility. (Note: Sourcing and vendor decisions remain the client's final responsibility.)"
        },
        {
          title: "Procurement Coordination",
          desc: "Coordinate communications between buyers and suppliers throughout the procurement lifecycle to ensure smooth collaboration."
        },
        {
          title: "Purchase Documentation Support",
          desc: "Prepare and organize purchase orders, quotation records, procurement documentation, delivery schedules, and related administrative paperwork."
        },
        {
          title: "Supplier Performance Tracking",
          desc: "Monitor supplier responsiveness, delivery performance, communication quality, and procurement KPIs to support continuous improvement."
        },
        {
          title: "Procurement Workflow Development",
          desc: "Design procurement procedures, approval workflows, supplier onboarding processes, and purchasing documentation standards."
        },
        {
          title: "Procurement Reporting & Analytics",
          desc: "Generate procurement reports, supplier comparison summaries, purchasing dashboards, spending insights, and operational performance reports."
        }
      ]}
      whatsIncluded={[
        "Procurement Needs Assessment",
        "Supplier Research",
        "RFQ Coordination",
        "Vendor Comparison Matrix",
        "Procurement Documentation",
        "Supplier Communication Support",
        "Procurement Workflow Design",
        "Performance Reporting",
        "Procurement Dashboard",
        "Ongoing Procurement Coordination"
      ]}
      benefits={[
        "Better supplier selection",
        "Improved procurement efficiency",
        "Faster sourcing process",
        "Better purchasing decisions",
        "Stronger supplier relationships",
        "Reduced operational risks",
        "Improved procurement visibility",
        "Scalable procurement operations"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Manufacturers",
        "Import & Export Companies",
        "Construction Companies",
        "Retail Businesses",
        "E-commerce Brands",
        "Healthcare Organizations",
        "Hospitality Businesses",
        "Technology Companies",
        "Government Projects",
        "Enterprise Organizations"
      ]}
      process={[
        { title: "1. Procurement Assessment", desc: "Understand your purchasing objectives, product requirements, supplier criteria, budget, and procurement workflow." },
        { title: "2. Supplier Research & Evaluation", desc: "Research potential suppliers, request quotations, compare proposals, and prepare structured evaluation reports." },
        { title: "3. Procurement Coordination", desc: "Coordinate supplier communication, documentation, purchasing activities, approvals, and procurement tracking." },
        { title: "4. Performance Monitoring", desc: "Monitor procurement performance, supplier responsiveness, delivery status, and purchasing efficiency." },
        { title: "5. Continuous Procurement Improvement", desc: "Optimize procurement workflows, strengthen supplier relationships, and improve long-term sourcing performance." }
      ]}
      whyChooseUs={[
        { title: "Strategic Procurement Approach", desc: "We support procurement as a strategic business function—not simply a purchasing activity." },
        { title: "Structured Supplier Evaluation", desc: "We use organized evaluation methods to help businesses compare suppliers objectively and transparently." },
        { title: "Process-Driven Procurement", desc: "Our procurement workflows improve consistency, documentation, accountability, and operational efficiency." },
        { title: "Global Supplier Network Support", desc: "We help businesses connect with suppliers across international markets while maintaining professional coordination." },
        { title: "Long-Term Procurement Partnership", desc: "We continuously support procurement optimization as your business and sourcing requirements evolve." }
      ]}
      faqs={[
        { q: "Can TOFU find international suppliers?", a: "Yes. We research and identify manufacturers, wholesalers, distributors, and service providers based on your procurement needs." },
        { q: "Do you negotiate prices with suppliers?", a: "We can facilitate communication and coordinate procurement discussions. Final pricing negotiations and commercial agreements remain between you and the supplier." },
        { q: "Can you compare supplier quotations?", a: "Absolutely. We organize and compare quotations using structured evaluation criteria to support better purchasing decisions." },
        { q: "Do you manage the entire procurement process?", a: "We provide procurement coordination and administrative support throughout the sourcing process. Final purchasing decisions remain under your control." },
        { q: "Can you build procurement workflows for our business?", a: "Yes. We develop procurement procedures, approval workflows, supplier onboarding processes, and procurement documentation standards." }
      ]}
      relatedServices={[
        "Cross-Border Business Support",
        "International Documentation Support",
        "Global Market Research",
        "International Business Consulting",
        "Business Process Outsourcing (BPO)"
      ]}
      ctaTitle="Build a Reliable Global Procurement System"
      ctaDesc="Strong procurement processes reduce costs, improve supplier relationships, and strengthen business resilience. Partner with TOFU to streamline your international sourcing and procurement operations."
      customSection={customSection}
    />
  );
}
