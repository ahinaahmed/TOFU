import IndustryTemplate from '../../components/IndustryTemplate';

export default function NGO() {
  return (
    <IndustryTemplate
      badge="NGOs & Non-Profit Organizations"
      title="Digital Solutions That Amplify Social Impact"
      description="Technology can help organizations create greater impact, strengthen transparency, engage supporters, and improve operational efficiency. TOFU partners with NGOs and non-profit organizations to build secure, scalable, and purpose-driven digital solutions that support meaningful change."
      understandingTitle="Understanding NGOs & Non-Profit Organizations"
      understandingDesc="Non-profit organizations operate with a mission to create positive social impact. Whether working in education, healthcare, humanitarian aid, environmental protection, or community development, organizations require reliable digital systems that improve collaboration, transparency, fundraising, and stakeholder engagement.\n\nTOFU helps mission-driven organizations embrace digital transformation while focusing on what matters most—creating lasting impact."
      challenges={[
        "Outdated websites",
        "Limited donor engagement",
        "Manual volunteer management",
        "Poor program visibility",
        "Inefficient reporting",
        "Weak digital branding",
        "Difficult document management",
        "Limited online fundraising capabilities"
      ]}
      solutions={[
        { title: "NGO Websites", desc: "Professional websites that communicate your mission, showcase programs, publish reports, and build credibility with donors, partners, and communities." },
        { title: "Donation Platform", desc: "Secure online donation systems that make it easy for supporters to contribute and track fundraising campaigns." },
        { title: "Volunteer Management System", desc: "Manage volunteer registration, assignments, schedules, communication, and participation through one centralized platform." },
        { title: "Project & Program Management", desc: "Monitor projects, activities, milestones, beneficiaries, budgets, and organizational performance more efficiently." },
        { title: "Document & Resource Center", desc: "Organize reports, publications, policies, annual reports, research papers, and other important resources securely." },
        { title: "Event & Campaign Management", desc: "Promote fundraising campaigns, awareness events, workshops, conferences, and community initiatives through integrated event management tools." },
        { title: "Branding & Communication", desc: "Strengthen your organization's identity with professional branding, reports, presentations, campaign materials, and digital communication assets." },
        { title: "Business Process Automation", desc: "Automate repetitive administrative tasks, reporting, approvals, and internal workflows to improve operational efficiency." }
      ]}
      benefits={[
        "Increase donor confidence",
        "Improve organizational transparency",
        "Simplify volunteer management",
        "Strengthen community engagement",
        "Improve operational efficiency",
        "Enhance fundraising efforts",
        "Support data-driven decision making",
        "Expand long-term organizational impact"
      ]}
      whyChooseUs={[
        { title: "Mission-Driven Approach", desc: "We understand that technology should support your mission—not complicate it." },
        { title: "Transparency & Trust", desc: "Our solutions help organizations improve accountability and strengthen stakeholder confidence." },
        { title: "Scalable Digital Platforms", desc: "Build systems that grow with your programs, teams, and beneficiaries." },
        { title: "Strategic Partnership", desc: "Beyond development, we help organizations improve digital strategy and operational efficiency." },
        { title: "Long-Term Support", desc: "Continuous maintenance, optimization, updates, and technical assistance." }
      ]}
      process={[
        "Discovery & Consultation", "Organizational Needs Assessment", "Digital Strategy", "Solution Design", "Development", "Testing & Quality Assurance", "Deployment", "Team Training", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for NGOs?", a: "Yes. We create professional websites for NGOs, charities, foundations, and non-profit organizations." },
        { q: "Can you build online donation platforms?", a: "Yes. We develop secure donation systems designed to support fundraising campaigns and donor engagement." },
        { q: "Do you develop volunteer management systems?", a: "Absolutely. We build customized volunteer management platforms based on your organization's needs." },
        { q: "Can you manage projects digitally?", a: "Yes. We develop project and program management systems for NGOs and development organizations." },
        { q: "Do you provide ongoing support?", a: "Yes. We offer maintenance, security updates, monitoring, and continuous technical support." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Business Consulting & Growth",
        "Project Management Solutions",
        "AI & Automation Solutions",
        "Corporate Support Services"
      ]}
      ctaTitle="Empower Your Mission with Smarter Digital Solutions"
      ctaDesc="Whether you're a local non-profit or an international development organization, TOFU helps you build technology that strengthens your mission, increases transparency, and creates lasting impact."
    />
  );
}
