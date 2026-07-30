import React from 'react';
import { 
  UserCheck, 
  Briefcase, 
  ClipboardList, 
  Headphones, 
  Mail, 
  Database, 
  FileText, 
  Share2, 
  Users, 
  PhoneCall, 
  Search, 
  Building2 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function CorporateSupport() {
  const customFramework = (
    <div className="container mx-auto px-4 max-w-7xl mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Business Operations Framework</h2>
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
            <h3 className="font-bold text-gray-900 mb-2">Organize</h3>
            <p className="text-sm text-gray-600">Administrative Foundations<br/>Standardized Templates<br/>File Hierarchies & Governance<br/>Email Workflow Routing</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
            <h3 className="font-bold text-gray-900 mb-2">Support</h3>
            <p className="text-sm text-gray-600">Active Core Assistance<br/>Calendar Guarding<br/>Inbox Prioritization<br/>Customer Care Integration</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
            <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
            <p className="text-sm text-gray-600">Process Improvement<br/>SOP Mapping<br/>Tool Consolidation<br/>CRM & Task Automation</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
            <h3 className="font-bold text-gray-900 mb-2">Manage</h3>
            <p className="text-sm text-gray-600">Reporting & Governance<br/>SLA & KPI Monitoring<br/>Operations Dashboards<br/>Quality Assurance Audits</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
            <h3 className="font-bold text-gray-900 mb-2">Scale</h3>
            <p className="text-sm text-gray-600">Business Growth Enablement<br/>Multi-Department Scaling<br/>Cross-Functional Pods<br/>Fractional Scale-Up Operations</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="CORPORATE SUPPORT SERVICES"
      title="Simplify Business Operations with Professional Corporate Support"
      description="Running a successful business requires more than delivering products or services. Administrative operations, customer communication, documentation, scheduling, reporting, data management, and internal coordination all play a critical role in organizational success. At TOFU, we provide comprehensive Corporate Support Services that help businesses improve operational efficiency, reduce administrative workload, and allow leadership teams to focus on strategic growth while we handle day-to-day business operations."
      whyMattersTitle="Why Corporate Support Matters"
      whyMattersDesc="Operational excellence creates business growth. Professional Corporate Support helps organizations improve operational efficiency, reduce administrative workload, increase productivity, improve communication, standardize internal processes, enhance customer experience, support business scalability, and reduce operational costs. A well-supported business performs better at every level."
      challenges={[
        "Administrative overload",
        "Inefficient workflows",
        "Poor documentation",
        "Slow customer response",
        "Disorganized records",
        "Communication gaps",
        "Scheduling conflicts",
        "Manual repetitive tasks",
        "Resource constraints",
        "Growing operational complexity"
      ]}
      solutions={[
        {
          title: "Virtual Assistant Services",
          desc: "Dedicated business support professionals who manage routine administrative, operational, and research tasks.",
          link: "/solutions/corporate-support/virtual-assistant",
          icon: UserCheck,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "Executive Assistant Services",
          desc: "High-level strategic support for leadership, including calendar management, meetings, and stakeholder coordination.",
          link: "/solutions/corporate-support/executive-assistant",
          icon: Briefcase,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Administrative Support",
          desc: "Establish solid, reproducible administrative backbones, documentation, and coordination workflows.",
          link: "/solutions/corporate-support/administrative-support",
          icon: ClipboardList,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        },
        {
          title: "Customer Support Services",
          desc: "Deliver exceptional customer experiences across email, live chat, helpdesk, and tickets.",
          link: "/solutions/corporate-support/customer-support",
          icon: Headphones,
          color: "text-cyan-600 bg-cyan-50 border-cyan-100"
        },
        {
          title: "Email & Calendar Management",
          desc: "Keep communications responsive and schedules perfectly aligned across internal and external boards.",
          link: "/solutions/corporate-support/email-calendar-management",
          icon: Mail,
          color: "text-amber-600 bg-amber-50 border-amber-100"
        },
        {
          title: "Data Entry & Data Management",
          desc: "Validate, cleanse, migrate, and structure business records, spreadsheets, and databases with high accuracy.",
          link: "/solutions/corporate-support/data-entry-management",
          icon: Database,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Document Management",
          desc: "Govern business contracts, files, SOPs, and policies securely throughout their complete lifecycle.",
          link: "/solutions/corporate-support/document-management",
          icon: FileText,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "Business Process Outsourcing (BPO)",
          desc: "Outsource entire business functions with SLA-driven performance, quality governance, and scalable support.",
          link: "/solutions/corporate-support/bpo",
          icon: Share2,
          color: "text-pink-600 bg-pink-50 border-pink-100"
        },
        {
          title: "CRM Management",
          desc: "Optimize pipeline tracking, contact records, automated workflows, and sales dashboards on leading platforms.",
          link: "/solutions/corporate-support/crm-management",
          icon: Users,
          color: "text-teal-600 bg-teal-50 border-teal-100"
        },
        {
          title: "Appointment Setting & Lead Support",
          desc: "SDR-driven lead qualification, inbound response, calendar coordination, and sales handoffs.",
          link: "/solutions/corporate-support/appointment-setting-lead",
          icon: PhoneCall,
          color: "text-orange-600 bg-orange-50 border-orange-100"
        },
        {
          title: "Research & Business Intelligence",
          desc: "Gather competitor, market, and industry insights to make confident, data-backed business decisions.",
          link: "/solutions/corporate-support/research-business-intelligence",
          icon: Search,
          color: "text-sky-600 bg-sky-50 border-sky-100"
        },
        {
          title: "Back Office Operations",
          desc: "The ultimate flagship operational backbone managing administrative, HR, financial, and database services.",
          link: "/solutions/corporate-support/back-office-operations",
          icon: Building2,
          color: "text-violet-600 bg-violet-50 border-violet-100"
        }
      ]}
      whatsIncluded={[
        "Operational Assessment",
        "Workflow Documentation",
        "Administrative Support",
        "Process Optimization",
        "Reporting Templates",
        "Communication Management",
        "Task Coordination",
        "Documentation Standards",
        "Productivity Recommendations",
        "Continuous Operational Support"
      ]}
      benefits={[
        "Reduced operational and overhead costs",
        "Increased focus on core strategic activities",
        "Consistent and standardized internal procedures",
        "Accelerated lead response and task completion",
        "Reliable execution with metrics-driven accountability"
      ]}
      targetAudienceTitle="Industries We Serve"
      targetAudience={[
        "Technology & SaaS",
        "Healthcare Providers",
        "Finance & Accounting",
        "Legal Services",
        "Education & E-learning",
        "Manufacturing & Logistics",
        "Construction & Real Estate",
        "E-commerce Brands",
        "Consulting Agencies",
        "NGOs & Government",
        "Distributed Remote Teams",
        "Rapidly Growing Startups"
      ]}
      process={[
        {
          title: "1. Business Assessment",
          desc: "Understand operational challenges, support requirements, business processes, and organizational goals."
        },
        {
          title: "2. Process Design",
          desc: "Design structured workflows, communication standards, documentation practices, and support procedures."
        },
        {
          title: "3. Implementation",
          desc: "Deploy support specialists, establish workflows, integrate tools, and begin operational support."
        },
        {
          title: "4. Daily Operations",
          desc: "Manage administrative activities, customer interactions, reporting, scheduling, and business coordination."
        },
        {
          title: "5. Continuous Improvement",
          desc: "Measure performance, improve workflows, automate repetitive tasks, and optimize operational efficiency."
        }
      ]}
      whyChooseUs={[
        {
          title: "Business-First Support",
          desc: "We become an extension of your internal operations—not just an outsourced service provider."
        },
        {
          title: "Professional Processes",
          desc: "Every workflow follows standardized business practices, documentation, and accountability."
        },
        {
          title: "Flexible Engagement",
          desc: "Scale support services based on your organization's size, workload, and operational needs."
        },
        {
          title: "Technology-Enabled Operations",
          desc: "We integrate modern business tools, collaboration platforms, automation, and reporting systems."
        },
        {
          title: "Long-Term Partnership",
          desc: "We help organizations continuously improve operations as they grow."
        }
      ]}
      faqs={[
        {
          q: "Can TOFU provide full-time remote business support?",
          a: "Yes. We can provide dedicated professionals or flexible support teams based on your operational requirements."
        },
        {
          q: "Do you support international businesses?",
          a: "Absolutely. Our remote-first model enables us to support organizations across multiple countries and time zones."
        },
        {
          q: "Can Corporate Support integrate with our existing systems?",
          a: "Yes. We work with CRM platforms, project management tools, communication systems, cloud storage, ERP software, and productivity applications."
        },
        {
          q: "Is this service suitable for startups?",
          a: "Yes. Startups often benefit significantly by outsourcing operational support while focusing internal resources on growth."
        },
        {
          q: "Can support services grow with our business?",
          a: "Absolutely. Our services are designed to scale alongside your organization."
        }
      ]}
      relatedServices={[
        { title: "Business Consulting & Development", link: "/solutions/business-consulting" },
        { title: "Project Management", link: "/solutions/project-management" },
        { title: "AI & Automation", link: "/solutions/ai-automation" },
        { title: "International Business Support", link: "/solutions/international-support" },
        { title: "Specialized Solutions", link: "/solutions/specialized" }
      ]}
      ctaTitle="Focus on Growth While We Handle Operations"
      ctaDesc="Business leaders create strategy. TOFU helps execute daily operations with consistency, professionalism, and efficiency so your organization can focus on what matters most."
      customSection={customFramework}
    />
  );
}

