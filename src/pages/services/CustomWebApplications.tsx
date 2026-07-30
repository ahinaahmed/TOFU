import ServiceTemplate from '../../components/ServiceTemplate';
import { Layers } from 'lucide-react';

export default function CustomWebApplications() {
  const customSection = (
    <section className="py-24 bg-gray-900 text-white border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Business Solutions We Build</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Enterprise-ready architecture that scales with your organization.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "TOFU ERP",
            "TOFU CRM",
            "TOFU HRMS",
            "TOFU School Management System",
            "TOFU Hospital Management System",
            "TOFU Restaurant Management System",
            "TOFU Project Management Platform",
            "TOFU Client Portal",
            "TOFU Booking & Reservation System",
            "TOFU Business Intelligence Dashboard"
          ].map((solution, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition cursor-default flex items-center">
              <Layers className="w-5 h-5 text-blue-500 mr-3" />
              <span className="font-semibold">{solution}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <ServiceTemplate
      badge="Custom Web Applications"
      title="Custom Web Applications Designed to Transform Business Operations"
      description="Every business has unique processes, challenges, and goals that off-the-shelf software cannot always address. TOFU develops custom web applications tailored to your organization's workflows, enabling you to automate operations, improve efficiency, centralize data, and accelerate business growth through technology."
      whyMattersTitle="Why Custom Web Applications Matter"
      whyMattersDesc="As businesses grow, spreadsheets, disconnected tools, and manual processes become inefficient.\n\nA custom web application centralizes operations, improves collaboration, reduces repetitive tasks, and provides better visibility into business performance.\n\nAt TOFU, we engineer digital solutions that solve real business challenges—not just software."
      challenges={[
        "Manual business processes",
        "Multiple disconnected systems",
        "Repetitive administrative work",
        "Poor data management",
        "Limited reporting capabilities",
        "Workflow inefficiencies",
        "Communication gaps",
        "Difficulty scaling operations"
      ]}
      solutions={[
        { title: "Business Management Systems", desc: "Centralize operations with custom platforms for managing customers, projects, employees, documents, and business workflows." },
        { title: "CRM Solutions", desc: "Manage leads, customers, communication history, follow-ups, and sales pipelines from a single platform." },
        { title: "ERP Solutions", desc: "Integrate finance, HR, inventory, procurement, operations, and reporting into one unified system." },
        { title: "Project Management Platforms", desc: "Plan, assign, monitor, and deliver projects through collaborative digital workspaces." },
        { title: "Client Portals", desc: "Provide customers with secure access to projects, invoices, files, reports, appointments, and support." },
        { title: "Booking & Reservation Systems", desc: "Enable customers to schedule appointments, reserve services, and manage bookings online." },
        { title: "Learning Management Systems (LMS)", desc: "Deliver online courses, training programs, certifications, and educational resources through interactive platforms." },
        { title: "Industry-Specific Solutions", desc: "Develop custom applications tailored to healthcare, education, construction, logistics, manufacturing, finance, hospitality, and other industries." }
      ]}
      whatsIncluded={[
        "Business Discovery Workshop", "Process Analysis", "Solution Architecture", "UI/UX Design", "Front-End Development", "Back-End Development", "Database Design", "API Integrations", "User Roles & Permissions", "Testing & Quality Assurance", "Deployment", "Ongoing Support"
      ]}
      benefits={[
        "Automate repetitive tasks",
        "Increase operational efficiency",
        "Centralize business data",
        "Improve collaboration",
        "Enhance decision-making",
        "Reduce operational costs",
        "Improve scalability",
        "Support long-term digital transformation"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Growing Businesses", "Enterprises", "Educational Institutions", "Healthcare Providers", "Manufacturing Companies", "Construction Firms", "NGOs", "Government Organizations", "Logistics Companies", "Professional Service Firms", "Startups"
      ]}
      process={[
        { title: "Business Discovery", desc: "Understand your workflows, pain points, and strategic objectives." },
        { title: "Process Analysis", desc: "Analyze existing operations and identify opportunities for automation and improvement." },
        { title: "Solution Architecture", desc: "Design a scalable system aligned with your business requirements." },
        { title: "UI/UX Design", desc: "Create intuitive interfaces that maximize productivity and user adoption." },
        { title: "Development", desc: "Build secure, scalable, and high-performance web applications." },
        { title: "Integration", desc: "Connect your application with existing tools, third-party services, and business systems." },
        { title: "Testing & Deployment", desc: "Validate functionality, security, performance, and launch with confidence." },
        { title: "Continuous Improvement", desc: "Enhance your application over time with new features, optimizations, and ongoing support." }
      ]}
      capabilitiesTitle="Our Capabilities"
      capabilities={[
        "Customer Relationship Management (CRM)", "Enterprise Resource Planning (ERP)", "Human Resource Management Systems (HRMS)", "Inventory Management Systems", "School Management Systems", "Hospital Management Systems", "Restaurant Management Systems", "Project Management Platforms", "Client Dashboards", "Booking Systems", "Internal Business Portals", "Document Management Systems", "Workflow Automation Platforms", "Analytics & Reporting Dashboards"
      ]}
      whyChooseUs={[
        { title: "Business-Driven Development", desc: "We build software around your business—not the other way around." },
        { title: "Scalable Architecture", desc: "Our applications are designed to grow alongside your organization." },
        { title: "Security & Reliability", desc: "Every solution follows modern security standards and best practices." },
        { title: "Seamless Integration", desc: "We connect your application with the tools your business already relies on." },
        { title: "Long-Term Partnership", desc: "We continue supporting your application through maintenance, upgrades, and strategic improvements." }
      ]}
      faqs={[
        { q: "Can you build software tailored to our business?", a: "Yes. Every application is designed specifically for your business processes, requirements, and long-term goals." },
        { q: "Can you integrate with our existing systems?", a: "Absolutely. We can integrate with CRM platforms, ERP systems, payment gateways, APIs, and other third-party services." },
        { q: "Is the application scalable?", a: "Yes. Our solutions are designed to support future growth, additional users, and expanded functionality." },
        { q: "Will employees receive training?", a: "Yes. We provide onboarding guidance and documentation to help your team adopt the new system effectively." },
        { q: "Do you provide long-term maintenance?", a: "Yes. We offer continuous monitoring, updates, feature enhancements, and technical support." }
      ]}
      relatedServices={[
        "Website Development",
        "Project Management Solutions",
        "AI & Automation Solutions",
        "Business Consulting & Growth",
        "Corporate Support Services"
      ]}
      ctaTitle="Build Software That Works the Way Your Business Works"
      ctaDesc="Your business is unique, and your technology should be too. Partner with TOFU to develop secure, scalable, and intelligent web applications that streamline operations, empower your team, and support long-term growth."
      customSection={customSection}
    />
  );
}
