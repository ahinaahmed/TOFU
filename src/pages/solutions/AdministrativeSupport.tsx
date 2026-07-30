import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Clipboard, FileCheck2, Database } from 'lucide-react';

export default function AdministrativeSupport() {
  const [activeFramework, setActiveFramework] = useState(0);

  const modules = [
    {
      category: "Formulation",
      title: "SOP & Guidelines Mapping",
      desc: "Creating step-by-step Standard Operating Procedures for internal tasks to guarantee quality and consistency across departments.",
      items: ["SOP Standard Drafting", "Quality Check Guidelines", "Workflow Documentation"]
    },
    {
      category: "Structure",
      title: "Filing & Directory Hierarchy",
      desc: "Setting up a clean, secure corporate folder hierarchy in Google Drive, OneDrive, or SharePoint with granular permissions.",
      items: ["Access Control Matrix", "Folder Taxonomy Prep", "Naming Standards Enforcement"]
    },
    {
      category: "Operations",
      title: "Meeting Operations",
      desc: "Coordinating board or departmental sessions, distributing agendas, tracking action items, and archiving meeting recordings.",
      items: ["Agenda Dissemination", "Meeting Notes & Summary", "Action Item Tracker Logs"]
    },
    {
      category: "Governance",
      title: "Internal Systems Auditing",
      desc: "Performing weekly database validation, document checks, and updating employee schedules to ensure process compliance.",
      items: ["Compliance Scorecarding", "Database Cleanup Cycles", "Administrative Audit Reports"]
    }
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Clipboard className="w-3.5 h-3.5" />
            Operational Backbone
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Administrative Governance Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "A business is only as scalable as its administrative foundation is reproducible."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {modules.map((mod, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveFramework(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeFramework === idx 
                  ? 'bg-white shadow-xl border-blue-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeFramework === idx ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{mod.category}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{mod.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2 block">
                GOVERNANCE COMPONENT
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {modules[activeFramework].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {modules[activeFramework].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {modules[activeFramework].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-blue-50/50 p-3 rounded-xl border border-blue-100/40">
                  <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 to-indigo-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileCheck2 className="w-6 h-6 text-blue-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Operational Core
                </h4>
              </div>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed">
                We establish a solid operational spine, ensuring compliance registers and documentation hierarchies support future business scale.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <Database className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Document Lifecycle Governance Protocols</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <Database className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Standardized corporate file taxonomy mapping</span>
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
      badge="ADMINISTRATIVE SUPPORT"
      title="Establish the Operational Backbone of Your Business"
      description="Administrative friction limits momentum. Our Administrative Support services build and maintain high-efficiency, reproducible workflows—including SOP formulation, document hierarchies, and meeting operations—so your organization operates seamlessly."
      whyMattersTitle="Solid Foundations Support Scale"
      whyMattersDesc="A business cannot scale on ad-hoc processes. Standardizing administrative practices, file storage taxonomies, meeting schedules, and data validation processes ensures teams move with total clarity, accuracy, and operational trust."
      challenges={[
        "Scattered files and lost corporate folders",
        "Inefficient meeting cycles with zero follow-ups",
        "Absence of Standard Operating Procedures (SOPs)",
        "Inaccurate database records causing pipeline delays",
        "High friction onboarding new administrative personnel"
      ]}
      solutions={[
        {
          title: "SOP Mapping & Formulation",
          desc: "Drafting complete, step-by-step documentation for key operations to guarantee consistency across teams."
        },
        {
          title: "Filing Taxonomy & Structuring",
          desc: "Creating high-security folder taxonomies in Google Drive, SharePoint, or Box, with rigorous naming rules."
        },
        {
          title: "Rigorous Meeting Operations",
          desc: "Scheduling, circulating slide materials, logging high-accuracy meeting minutes, and coordinating action item follow-ups."
        },
        {
          title: "Systemic Data Hygiene Services",
          desc: "Conducting recurring reviews of lead records, customer contact databases, and asset directories to purge errors."
        },
        {
          title: "Administrative Onboarding Frameworks",
          desc: "Formulating playbooks to onboard administrative specialists, decreasing training time."
        }
      ]}
      whatsIncluded={[
        "Initial Workflow Assessment",
        "SOP Documentation Templates",
        "Folder Taxonomy Blueprints",
        "Meeting Minutes Dashboard",
        "Data Hygiene Audit Plan",
        "Weekly Operational Reviews"
      ]}
      benefits={[
        "Pristine, searchable file directories across teams",
        "Dramatically reduced procedural drift through SOPs",
        "Highly-productive, well-documented meeting outcomes",
        "Clean databases ready for sales or customer outreach"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Growing Corporate Enterprises",
        "SMEs Restructuring Back-Offices",
        "Distributed Teams scaling directories",
        "Organizations seeking process audit readiness",
        "Startups building reproducible playbooks"
      ]}
      process={[
        {
          title: "1. Audit Current State",
          desc: "We analyze your folder files, database records, meeting schedules, and document practices."
        },
        {
          title: "2. Blueprint Designing",
          desc: "Create standard naming rules, folder hierarchy models, SOP styles, and communication rules."
        },
        {
          title: "3. Workflow Alignment",
          desc: "Re-organize directories, document critical SOPs, and deploy meeting tracking systems."
        },
        {
          title: "4. Maintenance Governance",
          desc: "Perform regular administrative checks, log tracking, directory hygiene audits, and SOP updates."
        }
      ]}
      whyChooseUs={[
        {
          title: "Disciplined Execution Standards",
          desc: "We don't just write SOPs—we build active governance processes to maintain directory purity and accuracy."
        },
        {
          title: "Scale-Safe Protocols",
          desc: "All administrative configurations are designed to support rapid corporate expansion without bottlenecking."
        }
      ]}
      faqs={[
        {
          q: "Can you re-organize our existing Google Drive or SharePoint?",
          a: "Yes. We specialize in audit analysis and restructuring disorganized directories into standard, secure file taxonomies."
        },
        {
          q: "How are SOPs compiled and stored?",
          a: "SOPs are authored in collaborative platforms like Notion, GitBook, or Google Docs, categorized cleanly, and linked to relevant teams."
        }
      ]}
      relatedServices={[
        "Virtual Assistant Services",
        "Document Management",
        "Back Office Operations"
      ]}
      ctaTitle="Construct an Unshakable Back-Office Backbone"
      ctaDesc="Eliminate procedural chaos and organizational drift. Partner with TOFU to implement pristine administrative systems today."
      customSection={customFramework}
    />
  );
}
