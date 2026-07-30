import React from 'react';
import { Building2, Shield, LayoutGrid, Users, Database, Globe } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function CorporatePackage() {
  return (
    <ServiceTemplate
      badge="CORPORATE PACKAGE"
      title="Enterprise-Grade Digital Systems & Secure Web Platforms"
      description="Medium and large organizations require highly secure, accessible, compliant, and performant web infrastructures. Clunky templates, slow load times, and security weaknesses are unacceptable for leading brands. Our Corporate Package delivers enterprise-grade custom web portals, highly secure cloud architecture, advanced client intake portals, and corporate governance directories tailored for organizations managing multi-branch operations and high visitor volumes."
      whyMattersTitle="Sophisticated Technology for Modern Enterprises"
      whyMattersDesc="Operating at scale means managing multiple layers of stakeholders, compliance audits, and brand standards. This package integrates modern, high-performance web engineering with security-first practices (GDPR/HIPAA considerations, DDoS shielding, advanced CDNs) to protect your brand reputation and ensure 99.99% system availability under heavy loads."
      challenges={[
        "Slow, unoptimized legacy corporate websites that threaten brand reputation",
        "Security vulnerabilities, data leaks, or lack of modern data privacy compliance",
        "Siloed communication and difficulty representing multi-branch services clearly",
        "Inefficient stakeholder or investor communication channels for financial and news releases"
      ]}
      solutions={[
        {
          title: "Multi-Branch Corporate Portal",
          desc: "We design and develop a comprehensive corporate platform featuring organized divisions, regional branch locators, structured leadership directories, and accessible brand assets.",
          icon: Building2,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        },
        {
          title: "Hardened Security & Cloud Architecture",
          desc: "Integration of Cloudflare Enterprise shielding, advanced SSL handshakes, automatic DDoS mitigation, global edge CDNs, and robust web standards to guarantee fast performance and zero downtime.",
          icon: Shield,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Custom Client Intake & Booking Engine",
          desc: "A bespoke, secure system integrated into your platform allowing corporate clients, patients, or partners to book consultations, upload files, and manage appointments with zero friction.",
          icon: LayoutGrid,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "Investor Relations & Governance Center",
          desc: "A highly structured, clean section designed for public and private corporations to publish financial records, board updates, press statements, and regulatory compliance documents.",
          icon: Database,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        }
      ]}
      benefits={[
        "Guarantees 100% Custom React/Vite Infrastructure Free of Third-Party Plugin Vulnerabilities",
        "Improves Brand Leadership with Pristine Display Typography and Premium UI Layouts",
        "Provides Global High-Speed Loading under Heavy Traffic Spikes via Edge-Caching CDN",
        "Secures Customer Interactions with Full Compliance and Encrypted Data Transmission",
        "Streamlines Shareholder Communications via Organized Press & Investor Hubs",
        "Simplifies Multi-Location Operations with Dynamic Location Finders & Branch Contacts"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Established Medium-to-Large Corporations with Diverse Business Units",
        "Healthcare Providers, Financial Consultants, and Legal Practices Requiring Secure Intake",
        "Multi-Branch Retailers, Logistics Firms, and Educational Conglomerates",
        "Publicly Traded Companies Requiring Dedicated Investor & Governance Portals"
      ]}
      process={[
        { title: "1. Security & Compliance Alignment", desc: "We review your internal compliance directives, data security requirements, and overall brand guidelines to define our technical scope." },
        { title: "2. Visual Layout Prototyping", desc: "Our experienced enterprise designers build high-fidelity interactive wireframes for all departments, focusing on clear accessibility and structured navigation." },
        { title: "3. Enterprise-Grade Development", desc: "Our software engineers write strict, type-safe, optimized code, establishing API connections, and deploying secure contact engines." },
        { title: "4. Hardening, Testing, & Deployment", desc: "We perform automated penetration audits, test mobile performance across dozens of devices, and deploy the system on redundant secure cloud servers." }
      ]}
      whyChooseUs={[
        { title: "Zero Dependencies on Vulnerable Plugins", desc: "We do not build on generic CMS networks that suffer from routine security exploits. Our custom architectures keep your corporate data secure." },
        { title: "Accessibility (WCAG) Alignment", desc: "We design corporate platforms that are accessible to everyone, ensuring adherence to international standards and improving your legal compliance." },
        { title: "SLA-Backed Performance", desc: "TOFU provides comprehensive post-launch SLA support, including continuous system health checks, security patches, and instant response lines." }
      ]}
      faqs={[
        { q: "Does the Corporate Package include full compliance with data privacy regulations?", a: "Yes. We implement advanced data handling standards, secure SSL transport layers, explicitcookie banner configurations, and privacy protection layouts aligning with GDPR, CCPA, and general privacy best practices." },
        { q: "How do you coordinate with our internal IT or marketing departments?", a: "We operate as a seamless extension of your team. Our engineering leads routinely collaborate with corporate CIOs, IT managers, and marketing heads via dedicated Slack, Teams, or Jira portals." },
        { q: "Can we integrate this corporate website with custom legacy internal databases?", a: "Absolutely. Our specialized solutions division has deep expertise in API integrations and middleware development. We can securely expose legacy data through modern, secure API endpoints." }
      ]}
      relatedServices={[
        "Website Solutions",
        "Specialized Solutions",
        "Business Consulting"
      ]}
      ctaTitle="Looking for a Trusted Corporate Web Partner?"
      ctaDesc="Connect with TOFU's enterprise solution team today to audit your current system and implement a secure, scalable modern portal."
    />
  );
}
