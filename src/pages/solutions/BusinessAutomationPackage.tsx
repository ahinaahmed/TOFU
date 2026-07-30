import React from 'react';
import { Zap, Settings, Cpu, LineChart, Database, Network } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessAutomationPackage() {
  return (
    <ServiceTemplate
      badge="BUSINESS AUTOMATION PACKAGE"
      title="Streamline Workflows & Eliminate Repetitive Manual Operations"
      description="Manual work is the silent killer of organizational productivity. Tasks like copying data across multiple disconnected software platforms, manually composing repeat emails, and organizing paper invoices bleed hundreds of valuable human hours weekly. Our Business Automation Package is designed to audit your operational workflows, build customized automation scripts, synchronize separate database layers, and install smart notification triggers to run your company at peak efficiency."
      whyMattersTitle="Unlocking Scale Through Workplace Autonomy"
      whyMattersDesc="Scaling your business shouldn't mean scaling your operational overhead. By automating manual pipelines, you eliminate human error, accelerate operational speeds, and free up your teams to focus on high-value strategy and customer relationships rather than spreadsheet data entries."
      challenges={[
        "Employees spending hours daily on tedious double-data entry across multiple apps",
        "Slow document routing (invoices, approvals, onboarding) that delays client execution",
        "Operational errors caused by manual typing, leading to financial and scheduling mistakes",
        "Lack of centralized tracking, making it impossible to audit process bottlenecks in real-time"
      ]}
      solutions={[
        {
          title: "End-to-End Workflow Integration",
          desc: "We connect your CRM, accounting tools, scheduling apps, and internal communication platforms (Slack, Teams) so data flows dynamically across systems without human intervention.",
          icon: Zap,
          color: "text-amber-600 bg-amber-50 border-amber-100"
        },
        {
          title: "Custom Automation Bots & Scripts",
          desc: "We build dedicated software scripts to automate data scraping, run weekly PDF invoice generations, handle bulk customer data uploads, and trigger automated support responses.",
          icon: Settings,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Intelligent Document Automation",
          desc: "Implement automated file sorting, document tagging, signature routing, and digital contract checks, streamlining HR, finance, and procurement operations.",
          icon: Cpu,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "Centralized Operations Dashboard",
          desc: "We deploy a clean, real-time visual interface displaying current workflow queue sizes, completed tasks, error logs, and system health metrics for complete oversight.",
          icon: LineChart,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        }
      ]}
      benefits={[
        "Saves Thousands of Valuable Employee Labor Hours Annually",
        "Eliminates 100% of Human Typos, Data Entry Gaps, and Copy-Paste Errors",
        "Accelerates Document Processing (Invoices, Approvals, Contracts) from Days to Seconds",
        "Maintains Complete Real-Time Compliance with Secure Process Audit Trails",
        "Enables Business Scaling without Needing to Double Operational Headcount",
        "Triggers Smart Real-Time Alerts on Crucial Operational Failures"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "High-Growth Operations, Logistics, and Supply Chain Departments",
        "Busy HR and Recruitment Teams Managing Large Employee/Candidate Flows",
        "Finance and Accounting Agencies Overloaded with Manual Billing and Invoice Entry",
        "Customer Support Teams Looking to Automate Ticket Routing and Basic Responses"
      ]}
      process={[
        { title: "1. Operational Process Audit", desc: "TOFU's automation engineers review your daily workflows to identify high-impact, low-friction tasks primed for immediate automation." },
        { title: "2. Architecture & Mapping", desc: "We map out visual workflow routing diagrams, select integration strategies (webhooks, API endpoints, cron scripts), and define security clearances." },
        { title: "3. Development & Scripting", desc: "We write clean automation scripts, configure API connectors, build document processing blocks, and conduct rigorous edge-case testing." },
        { title: "4. Training, Deployment, & Launch", desc: "We deploy the automation engines on secure, redundant cloud servers, connect real-time monitoring panels, and host team alignment training sessions." }
      ]}
      whyChooseUs={[
        { title: "Bespoke Coded Integrations", desc: "We don't just rely on expensive, rigid no-code templates that charge per-use fees. We write custom code that runs infinitely without additional costs." },
        { title: "Security and Audit Focus", desc: "All data handling systems use encrypted access codes and maintain detailed access logs to comply with strict security standards." },
        { title: "Measurable Labor Savings", desc: "We provide an operational ROI dashboard showing you exactly how many hours your company has reclaimed thanks to our scripts." }
      ]}
      faqs={[
        { q: "Will our team need coding knowledge to use these automations?", a: "Not at all. We handle all backend development and server deployments. Your team interacts with familiar apps, receiving simple Slack notifications or viewing a beautiful visual dashboard." },
        { q: "How do you handle security credentials for our corporate software?", a: "We prioritize absolute security. All API tokens, passwords, and service account keys are stored inside industry-standard encrypted cloud key vaults (like Google Secret Manager) with strict read-only access layers." },
        { q: "Can we automate legacy software that does not have an API?", a: "Yes. In cases where legacy programs lack standard APIs, we can explore custom RPA (Robotic Process Automation) scripts or design custom database sync gateways." }
      ]}
      relatedServices={[
        "AI & Automation",
        "Specialized Solutions",
        "Business Consulting"
      ]}
      ctaTitle="Tired of Tedious Copy-Paste Tasks?"
      ctaDesc="Let's build a smart, autonomous business together. Contact TOFU's workflow automation experts today for a free workflow audit."
    />
  );
}
