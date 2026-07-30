import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Server, Layers, Cpu } from 'lucide-react';

export default function BackOfficeOperations() {
  const [activeSegment, setActiveSegment] = useState(0);

  const segments = [
    {
      phase: "HR",
      title: "HR Admin Assistance",
      desc: "Logging candidate files, drafting template onboarding documents, verifying timesheets, and auditing team registers.",
      items: ["Onboarding templates", "Timesheet validation", "Candidate log checks"]
    },
    {
      phase: "Billing",
      title: "Billing & Invoicing Cycles",
      desc: "Formatting client invoices, validating expenses, uploading logs into systems, and monitoring collections schedules.",
      items: ["Invoice formatting", "Expense validation logs", "Collections trackers"]
    },
    {
      phase: "Directory",
      title: "Document Governance & SOPs",
      desc: "Drafting, categories, and version tracking corporate SOP libraries and contract archives cleanly.",
      items: ["SOP revision checks", "Directorytaxonomy maps", "Permission level checks"]
    },
    {
      phase: "Data",
      title: "Database Hygiene Audits",
      desc: "Weekly audits of CRM lead pipelines, inventory catalogs, and corporate databases to eliminate spelling duplicates.",
      items: ["Database cleanup loops", "Deduplication checks", "Email validity audits"]
    }
  ];

  const customOperations = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            Flagship Pod
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Integrated Back-Office Pod
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "We construct and run a multi-functional back-office engine, handling the routine tasks that keep a business moving."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {segments.map((seg, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveSegment(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeSegment === idx 
                  ? 'bg-white shadow-xl border-indigo-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeSegment === idx ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{seg.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{seg.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                INTEGRATED UNIT MODULE
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {segments[activeSegment].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {segments[activeSegment].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {segments[activeSegment].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/40">
                  <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 to-blue-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Server className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Full Back-Office Pod
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                Reduce structural friction. We combine HR, invoicing, compliance registers, and routine tasks into a unified, high-performing operational pod.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <Layers className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Comprehensive, cross-functional SLA-driven coverage</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <Layers className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Eliminate recruitment overhead for administrative roles</span>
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
      badge="BACK OFFICE OPERATIONS"
      title="The Master Operational Engine Driving Back-Office Success"
      description="Administrative drift stalls corporate growth. Our Back Office Operations integrate HR administrative support, invoicing, document archiving, compliance registers, and database hygiene into a unified, SLA-driven back-office pod."
      whyMattersTitle="Unified Operations Drive Scale"
      whyMattersDesc="When HR files, billing, and document databases are managed in isolated silos, errors and delays compound. Merging back-office activities under one professional, metrics-driven operations pod guarantees efficiency and accelerates growth."
      challenges={[
        "Fragmented, sluggish HR administrative procedures",
        "Inefficient client billing causing collection delays",
        "Scattered documents and outdated version SOPs",
        "Littered database records slowing sales pipelines",
        "High management friction coordinating multiple back-office roles"
      ]}
      solutions={[
        {
          title: "HR Administrative Assistance",
          desc: "Filing candidate records, organizing onboarding files, checking timesheets, and updating internal profiles."
        },
        {
          title: "Billing & Collections Support",
          desc: "Drafting client invoices, compiling expenses, logging data into billing tools, and tracking payment runs."
        },
        {
          title: "Document Archives & SOPs",
          desc: "Drafting, structuring, and version-tracking Standard Operating Procedures (SOPs) and contract directories."
        },
        {
          title: "Database Sanitation & Auditing",
          desc: "Conducting regular audits of lead pipelines, contacts lists, and inventory catalogs to eliminate duplicate entries."
        },
        {
          title: "SLA-Driven Pod Leadership",
          desc: "Running full-stack back-office task queues under strict turnaround and accuracy assurances."
        }
      ]}
      whatsIncluded={[
        "HR Administration Audits",
        "Billing Workflow Formulations",
        "SOP Document Libraries",
        "Duplicates Cleansing Runs",
        "Custom Back-Office Dashboards",
        "Weekly Operational Reviews"
      ]}
      benefits={[
        "Drastically reduced administrative overhead",
        "SLA-driven invoicing and timesheet logging",
        "Pristine, secure, and searchable document directories",
        "A highly-automated, integrated back-office engine"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Expanding Mid-Market Enterprises",
        "SMEs restructing administrative divisions",
        "Distributed teams scaling back-offices",
        "Startups establishing repeatable playbooks",
        "Consultancy and B2B outfits"
      ]}
      process={[
        {
          title: "1. Diagnostic Audit",
          desc: "We analyze your HR files, billing templates, document systems, and database quality to locate friction points."
        },
        {
          title: "2. SOP Blueprinting",
          desc: "Draft comprehensive resolution playbooks, file taxonomy standards, and email response guides."
        },
        {
          title: "3. Pod Integration",
          desc: "Deploy cross-functional back-office specialists, share secure software access, and run mock pilot runs."
        },
        {
          title: "4. Metric-Driven Execution",
          desc: "Launch daily task management, tracking error rates, invoice timing, and directory compliance."
        }
      ]}
      whyChooseUs={[
        {
          title: "Flagship Integrated Pods",
          desc: "We go beyond isolated tasks—we build fully-integrated back-office engines that support company expansion."
        },
        {
          title: "Strict SLA Accountability",
          desc: "All back-office activities proceed under strict quality scorecards and turnaround time metrics."
        }
      ]}
      faqs={[
        {
          q: "What billing and HR tools do you support?",
          a: "We work directly with Deel, Gusto, QuickBooks, Xero, HubSpot, Salesforce, Google Workspace, and SharePoint."
        },
        {
          q: "How do you protect sensitive employee and invoice data?",
          a: "We enforce strict credential security checks, data permission controls, and NDA standards across all personnel."
        }
      ]}
      relatedServices={[
        "Administrative Support",
        "Business Process Outsourcing (BPO)",
        "Document Management"
      ]}
      ctaTitle="Accelerate Growth with a High-Velocity Back Office"
      ctaDesc="Contain structural costs and eliminate administrative friction. Partner with TOFU to deploy your elite back-office operations pod today."
      customSection={customOperations}
    />
  );
}
