import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Database, CheckSquare, Search } from 'lucide-react';

export default function DataEntryManagement() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      phase: "Ingest",
      title: "Data Acquisition & Input",
      desc: "Entering customer, product, and financial logs from digital, scanned, or manual source records into CRM systems and databases with high accuracy.",
      items: ["Format validation checks", "Manual record lookup", "Batch uploads setup"]
    },
    {
      phase: "Clean",
      title: "Cleanse & Deduplicate",
      desc: "Iteratively crawling records to locate spelling duplicates, broken emails, invalid formats, and blank contact logs.",
      items: ["Duplicates purging", "Email verification audits", "Outdated records flagging"]
    },
    {
      phase: "Migrate",
      title: "System Synchronization",
      desc: "Structuring, mapping, and migrating file collections and database records from legacy storage into cloud software.",
      items: ["Fields mapping", "CSV schema validation", "Transfer check logs"]
    },
    {
      phase: "Govern",
      title: "Data Audit Safeguards",
      desc: "Setting up recurring data checks, QA scorecards, and metadata protocols to prevent formatting decay.",
      items: ["Accuracy scorecard check", "Weekly hygiene run", "Secure permission lock"]
    }
  ];

  const customDataQuality = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Database className="w-3.5 h-3.5" />
            High Accuracy
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Corporate Data Quality Model
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "High-integrity databases empower high-impact execution. Poor data slows business growth."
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
                  ? 'bg-white shadow-xl border-blue-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStage === idx ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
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
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2 block">
                QUALITY MODULE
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-blue-50/50 p-3 rounded-xl border border-blue-100/40">
                  <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <CheckSquare className="w-6 h-6 text-blue-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Operational Core
                </h4>
              </div>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed">
                We govern your business records under tight QA protocols, removing duplicate friction and accelerating sales pipelines.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <Search className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>99.9% input accuracy rates with strict validation checks</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <Search className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Secure, encrypted credential management environments</span>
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
      badge="DATA ENTRY & DATA MANAGEMENT"
      title="Organize, Cleanse, and Govern Your Corporate Records"
      description="Poor data decays business growth. Our Data Entry & Data Management services provide highly structured input, database cleanup, deduplication, and records mapping, ensuring your CRM systems, inventories, and directories are accurate and trustworthy."
      whyMattersTitle="Information Quality Drives Growth"
      whyMattersDesc="Administrative pipelines stall when databases are littered with duplicates, missing fields, or invalid emails. Implementing disciplined data input, verification routines, and schema alignment keeps your sales, marketing, and reporting teams running fast."
      challenges={[
        "Incomplete CRM lead cards delaying sales",
        "Littered spreadsheet records with spelling duplicates",
        "Invalid customer email addresses triggering bounces",
        "Legacy system migration with high data loss risk",
        "Massive backlogs of unscanned paper invoices"
      ]}
      solutions={[
        {
          title: "High-Accuracy Data Ingestion",
          desc: "Keying invoices, lead details, or inventory updates from sources into cloud databases."
        },
        {
          title: "Database Hygiene & Deduplication",
          desc: "Iteratively reviewing databases to eliminate duplicate records, verify email strings, and fill empty cells."
        },
        {
          title: "System Mapping & Migrations",
          desc: "Validating schemas, translating field headers, and migrating structured datasets securely to new platforms."
        },
        {
          title: "Data Extracting & Scraping",
          desc: "Compiling business datasets from target web registers, directories, or PDF indexes into structured sheets."
        },
        {
          title: "Ongoing System Maintenance",
          desc: "Setting up recurring audit protocols, formatting guidelines, and weekly validation updates."
        }
      ]}
      whatsIncluded={[
        "Database Audit Report",
        "Data Ingestion Workflows",
        "Cleaning & Deduplication Run",
        "Fields Mapping Schema",
        "Hygiene Scorecards Plan",
        "SOP Formatting Rules"
      ]}
      benefits={[
        "99.9% database entry and formatting accuracy",
        "Drastically lower outreach bounce rates via clean lists",
        "Frictionless CRM pipelines with fully populated cards",
        "Structured, migration-ready dataset architectures"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Sales & Outbound Marketing Teams",
        "E-commerce Brands with large catalogs",
        "Real Estate Agencies managing property cards",
        "Finance Teams compiling massive logs",
        "SMEs moving legacy files to the Cloud"
      ]}
      process={[
        {
          title: "1. Dataset Diagnosis",
          desc: "We analyze your database fields, spelling drift, missing entries, and mapping schemas."
        },
        {
          title: "2. Rule Formulation",
          desc: "Map layout schemas, verify data taxonomy standards, and establish QA check procedures."
        },
        {
          title: "3. Cleanse & Populate",
          desc: "Deploy data specialists to process datasets, purge duplicates, and enter missing values."
        },
        {
          title: "4. Systematic Auditing",
          desc: "Perform regular accuracy checkups, log audit reviews, and validation tasks."
        }
      ]}
      whyChooseUs={[
        {
          title: "Double-Validation Auditing",
          desc: "Our data workflows involve multi-person validation audits, guaranteeing pristine entry accuracy."
        },
        {
          title: "High-Security Standards",
          desc: "We prioritize your corporate confidentiality, implementing strict access control checks."
        }
      ]}
      faqs={[
        {
          q: "What CRM platforms do you support?",
          a: "We work extensively in Salesforce, HubSpot, ActiveCampaign, Pipedrive, Zoho CRM, and Excel/Google Sheets."
        },
        {
          q: "How do you guarantee input accuracy?",
          a: "Every data processing batch follows strict double-entry checks, schema validations, and audit sampling."
        }
      ]}
      relatedServices={[
        "CRM Management",
        "Document Management",
        "Administrative Support"
      ]}
      ctaTitle="Power Decisions with High-Integrity Data"
      ctaDesc="Eliminate outdated, scattered, or duplicate records. Partner with TOFU to establish robust database quality systems."
      customSection={customDataQuality}
    />
  );
}
