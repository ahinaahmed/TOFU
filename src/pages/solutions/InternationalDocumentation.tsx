import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function InternationalDocumentation() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU International Documentation Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU International Documentation Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Identify</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Business Requirements<br/>
                Required Documents<br/>
                International Standards<br/>
                Documentation Objectives
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Prepare</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Commercial Documents<br/>
                Contracts Drafting<br/>
                Import/Export Papers<br/>
                Compliance Records
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Review</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Strict Accuracy Check<br/>
                Standardized Formatting<br/>
                Completeness Check<br/>
                Version Control Check
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Organize</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Document Repository<br/>
                Naming Standards<br/>
                Filing Structure Setup<br/>
                Secure Access Levels
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Support</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Updates & Maintenance<br/>
                Revision Iterations<br/>
                Ongoing Support<br/>
                Business Growth Sync
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Are Your International Documents Business-Ready?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Even minor documentation errors can delay projects, disrupt international transactions, and affect business credibility.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Documents are prepared differently by different teams",
            "International paperwork often requires repeated corrections",
            "Business templates are inconsistent",
            "Contracts and commercial documents lack standard formatting",
            "Document versions are difficult to track",
            "Teams spend excessive time searching for files",
            "Compliance documents are scattered across multiple locations",
            "International partners frequently request document revisions"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these challenges, it's time for an International Documentation Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book an International Documentation Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="INTERNATIONAL DOCUMENTATION SUPPORT"
      title="Professional Documentation for Global Business Success"
      description="International business requires accurate, well-structured, and professionally prepared documentation. Whether you're working with overseas clients, suppliers, partners, or regulatory authorities, your documents must meet international standards while supporting efficient business operations."
      whyMattersTitle="Why International Documentation Matters"
      whyMattersDesc="International business depends on reliable documentation. Professional International Documentation Support helps organizations improve document accuracy, reduce administrative errors, and support international transactions with high-level credibility."
      challenges={[
        "Incomplete documentation",
        "Incorrect document formatting",
        "Missing compliance records",
        "Export and import paperwork confusion",
        "Inconsistent document standards",
        "Poor version management",
        "Cross-border documentation delays",
        "Contract preparation challenges",
        "Disorganized document storage",
        "Difficulty managing multilingual documents"
      ]}
      solutions={[
        {
          title: "Export Documentation Support",
          desc: "Prepare and organize export-related business documents, commercial paperwork, shipping documentation, and transaction records."
        },
        {
          title: "Import Documentation Support",
          desc: "Assist businesses with import documentation preparation, supplier paperwork organization, customs-related documentation, and record management."
        },
        {
          title: "Customs Documentation Guidance",
          desc: "Support document preparation and review for customs declarations, shipping documentation, commercial invoices, packing lists, and related business records. (Note: We do not provide legal or customs brokerage representation.)"
        },
        {
          title: "Commercial Documentation",
          desc: "Prepare quotations, purchase orders, invoices, delivery documentation, payment records, and other commercial business documents."
        },
        {
          title: "International Contract Documentation",
          desc: "Organize business agreements, partnership documents, service contracts, NDAs, Memorandums of Understanding (MoUs), and supporting documentation."
        },
        {
          title: "Compliance Documentation Support",
          desc: "Organize compliance records, policy documents, certifications, audit documentation, and supporting materials required for international business operations."
        },
        {
          title: "Business Documentation Review",
          desc: "Review document structure, formatting, consistency, completeness, and presentation to improve professionalism and reduce documentation errors."
        },
        {
          title: "Document Organization & Version Control",
          desc: "Develop structured filing systems, naming conventions, document tracking, revision history, and version management for international business records."
        }
      ]}
      whatsIncluded={[
        "Documentation Assessment",
        "Business Document Templates",
        "Formatting & Standardization",
        "Version Control Framework",
        "Compliance Documentation Checklist",
        "Document Organization",
        "Quality Review",
        "Multilingual Document Coordination",
        "Secure File Management Guidance",
        "Revision Support"
      ]}
      benefits={[
        "Higher documentation accuracy",
        "Better business credibility",
        "Faster document preparation",
        "Improved organization",
        "Reduced administrative risks",
        "Easier international collaboration",
        "Better compliance readiness",
        "Increased operational efficiency"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Export & Import Businesses",
        "Manufacturers",
        "Trading Companies",
        "Logistics Providers",
        "Technology Companies",
        "Professional Service Firms",
        "Healthcare Organizations",
        "NGOs",
        "Startups",
        "Enterprise Organizations"
      ]}
      process={[
        { title: "1. Documentation Assessment", desc: "Review your business requirements, document types, operational workflows, and international documentation needs." },
        { title: "2. Document Planning", desc: "Identify required documents, establish templates, define standards, and organize documentation workflows." },
        { title: "3. Preparation & Review", desc: "Prepare, organize, format, and review business documentation while maintaining consistency and professionalism." },
        { title: "4. Quality Assurance", desc: "Verify completeness, formatting, document consistency, version control, and readiness before delivery." },
        { title: "5. Ongoing Documentation Support", desc: "Support document updates, revisions, organizational improvements, and long-term document management." }
      ]}
      whyChooseUs={[
        { title: "International Business Expertise", desc: "We understand how documentation supports international trade, partnerships, and global business operations." },
        { title: "Structured Documentation Standards", desc: "Every document follows consistent formatting, organization, and business presentation standards." },
        { title: "Accuracy & Confidentiality", desc: "Business documentation is handled with professionalism, confidentiality, and attention to detail." },
        { title: "Process-Oriented Delivery", desc: "We establish documentation workflows that improve efficiency and reduce future administrative burdens." },
        { title: "Long-Term Documentation Partnership", desc: "We help businesses build sustainable documentation systems rather than simply preparing individual documents." }
      ]}
      faqs={[
        { q: "What types of documents do you support?", a: "We assist with commercial documents, export/import documentation, contracts, proposals, quotations, invoices, policies, compliance records, and business correspondence." },
        { q: "Do you provide legal advice?", a: "No. We provide documentation preparation, formatting, organization, and administrative support. Legal advice should always come from qualified legal professionals." },
        { q: "Can you organize our existing business documents?", a: "Yes. We review, standardize, categorize, and organize existing documentation to improve accessibility and consistency." },
        { q: "Can you create reusable document templates?", a: "Absolutely. We develop professional templates for frequently used business documents." },
        { q: "Do you support multilingual documentation?", a: "Yes. We coordinate multilingual documentation alongside our Translation & Localization Services." }
      ]}
      relatedServices={[
        "Translation & Localization Services",
        "Interpretation Services",
        "Cross-Border Business Support",
        "International Business Consulting",
        "Document Management"
      ]}
      ctaTitle="Build International Business with Professional Documentation"
      ctaDesc="Well-prepared documentation reduces delays, improves credibility, and supports successful global business operations. Partner with TOFU to create organized, professional, and internationally ready business documentation."
      customSection={customSection}
    />
  );
}
