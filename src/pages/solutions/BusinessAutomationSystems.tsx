import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessAutomationSystems() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Organization Ready for End-to-End Automation?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Moving beyond simple Zapier scripts requires robust, server-side workflow engines, custom triggers, and secure database synchronizations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your employees spend hours daily manually copying data between email, CRM, and files.",
            "You experience frequent operational errors (e.g., missed billing, incorrect delivery details).",
            "Compiling regular client contracts, reports, or invoices is slow and highly repetitive.",
            "Approvals for purchases, designs, or hires frequently bottleneck in busy email inboxes.",
            "Your team cannot track operational turnaround times or efficiency metrics.",
            "Simple, commercial automation scripts (like Zapier) fail or hit restrictive multi-step limits.",
            "You cannot sync real-time alerts to communications channels when database thresholds trigger.",
            "Your core operational workflows rely heavily on key individual staff members remembering steps."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these operational bottlenecks, you are ready for advanced business automation.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request an Operational Automation Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="BUSINESS AUTOMATION SYSTEMS"
      title="Bespoke Business Automation to Eliminate Manual Overhead"
      description="TOFU doesn't just automate tasks—we engineer frictionless operational workflows. We build advanced server-side automated rules, robotic process layers, and secure document generators to run your business smoothly."
      whyMattersTitle="Why Business Automation Matters"
      whyMattersDesc="Repetitive manual work delays operations, introduces human errors, and burns out valuable personnel. Simple commercial automation templates are often fragile, breaking on minor format updates or crashing under heavy data volumes. Bespoke automation platforms provide reliable, high-throughput engines that execute complex operations, sync data across isolated apps, and let your teams focus on strategic tasks."
      challenges={[
        "Massive chunks of payroll wasted on repetitive manual data sorting",
        "Costly operational errors from manual double-keying across software",
        "Severe bottlenecks in multi-department approvals and document drafting",
        "Fragile, third-party automation tools crashing under data load spikes",
        "Inability to audit operational actions or trace process failures",
        "Extremely slow service delivery times leading to client dissatisfaction"
      ]}
      solutions={[
        {
          title: "Automated Document Pipelines",
          desc: "Generate professional contracts, invoices, and compliance paperwork instantly using dynamic data inputs and pre-approved layouts."
        },
        {
          title: "Robotic & System Synchronization",
          desc: "Connect isolated web applications, custom databases, and legacy servers using robust queue-based sync engines."
        },
        {
          title: "Intelligent Notification Engines",
          desc: "Configure behavior-triggered SMS, email, and internal (Slack/Teams) alerts to keep stakeholders immediately informed."
        },
        {
          title: "Bespoke Rule & Approval Gateways",
          desc: "Build automated, multi-level approval hierarchies for procurements, hiring steps, and operational transitions."
        }
      ]}
      whatsIncluded={[
        "Custom Document Generators",
        "App-to-App System Integrators",
        "Queue-Based Database Syncs",
        "Dynamic Approval Portals",
        "Automated PDF & Email Engines",
        "Behavior-Triggered Alerts",
        "Detailed Process Activity Logs",
        "User Onboarding & Documentation"
      ]}
      benefits={[
        "Immediate drop in operational turnaround times",
        "Zero human error across automated pipelines",
        "Significantly reduced overhead and operational costs",
        "Elimination of repetitive, low-value work",
        "Complete scannability of operational histories",
        "Ability to scale volumes with zero head-count expansion"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "High-Volume Professional Agencies",
        "Finance & Asset Allocators",
        "Procurement & Supply Chain Teams",
        "Real Estate & Property Operators",
        "Enterprise Legal & Audit Divisions",
        "Fast-Scaling E-Commerce Retailers"
      ]}
      process={[
        { title: "1. Discover", desc: "Audit manual workflows, map out operational logic bottlenecks, and list connected tools." },
        { title: "2. Design", desc: "Draft visual process flowcharts, outline security parameters, and plan API mappings." },
        { title: "3. Build", desc: "Develop secure queue-based triggers, code dynamic generators, and establish error handlers." },
        { title: "4. Deploy", desc: "Orchestrate automated microservices, run test payloads, and verify cross-platform responses." },
        { title: "5. Grow", desc: "Review processing speed, refine automation rules based on feedback, and add new integration flows." }
      ]}
      whyChooseUs={[
        { title: "Bespoke & Boundless", desc: "We design custom engines with no limits on processing volumes, multi-step branches, or file types." },
        { title: "Reliability Focus", desc: "Our automation pipelines utilize robust server architectures with automated retries and dead-letter queues." },
        { title: "confidential & Secure", desc: "We implement advanced encryption, enterprise access controls, and strict data protection practices." }
      ]}
      faqs={[
        { q: "Can custom automation replace tools like Zapier?", a: "Yes. Zapier is great for simple, low-volume actions. However, bespoke systems are significantly more reliable, offer advanced error-handling, support multi-conditional branches, and eliminate expensive monthly usage fees." },
        { q: "How do you handle errors if a connected system fails?", a: "Our systems utilize secure processing queues. If an external API crashes, the task is safely held and retried automatically at intervals, with alert flags raised to your team." },
        { q: "Can you automate legacy systems that don't have public APIs?", a: "Yes. We can implement robotic processing scripts, custom web scrapers, or secure intermediate databases to extract and push data safely." }
      ]}
      relatedServices={[
        "CRM Development",
        "API Development & Integration",
        "Enterprise Dashboard & BI Solutions",
        "Custom Software Development"
      ]}
      ctaTitle="Streamline Your Business Operations Today"
      ctaDesc="Stop fighting manual bottlenecks. Partner with TOFU to engineer high-throughput, custom automation systems built for effortless scale."
      customSection={customSection}
    />
  );
}
