import { useState } from 'react';
import { ArrowRight, Download, FileText, CheckCircle, ShieldCheck, Mail, Briefcase, ChevronRight, Sliders, LayoutGrid, Award, Settings, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    "All", "Business Documents", "Project Management", "Business Strategy", "Human Resources", "Marketing & Branding", "Sales & Client Management"
  ];

  const templateCategories = [
    {
      title: "Business Documents",
      desc: "Professional templates for everyday business communication and operations.",
      items: ["Business Proposal", "Company Profile", "Quotation", "Invoice", "Service Agreement", "Business Letter"],
      icon: FileText,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      tag: "Business Documents"
    },
    {
      title: "Project Management",
      desc: "Templates that simplify planning, execution, and project tracking.",
      items: ["Project Plan", "Project Timeline", "Risk Register", "Task Tracker", "Meeting Minutes", "Status Report"],
      icon: Sliders,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      tag: "Project Management"
    },
    {
      title: "Business Strategy",
      desc: "Planning resources for business growth and decision-making.",
      items: ["Business Plan", "SWOT Analysis", "Business Model Canvas", "Growth Roadmap", "KPI Dashboard", "Strategic Planning Worksheet"],
      icon: Layers,
      color: "text-purple-600 bg-purple-50 border-purple-100",
      tag: "Business Strategy"
    },
    {
      title: "Human Resources",
      desc: "Templates for managing employees and internal operations.",
      items: ["Job Description", "Interview Evaluation Form", "Employee Onboarding Checklist", "Leave Request Form", "Performance Review", "Training Plan"],
      icon: Briefcase,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      tag: "Human Resources"
    },
    {
      title: "Marketing & Branding",
      desc: "Resources to support marketing campaigns and brand consistency.",
      items: ["Marketing Plan", "Social Media Calendar", "Content Planner", "Brand Guideline", "Campaign Brief", "Creative Request Form"],
      icon: LayoutGrid,
      color: "text-pink-600 bg-pink-50 border-pink-100",
      tag: "Marketing & Branding"
    },
    {
      title: "Sales & Client Management",
      desc: "Templates that improve sales processes and customer relationships.",
      items: ["Sales Proposal", "Client Brief", "Discovery Questionnaire", "Lead Tracker", "Follow-up Checklist", "CRM Data Sheet"],
      icon: Settings,
      color: "text-cyan-600 bg-cyan-50 border-cyan-100",
      tag: "Sales & Client Management"
    }
  ];

  const featuredDownloads = [
    { name: "Business Proposal Template", format: "PDF / DOCX", downloads: "2.4k downloads", category: "Business Documents" },
    { name: "Company Profile Template", format: "PDF / PPTX", downloads: "1.8k downloads", category: "Business Documents" },
    { name: "Website Project Checklist", format: "XLSX / Google Sheets", downloads: "3.2k downloads", category: "Project Management" },
    { name: "Digital Marketing Planner", format: "PDF / XLSX", downloads: "1.5k downloads", category: "Marketing & Branding" },
    { name: "Project Planning Workbook", format: "DOCX / XLSX", downloads: "2.1k downloads", category: "Project Management" },
    { name: "Meeting Agenda Template", format: "DOCX", downloads: "4.1k downloads", category: "Business Documents" },
    { name: "Brand Identity Checklist", format: "PDF", downloads: "1.9k downloads", category: "Marketing & Branding" },
    { name: "Business Growth Roadmap", format: "PPTX / PDF", downloads: "2.8k downloads", category: "Business Strategy" }
  ];

  const filteredDownloads = selectedCategory === 'All'
    ? featuredDownloads
    : featuredDownloads.filter(f => f.category === selectedCategory);

  const beneficiaries = [
    "Entrepreneurs", "Startups", "Small & Medium Businesses", "Enterprise Teams",
    "Project Managers", "HR Professionals", "Consultants", "Sales Teams",
    "Marketing Teams", "Business Owners"
  ];

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Templates</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-blue-100 text-blue-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6">
                BUSINESS TEMPLATES & RESOURCES
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-950 leading-tight mb-6">
                Ready-to-Use Templates for Smarter Business Operations
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
                Building and managing a successful business often requires creating documents, plans, proposals, and operational resources from scratch. This can be time-consuming and inconsistent.
              </p>
              <p className="text-md text-gray-500 max-w-2xl mb-10 leading-relaxed">
                TOFU Templates provide professionally designed, business-ready resources that help organizations standardize operations, improve productivity, and save valuable time. Whether you're preparing proposals, planning projects, managing teams, or developing business strategies, our templates are built to support real-world business needs. Designed by professionals and based on industry best practices, these resources help you work smarter—not harder.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#categories-section" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg">
                  Browse Templates
                </a>
                <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
                  Get Free Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              {/* TOFU Resource Framework visualization */}
              <div id="templates-framework" className="bg-white rounded-[24px] border border-gray-100 p-8 shadow-xl max-w-md w-full">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                  <FileText className="w-5 h-5 text-blue-600" />
                  TOFU Resource Framework
                </h3>

                <div className="space-y-4">
                  {[
                    { label: "DOWNLOAD", desc: "Professional Resources", color: "border-blue-500 text-blue-700 bg-blue-50" },
                    { label: "CUSTOMIZE", desc: "Adapt to Your Business", color: "border-indigo-500 text-indigo-700 bg-indigo-50" },
                    { label: "IMPLEMENT", desc: "Use in Daily Operations", color: "border-purple-500 text-purple-700 bg-purple-50" },
                    { label: "STANDARDIZE", desc: "Improve Consistency", color: "border-pink-500 text-pink-700 bg-pink-50" },
                    { label: "GROW", desc: "Increase Efficiency", color: "border-emerald-500 text-emerald-700 bg-emerald-50" }
                  ].map((step, idx, arr) => (
                    <div key={idx} className="relative z-10">
                      <div className={`border-l-4 ${step.color} p-4 rounded-r-xl shadow-xs flex flex-col`}>
                        <span className="text-xs font-bold tracking-widest">{step.label}</span>
                        <span className="font-semibold text-gray-950 text-sm mt-0.5">{step.desc}</span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="flex justify-center my-1">
                          <div className="w-0.5 h-4 bg-gray-200"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Use TOFU Templates? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
              Why Use TOFU Templates?
            </h2>
            <p className="text-lg text-gray-600">
              Our templates help organizations standardize everyday business procedures, saving valuable executive time and guaranteeing professional corporate alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Save valuable time", desc: "Bypass the endless formatting chore. Our templates are complete with standard styling rules, grids, and header elements." },
              { title: "Improve document consistency", desc: "Align your internal team proposals, invoices, and letterheads to a unified professional standard." },
              { title: "Increase team productivity", desc: "Equip your managers with instant, ready-to-fill project timelines, task lists, and milestone checklists." },
              { title: "Standardize business processes", desc: "Translate your abstract growth strategy into clean, repeatable SWOT matrices and KPI dashboards." },
              { title: "Reduce administrative work", desc: "Draft high-consequence service contracts, HR policies, and invoices instantly using pre-vetted language." },
              { title: "Follow professional best practices", desc: "All files match criteria tested across real startups, SME services, and enterprise agencies." },
              { title: "Accelerate project execution", desc: "Get straight to coding, designing, or sales meetings by using our pre-planned project briefs." },
              { title: "Improve operational efficiency", desc: "Identify team capacity leaks, operational bottlenecks, and client drop-offs with simple trackers." }
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-[24px]">
                <CheckCircle className="w-5 h-5 text-emerald-500 mb-4" />
                <h4 className="font-bold text-gray-900 text-sm mb-2">{benefit.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse Template Categories */}
      <section id="categories-section" className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Browse Template Categories</h2>
            <p className="text-gray-600 mt-4 text-base">Standardize your operations by downloading pre-built templates customized to key corporate departments.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templateCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div key={i} className="bg-white p-8 rounded-[24px] border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${cat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-950 text-lg mb-2">{cat.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-6">{cat.desc}</p>
                    
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-3">Included Templates</span>
                    <ul className="space-y-2">
                      {cat.items.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-center font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button 
                    onClick={() => setSelectedCategory(cat.tag)}
                    className="text-blue-600 text-xs font-bold inline-flex items-center hover:gap-2 transition mt-8 border-t pt-4 w-full"
                  >
                    Filter featured downloads <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Downloads */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-950">Featured Downloads</h2>
              <p className="text-gray-600 mt-2">Browse and instantly save our most requested business resources.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.slice(0, 5).map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDownloads.map((doc, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-[24px] hover:bg-white hover:shadow-md hover:border-gray-200 transition flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-extrabold text-blue-600 uppercase tracking-wider mb-4">
                    <span>{doc.category}</span>
                    <span className="bg-blue-50 px-2 py-0.5 rounded text-gray-500 font-medium border border-blue-100/50">{doc.format}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-4 leading-snug">{doc.name}</h4>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium mt-4 pt-4 border-t border-gray-100">
                  <span>{doc.downloads}</span>
                  <button className="text-blue-600 hover:text-blue-800 transition font-bold flex items-center gap-1">
                    <Download className="w-3.5 h-3.5" /> Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Benefit? */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
                Who Can Benefit?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you lead a lean startup or operate complex enterprise pipelines, our standardized resources are designed to immediately solve operational overhead.
              </p>
              <div className="w-16 h-1 bg-blue-600 rounded"></div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4">
                {beneficiaries.map((aud, i) => (
                  <div key={i} className="bg-white border border-gray-100 p-4 rounded-xl flex items-center shadow-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-4"></span>
                    <span className="font-semibold text-gray-800 text-sm">{aud}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Resource Standards */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Our Resource Standards</h2>
            <p className="text-gray-600 mt-4 text-base">To guarantee executive utility, every template matches our core design and drafting standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Professional", desc: "Clean, organized, and business-ready. Every layout utilizes clean spacing, readable typography grids, and correct visual hierarchy." },
              { title: "Practical", desc: "Easy to customize and immediately usable. We leave descriptive brackets and instruction boxes to help you replace details quickly." },
              { title: "Scalable", desc: "Suitable for businesses of different sizes and industries. Easily export to standard Google Docs, MS Office, or PDF formats." },
              { title: "Continuously Updated", desc: "Reviewed regularly to reflect current business practices, legal regulations, and evolving industry software standards." }
            ].map((std, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[24px] border border-gray-100">
                <Award className="w-8 h-8 text-blue-600 mb-4" />
                <h4 className="font-bold text-gray-950 text-base mb-2">{std.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-5 max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-gray-950 mb-6">Every Template We Publish Includes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm leading-relaxed">To maintain maximum operational and consulting standards, our template deliverables contain:</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            {[
              "Purpose & Overview", "Instructions for Use", "Editable Format", "Best Practices",
              "Example Content", "Customization Notes", "Related Guides", "Related Services",
              "Download Option", "Call-to-Action", "Pre-formatted Styles", "License & Usage Rights"
            ].map((check, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center">
                <ShieldCheck className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="font-semibold text-gray-800 text-xs">{check}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Need a Custom Template? */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-bold text-gray-950 mb-4">Need a Custom Template?</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Every business has unique requirements. If you need a document or template tailored specifically to your organization, our team can create a customized solution that aligns perfectly with your workflows, style system, and corporate branding.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link to="/contact" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition text-center shadow-md">
                Request a Custom Template
              </Link>
              <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition text-center">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Download. Customize. Implement.</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Access professional templates that help you streamline operations, improve consistency, and move your business forward with confidence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#categories-section" className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition shadow-lg">
              Browse All Templates
            </a>
            <a href="#categories-section" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-800 transition">
              Download Resources
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
