import ServiceTemplate from '../../components/ServiceTemplate';

export default function CorporateWebsites() {
  const customSection = (
    <section className="py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Enterprise Capabilities</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Advanced features and infrastructure tailored for large organizations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Multi-Location Business Support",
            "Multi-Language Architecture",
            "Investor Relations Portal",
            "Career & Recruitment Portal",
            "Media & Press Center",
            "Corporate Governance Pages",
            "Sustainability & ESG Reporting",
            "Secure Document Library",
            "Role-Based Content Management",
            "Analytics & Performance Dashboard"
          ].map((cap, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex items-center">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-4"></span>
              <span className="font-medium text-gray-200">{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <ServiceTemplate
      badge="Corporate Websites"
      title="Enterprise-Grade Corporate Websites That Strengthen Your Brand and Inspire Confidence"
      description="A corporate website is more than a digital presence—it represents your organization's credibility, leadership, and long-term vision. TOFU designs and develops enterprise-grade corporate websites that communicate professionalism, strengthen stakeholder trust, and support sustainable business growth."
      whyMattersTitle="Why Corporate Websites Matter"
      whyMattersDesc="Corporate websites serve multiple audiences—including clients, investors, partners, employees, suppliers, and the media. They must communicate professionalism, transparency, and trust while supporting business development and corporate communications.\n\nAt TOFU, we develop corporate websites that combine exceptional design, advanced functionality, and enterprise-level scalability."
      challenges={[
        "Outdated corporate websites",
        "Inconsistent corporate branding",
        "Poor information architecture",
        "Difficult content management",
        "Limited scalability",
        "Weak investor or stakeholder communication",
        "Poor user experience",
        "Lack of multilingual support"
      ]}
      solutions={[
        { title: "Enterprise Corporate Websites", desc: "Professional websites that represent your organization with clarity, credibility, and consistency." },
        { title: "Group of Companies Websites", desc: "Unified digital platforms that present multiple companies, subsidiaries, brands, or business units within a single corporate ecosystem." },
        { title: "Investor Relations Pages", desc: "Dedicated sections for annual reports, financial updates, corporate governance, shareholder information, and investor communications." },
        { title: "Corporate News & Media Center", desc: "Publish company announcements, press releases, events, publications, and media resources through a centralized platform." },
        { title: "Leadership & Team Profiles", desc: "Showcase executive leadership, management teams, board members, and organizational structure professionally." },
        { title: "Career & Recruitment Portal", desc: "Enable candidates to explore opportunities, submit applications, and learn about your company culture." },
        { title: "Multi-Language Websites", desc: "Deliver consistent experiences across multiple languages to support regional and international audiences." },
        { title: "Secure Content Management", desc: "Empower your internal team to manage website content through a secure and scalable content management system." }
      ]}
      whatsIncluded={[
        "Business Discovery Workshop", "Corporate Website Strategy", "Information Architecture", "Executive UI/UX Design", "Responsive Development", "CMS Integration", "Multi-language Ready Architecture", "SEO Foundation", "Security Best Practices", "Performance Optimization", "Quality Assurance", "Deployment & Launch"
      ]}
      benefits={[
        "Strengthen corporate credibility",
        "Build trust with clients and investors",
        "Improve brand consistency",
        "Enhance stakeholder communication",
        "Support recruitment efforts",
        "Improve digital accessibility",
        "Enable global business expansion",
        "Future-ready digital infrastructure"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Large Enterprises", "Group of Companies", "Manufacturing Companies", "Financial Institutions", "Healthcare Organizations", "Educational Institutions", "Government Contractors", "International Businesses", "Technology Companies", "Non-Governmental Organizations (NGOs)"
      ]}
      process={[
        { title: "Corporate Discovery", desc: "Understand your organization's structure, objectives, stakeholders, and digital requirements." },
        { title: "Strategy & Planning", desc: "Develop the website architecture, navigation, content strategy, and governance model." },
        { title: "Executive UI/UX Design", desc: "Create premium, professional interfaces aligned with your corporate identity." },
        { title: "Enterprise Development", desc: "Build secure, scalable, and high-performance digital platforms." },
        { title: "Testing & Quality Assurance", desc: "Validate functionality, accessibility, security, performance, and cross-device compatibility." },
        { title: "Launch & Deployment", desc: "Deploy the website using enterprise deployment standards and best practices." },
        { title: "Continuous Support", desc: "Provide maintenance, monitoring, enhancements, and long-term technical support." }
      ]}
      whyChooseUs={[
        { title: "Enterprise-First Approach", desc: "We design corporate websites that align with your organization's strategic objectives." },
        { title: "Professional Brand Experience", desc: "Every page reinforces your credibility, values, and market position." },
        { title: "Scalable Architecture", desc: "Our solutions are built to support organizational growth and future expansion." },
        { title: "Security & Reliability", desc: "Enterprise-level security practices protect your website, users, and digital assets." },
        { title: "Long-Term Digital Partnership", desc: "We continue supporting your organization long after launch through maintenance, optimization, and strategic improvements." }
      ]}
      faqs={[
        { q: "Can you develop websites for large organizations?", a: "Yes. We specialize in scalable corporate websites for enterprises, institutions, and large organizations." },
        { q: "Can you create websites for multiple companies under one brand?", a: "Absolutely. We build websites for holding companies, corporate groups, and organizations with multiple business units." },
        { q: "Can you build multilingual corporate websites?", a: "Yes. We develop multilingual platforms to support regional and international audiences." },
        { q: "Can our internal team manage website content?", a: "Yes. We provide secure CMS solutions that allow authorized team members to update website content easily." },
        { q: "Do you provide ongoing maintenance?", a: "Yes. We offer continuous maintenance, performance monitoring, security updates, backups, and technical support." }
      ]}
      relatedServices={[
        "Website Development",
        "Business Websites",
        "Website Maintenance",
        "Branding & Creative Solutions",
        "Corporate Support Services"
      ]}
      ctaTitle="Build a Corporate Website That Reflects the Strength of Your Organization"
      ctaDesc="Your corporate website should communicate leadership, professionalism, and trust while supporting long-term business objectives. Partner with TOFU to create an enterprise-grade digital presence designed for lasting success."
      customSection={customSection}
    />
  );
}
