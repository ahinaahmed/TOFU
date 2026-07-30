import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Layers, BarChart, Settings } from 'lucide-react';

export default function CRMManagement() {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      phase: "Cleanse",
      title: "Data Audit & Sanitation",
      desc: "Purging duplicate leads, validating email records, structuring broken values, and aligning custom CRM fields.",
      items: ["Duplicates removal", "Email formatting verification", "Stale lead archiving"]
    },
    {
      phase: "Route",
      title: "Lead Routing & Triggers",
      desc: "Building automatic deal assignment rules, alert triggers, and stage progression logs inside the CRM environment.",
      items: ["Assignment workflows", "Delay notification alerts", "SDR handoff rules"]
    },
    {
      phase: "Integrate",
      title: "API & Tool Connection",
      desc: "Syncing your CRM platform cleanly with email boxes, web forms, Calendly, Slack, and external databases.",
      items: ["Email sequence tracking", "Form capture setups", "Active Slack alert nodes"]
    },
    {
      phase: "Report",
      title: "Dashboard & KPI Audits",
      desc: "Setting up pipeline dashboards, rep productivity boards, and automated pipeline forecasting summaries.",
      items: ["Pipeline charts setups", "Sales rep activity logs", "Custom report deliveries"]
    }
  ];

  const customCRM = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Settings className="w-3.5 h-3.5" />
            CRM Excellence
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU CRM Lifecycle Optimization Model
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "A CRM is only as valuable as the data and workflows inside it. We turn messy databases into high-yielding engines."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx}
              onClick={() => setActivePillar(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activePillar === idx 
                  ? 'bg-white shadow-xl border-emerald-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activePillar === idx ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{pillar.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{pillar.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2 block">
                OPTIMIZATION MODULE
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {pillars[activePillar].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {pillars[activePillar].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {pillars[activePillar].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/40">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 to-teal-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-6 h-6 text-emerald-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Pipeline Health
                </h4>
              </div>
              <p className="text-xs text-emerald-100 mb-6 leading-relaxed">
                We design and manage CRM environments under tight hygiene parameters, preventing pipeline delays and clarifying representative accountability.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <BarChart className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Up to 30% faster sales handoffs via automated routing</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <BarChart className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Certified Salesforce, HubSpot, & ActiveCampaign support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="CRM MANAGEMENT"
      title="Optimize Pipelines and Automate Customer Workflows"
      description="Messy customer databases slow down sales deals. Our CRM Management services audit lead records, eliminate duplicates, map custom deal pipelines, and configure trigger-based automations, keeping Salesforce or HubSpot running as a streamlined sales engine."
      whyMattersTitle="Pristine Pipelines Accelerate Deals"
      whyMattersDesc="When CRM records are incomplete, unassigned, or outdated, lead response times drop and deals stall. Standardizing stage progression logs, lead-routing workflows, and custom contact criteria ensures your sales and marketing reps are fully coordinated."
      challenges={[
        "Messy customer databases with duplicate lead cards",
        "Leads sitting neglected with zero owner assignment",
        "Absence of deal progression notifications or alerts",
        "CRM disconnects with web forms or meeting calendars",
        "Unclear sales performance and inaccurate deal forecasts"
      ]}
      solutions={[
        {
          title: "Lead Triage & Database Hygiene",
          desc: "Validating email strings, eliminating spelling duplicates, structuring custom fields, and archiving stale leads."
        },
        {
          title: "Automated Lead Routing",
          desc: "Configuring deal assignment rules, trigger-based alerts, and SDR task notifications to minimize response delay."
        },
        {
          title: "Cross-Platform Integrations",
          desc: "Connecting your CRM seamlessly with forms, Calendly, Zoom, email clients, and Slack communication logs."
        },
        {
          title: "Custom Pipelines & Stages",
          desc: "Mapping explicit progression paths, custom properties, and deal checklists that mirror your sales cycles."
        },
        {
          title: "Reporting & Forecast Dashboards",
          desc: "Setting up pipeline charts, sales activity trackers, and automated deal summaries for management audits."
        }
      ]}
      whatsIncluded={[
        "CRM Performance Audit",
        "Lead Routing Mappings",
        "Duplicates Cleansing Run",
        "Platform Integrations Setup",
        "Sales Report Layouts",
        "Automated Stage Alerts"
      ]}
      benefits={[
        "Frictionless, fully automated lead assignments",
        "Drastically reduced lead response times",
        "Pristine pipeline transparency for managers",
        "High-integrity databases free of duplicates"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "HubSpot and Salesforce Users",
        "High-Growth Sales Agencies",
        "Startups managing outreach pipelines",
        "B2B service providers scaling leads",
        "Distributed marketing and SDR teams"
      ]}
      process={[
        {
          title: "1. Pipeline Discovery",
          desc: "We analyze your database records, current stage workflows, permission settings, and tool bottlenecks."
        },
        {
          title: "2. Cleanse & Structure",
          desc: "Purge duplicates, validate records, map custom lead fields, and restructure deal taxonomy."
        },
        {
          title: "3. Automation Setup",
          desc: "Deploy automated assignment rules, Slack notifications, draft templates, and tool integrations."
        },
        {
          title: "4. Continuous Maintenance",
          desc: "Conduct weekly database checks, record updates, pipeline reports, and system optimization runs."
        }
      ]}
      whyChooseUs={[
        {
          title: "Certified CRM Specialists",
          desc: "Our specialists hold certified training credentials on leading corporate CRM ecosystems."
        },
        {
          title: "Process Improvement Focus",
          desc: "We go beyond entering records—we build intelligent processes to automate repetitive SDR and sales tasks."
        }
      ]}
      faqs={[
        {
          q: "Can you help migrate our data from spreadsheets to HubSpot?",
          a: "Yes. We validate your spreadsheet columns, map standard field headers, and safely import leads with zero data loss."
        },
        {
          q: "Which CRMs do you support?",
          a: "We specialize in Salesforce, HubSpot, ActiveCampaign, Pipedrive, Zoho, and Monday.com sales boards."
        }
      ]}
      relatedServices={[
        "Data Entry & Data Management",
        "Appointment Setting & Lead Support",
        "Administrative Support"
      ]}
      ctaTitle="Accelerate Your Sales Velocity Today"
      ctaDesc="Stop losing high-value deals to disorganized databases. Partner with TOFU to implement a pristine, highly-automated CRM engine."
      customSection={customCRM}
    />
  );
}
