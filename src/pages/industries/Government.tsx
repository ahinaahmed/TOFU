import IndustryTemplate from '../../components/IndustryTemplate';

export default function Government() {
  return (
    <IndustryTemplate
      badge="Government & Public Organizations"
      title="Digital Solutions for Smarter Public Services"
      description="TOFU helps government agencies, municipalities, public institutions, and development organizations modernize their digital infrastructure through secure, accessible, and scalable technology solutions that improve operational efficiency, transparency, and citizen engagement."
      understandingTitle="Understanding the Government & Public Sector"
      understandingDesc="Government organizations serve millions of citizens and require reliable digital platforms that simplify public services, improve transparency, strengthen communication, and ensure accessibility for everyone.\n\nAt TOFU, we build secure, user-friendly, and scalable digital solutions that support digital governance, streamline administrative operations, and enhance the overall citizen experience."
      challenges={[
        "Outdated government websites",
        "Complex administrative workflows",
        "Limited online public services",
        "Poor citizen engagement",
        "Manual document processing",
        "Lack of digital transparency",
        "Accessibility challenges",
        "Disconnected internal systems"
      ]}
      solutions={[
        { title: "Government Websites", desc: "Modern, responsive websites designed to provide public information, services, announcements, and resources in an accessible and user-friendly way." },
        { title: "Citizen Service Portal", desc: "Enable citizens to access government services, submit applications, download forms, track requests, and receive updates through one centralized platform." },
        { title: "Document Management System", desc: "Digitize and organize official records, documents, policies, permits, and administrative files with secure access controls." },
        { title: "Appointment & Service Booking", desc: "Allow citizens to schedule appointments and access government services online, reducing waiting times and improving service efficiency." },
        { title: "Internal Workflow Management", desc: "Automate approvals, file processing, departmental collaboration, and administrative workflows to improve operational efficiency." },
        { title: "Accessibility & Compliance", desc: "Develop digital platforms that follow accessibility best practices, ensuring services are usable for everyone, including people with disabilities." },
        { title: "Public Communication Platform", desc: "Improve communication through announcements, notifications, public notices, event calendars, and emergency updates." },
        { title: "Analytics & Reporting Dashboard", desc: "Monitor service performance, citizen engagement, operational metrics, and digital adoption through real-time dashboards." }
      ]}
      benefits={[
        "Improve public service delivery",
        "Increase operational efficiency",
        "Strengthen transparency",
        "Enhance citizen engagement",
        "Simplify administrative processes",
        "Improve accessibility",
        "Support digital governance initiatives",
        "Enable long-term modernization"
      ]}
      whyChooseUs={[
        { title: "Citizen-Centered Design", desc: "Every solution is designed to make public services easier, faster, and more accessible." },
        { title: "Secure Digital Infrastructure", desc: "Security, privacy, and reliability are built into every platform." },
        { title: "Scalable Government Solutions", desc: "Our systems can grow as public service demands evolve." },
        { title: "Business & Technology Expertise", desc: "We combine strategic consulting with modern technology to solve complex organizational challenges." },
        { title: "Long-Term Partnership", desc: "Continuous maintenance, updates, support, and future system enhancements." }
      ]}
      process={[
        "Discovery & Consultation", "Organizational Assessment", "Digital Strategy", "Solution Design", "Development", "Security & Compliance Testing", "Deployment", "Staff Training", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for government organizations?", a: "Yes. We develop professional websites for government departments, municipalities, and public institutions." },
        { q: "Can citizens access services online?", a: "Yes. We build secure citizen portals that provide access to online public services, applications, and document submissions." },
        { q: "Do you develop internal workflow systems?", a: "Absolutely. We create workflow management systems that simplify administrative operations and improve collaboration." },
        { q: "Are your solutions secure?", a: "Yes. Security, privacy, and best development practices are integrated into every solution we build." },
        { q: "Do you provide long-term support?", a: "Yes. We offer continuous maintenance, updates, monitoring, and technical support." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "AI & Automation Solutions",
        "Project Management Solutions",
        "Corporate Support Services",
        "Business Consulting & Growth"
      ]}
      ctaTitle="Build a Smarter Digital Future for Public Services"
      ctaDesc="Whether you're a government agency, municipality, public authority, or development organization, TOFU delivers secure and scalable digital solutions that improve service delivery, strengthen transparency, and support long-term digital transformation."
    />
  );
}
