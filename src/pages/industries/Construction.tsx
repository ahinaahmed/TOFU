import IndustryTemplate from '../../components/IndustryTemplate';

export default function Construction() {
  return (
    <IndustryTemplate
      badge="Construction & Engineering Industry"
      title="Digital Solutions That Build Stronger Construction Businesses"
      description="From construction companies and engineering firms to architects and infrastructure developers, TOFU delivers digital solutions that improve project management, strengthen corporate branding, streamline operations, and accelerate business growth."
      understandingTitle="Understanding the Construction & Engineering Industry"
      understandingDesc="The construction and engineering industry depends on precision, collaboration, project visibility, and effective communication. Managing multiple projects, teams, documents, and clients requires modern digital systems that simplify operations and improve productivity.\n\nAt TOFU, we help construction and engineering businesses modernize their digital infrastructure through intelligent technology solutions designed for long-term operational success."
      challenges={[
        "Outdated corporate websites",
        "Poor project presentation",
        "Manual project tracking",
        "Inefficient document management",
        "Weak online branding",
        "Limited client communication",
        "Lack of centralized project information",
        "Time-consuming reporting processes"
      ]}
      solutions={[
        { title: "Corporate Websites", desc: "Professional websites that showcase your company, expertise, completed projects, certifications, and services." },
        { title: "Project Portfolio Platform", desc: "Present completed and ongoing projects with high-quality galleries, project details, timelines, and technical specifications." },
        { title: "Project Management System", desc: "Centralize project planning, scheduling, task management, milestones, team collaboration, and progress tracking." },
        { title: "Document Management", desc: "Securely organize contracts, drawings, permits, reports, and project documentation in one centralized location." },
        { title: "Client Portal", desc: "Provide clients with project updates, reports, documentation, approvals, and communication through a secure online portal." },
        { title: "Branding & Corporate Identity", desc: "Develop a strong corporate identity with professional branding, company profiles, capability statements, presentations, and marketing materials." },
        { title: "Google Business Optimization", desc: "Increase your company's visibility on Google Search and Google Maps to attract new clients and partners." },
        { title: "Business Process Automation", desc: "Automate repetitive workflows, reporting, document approvals, and administrative tasks to improve operational efficiency." }
      ]}
      benefits={[
        "Improve project visibility",
        "Strengthen corporate credibility",
        "Streamline project management",
        "Improve collaboration",
        "Centralize project documentation",
        "Increase client confidence",
        "Enhance operational efficiency",
        "Support sustainable business growth"
      ]}
      whyChooseUs={[
        { title: "Industry-Focused Strategy", desc: "Solutions tailored for construction, engineering, architecture, and infrastructure businesses." },
        { title: "Project-Centered Technology", desc: "Technology designed to improve planning, execution, and project delivery." },
        { title: "Scalable Digital Infrastructure", desc: "Systems that grow alongside your projects, workforce, and business." },
        { title: "Secure Information Management", desc: "Protect sensitive project documents and business information with secure digital solutions." },
        { title: "Long-Term Partnership", desc: "Continuous support, maintenance, optimization, and future enhancements." }
      ]}
      process={[
        "Business Discovery", "Project Workflow Analysis", "Solution Planning", "UI/UX Design", "Development & Integration", "Testing & Quality Assurance", "Deployment", "Team Training", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for construction companies?", a: "Yes. We create professional websites for construction companies, engineering firms, contractors, and architects." },
        { q: "Can you build project management systems?", a: "Yes. We develop customized project management solutions based on your operational requirements." },
        { q: "Can clients monitor project progress?", a: "Absolutely. We can develop secure client portals where project updates, reports, and documents are available." },
        { q: "Do you provide branding services?", a: "Yes. We offer complete corporate branding, company profiles, capability statements, brochures, and presentation design." },
        { q: "Do you provide maintenance and support?", a: "Yes. We provide continuous maintenance, monitoring, security updates, and technical support." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Project Management Solutions",
        "Branding & Creative Solutions",
        "Business Consulting & Growth",
        "Corporate Support Services"
      ]}
      ctaTitle="Build Smarter Projects with Smarter Digital Solutions"
      ctaDesc="Whether you're managing construction projects, engineering services, or infrastructure development, TOFU provides the digital tools and technology you need to improve efficiency, strengthen collaboration, and grow your business."
    />
  );
}
