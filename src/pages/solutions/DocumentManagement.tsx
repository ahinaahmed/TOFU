import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, FileSpreadsheet, Lock, FileText } from 'lucide-react';

export default function DocumentManagement() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      phase: "Capture",
      title: "Data Ingest & Cataloging",
      desc: "Structuring digital and physical receipts, business files, contracts, or vendor reports into normalized formats (PDF, DOCX) with precise metadata tag grids.",
      items: ["Metadata tagging layouts", "PDF normalization formats", "Source files categorizing"]
    },
    {
      phase: "Organize",
      title: "Taxonomy & Directory Structuring",
      desc: "Setting up secure corporate directory structures (Google Drive, OneDrive, SharePoint) using standard folder taxonomy and access rights.",
      items: ["Standard naming formats", "Folder permission matrices", "Archive structure setup"]
    },
    {
      phase: "Control",
      title: "Revision & Lifecycle Checks",
      desc: "Handling document revision histories, tracking approval states, and managing draft transitions for corporate SOPs and legal contracts.",
      items: ["Version history audit log", "Approval workflow checklists", "Contract milestone alarms"]
    },
    {
      phase: "Secure",
      title: "Access Permissions Audits",
      desc: "Performing regular directory file access audits to remove stale shares, lock confidential folders, and encrypt corporate files.",
      items: ["Stale access purge runs", "Confidentiality permission lock", "Audit trail logs setup"]
    }
  ];

  const customLifecycle = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Lock className="w-3.5 h-3.5" />
            Governance Core
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Corporate Document Lifecycle Architecture
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Eliminate lost records, permission leaks, and outdated templates. Establish structured, secure archives."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {stages.map((stage, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStage(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStage === idx 
                  ? 'bg-white shadow-xl border-indigo-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStage === idx ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{stage.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{stage.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                GOVERNANCE MODEL
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {stages[activeStage].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {stages[activeStage].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {stages[activeStage].items.map((item, idx) => (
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
                <FileSpreadsheet className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Operational Trust
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                We manage files under strict confidentiality criteria, setting up audit logs and taxonomies that streamline team collaboration.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Comprehensive directory file access and log tracking</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Standard corporate folder structure templates</span>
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
      badge="DOCUMENT MANAGEMENT"
      title="Govern Contracts, SOPs, and Corporate Documents with Absolute Order"
      description="Lost files and disorganized folders stall operational speed. Our Document Management services design secure folder structures, implement file name standards, manage version controls, and conduct access audits, ensuring corporate documentation is clean, searchable, and secure."
      whyMattersTitle="Secure, Scalable Directories"
      whyMattersDesc="Administrative teams waste valuable hours daily searching for misplaced files, contracts, or draft SOPs. Implementing a clean taxonomy, strict revision protocols, and robust file access rules guarantees operational speed and minimizes security risks."
      challenges={[
        "Scattered files in personal Google Drives",
        "Stale and outdated SOP draft versions",
        "Accidental sharing of sensitive HR folders",
        "Inconsistent file naming blocking file searches",
        "Loss of critical corporate contracts and agreements"
      ]}
      solutions={[
        {
          title: "Folder Taxonomy Formulation",
          desc: "Designing and implementing clean folder architectures in OneDrive, SharePoint, or Google Drive."
        },
        {
          title: "SOP & Draft Version Control",
          desc: "Managing document revision histories, tracking edits, and archiving superseded guidelines."
        },
        {
          title: "Metadata & Tag Standards",
          desc: "Adding index fields, document categories, and metadata parameters to make file searches instant."
        },
        {
          title: "Confidential Access Auditing",
          desc: "Regularly auditing file sharing permissions, locking down HR/Finance files, and purging inactive links."
        },
        {
          title: "Physical to Digital Scanning Support",
          desc: "Digitizing paper records, extracting data via high-quality scanning software, and archiving files."
        }
      ]}
      whatsIncluded={[
        "Filing Taxonomy Designs",
        "Folder Permission Grids",
        "SOP Version Dashboards",
        "Naming Conventions Guide",
        "Document Audit Reports",
        "Weekly Permission Audits"
      ]}
      benefits={[
        "Dramatically faster file search times",
        "Secure archives with zero accidental public shares",
        "Pristine tracking of draft revisions and histories",
        "Standardized on-brand template repositories"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "HR & Administrative Teams",
        "Legal & Regulatory Departments",
        "Distributed Teams managing files",
        "SMEs auditing directory security",
        "Startups setting up cloud folders"
      ]}
      process={[
        {
          title: "1. Directory Analysis",
          desc: "We review existing files, document naming drift, permission overlaps, and security vulnerabilities."
        },
        {
          title: "2. Hierarchy Designing",
          desc: "Establish folder architectures, standard naming structures, and permission control guidelines."
        },
        {
          title: "3. Cleanse & Relocate",
          desc: "Relocate files into organized folders, rename old files, and apply metadata tags."
        },
        {
          title: "4. Maintenance Auditing",
          desc: "Conduct routine perm checks, draft audits, backlog processing, and tag verification."
        }
      ]}
      whyChooseUs={[
        {
          title: "Security & Permission Experts",
          desc: "We design structures that enforce the Principle of Least Privilege, protecting your corporate assets."
        },
        {
          title: "SaaS Tools Mastery",
          desc: "We are experts in setting up Google Workspace Shared Drives, Microsoft SharePoint, and Box Enterprise."
        }
      ]}
      faqs={[
        {
          q: "How do you secure access to sensitive folders?",
          a: "We map access permissions based on role matrices, ensuring confidential files are viewable only by approved personnel."
        },
        {
          q: "Can you help migrate our files to a new platform?",
          a: "Yes. We manage end-to-end migrations, verifying that folder permissions and file metadata remain intact."
        }
      ]}
      relatedServices={[
        "Administrative Support",
        "Data Entry & Data Management",
        "Back Office Operations"
      ]}
      ctaTitle="Organize and Secure Your Document Library"
      ctaDesc="Stop wasting hours searching for contracts or drafts. Partner with TOFU to implement pristine, secure document directories."
      customSection={customLifecycle}
    />
  );
}
