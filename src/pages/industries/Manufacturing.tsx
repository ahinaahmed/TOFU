import IndustryTemplate from '../../components/IndustryTemplate';

export default function Manufacturing() {
  return (
    <IndustryTemplate
      badge="Manufacturing Industry"
      title="Intelligent Digital Solutions for Modern Manufacturing Businesses"
      description="Modern manufacturing requires more than production—it demands efficiency, visibility, automation, and data-driven decision-making. TOFU helps manufacturers modernize operations, strengthen digital infrastructure, and improve productivity through innovative technology solutions built for long-term growth."
      understandingTitle="Understanding the Manufacturing Industry"
      understandingDesc="Manufacturers operate in a highly competitive environment where efficiency, quality, supply chain coordination, and operational visibility are essential. As businesses grow, manual processes become increasingly difficult to manage.\n\nTOFU delivers intelligent digital solutions that simplify manufacturing workflows, improve collaboration, strengthen operational control, and support sustainable business growth."
      challenges={[
        "Manual production tracking",
        "Disconnected business processes",
        "Poor inventory visibility",
        "Inefficient workflow management",
        "Outdated corporate websites",
        "Weak digital branding",
        "Limited reporting capabilities",
        "Lack of operational automation"
      ]}
      solutions={[
        { title: "Corporate Manufacturing Website", desc: "Professional websites that showcase your company, products, certifications, facilities, and manufacturing capabilities." },
        { title: "Manufacturing Management System", desc: "Manage production schedules, work orders, operational workflows, and manufacturing activities from one centralized platform." },
        { title: "Inventory & Warehouse Management", desc: "Track raw materials, finished goods, warehouse inventory, and stock movement with greater accuracy." },
        { title: "Production Monitoring Dashboard", desc: "Monitor production performance, machine utilization, KPIs, and operational efficiency in real time." },
        { title: "Supply Chain Management", desc: "Improve supplier coordination, procurement processes, logistics visibility, and inventory planning." },
        { title: "ERP Integration", desc: "Connect production, finance, inventory, procurement, HR, and operations into one integrated business system." },
        { title: "Branding & Corporate Identity", desc: "Build credibility with professional branding, company profiles, catalogs, brochures, presentations, and marketing materials." },
        { title: "Business Process Automation", desc: "Automate approvals, reporting, documentation, production workflows, and repetitive administrative tasks." }
      ]}
      benefits={[
        "Improve production efficiency",
        "Reduce operational bottlenecks",
        "Increase workflow visibility",
        "Optimize inventory management",
        "Strengthen corporate branding",
        "Improve decision-making",
        "Support digital transformation",
        "Enable long-term business scalability"
      ]}
      whyChooseUs={[
        { title: "Manufacturing-Focused Strategy", desc: "Solutions tailored to the operational needs of modern manufacturing businesses." },
        { title: "Business Process Optimization", desc: "Technology designed to improve efficiency across production, inventory, logistics, and administration." },
        { title: "Scalable Digital Infrastructure", desc: "Systems built to grow with your factory, workforce, and production capacity." },
        { title: "Data-Driven Decision Making", desc: "Access centralized business insights that support faster and more informed decisions." },
        { title: "Long-Term Partnership", desc: "Continuous support, optimization, maintenance, and future system enhancements." }
      ]}
      process={[
        "Business Discovery", "Manufacturing Workflow Assessment", "Solution Strategy", "System Design", "Development & Integration", "Testing & Quality Assurance", "Deployment", "Staff Training", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for manufacturing companies?", a: "Yes. We develop professional corporate websites that showcase manufacturing capabilities, products, certifications, and facilities." },
        { q: "Can you develop manufacturing management systems?", a: "Yes. We build customized systems based on your production processes and operational requirements." },
        { q: "Do you integrate ERP systems?", a: "Yes. We can integrate ERP solutions that connect multiple departments into a unified platform." },
        { q: "Can you automate manufacturing workflows?", a: "Absolutely. We develop automation solutions that reduce manual work and improve operational efficiency." },
        { q: "Do you provide ongoing support?", a: "Yes. We provide continuous maintenance, monitoring, security updates, and technical assistance." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "AI & Automation Solutions",
        "Project Management Solutions",
        "Business Consulting & Growth",
        "Corporate Support Services"
      ]}
      ctaTitle="Transform Manufacturing Through Smart Technology"
      ctaDesc="Whether you're operating a factory, production facility, or industrial enterprise, TOFU helps you modernize operations, improve efficiency, and build a smarter manufacturing business for the future."
    />
  );
}
