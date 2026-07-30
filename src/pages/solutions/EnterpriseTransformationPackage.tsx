import React from 'react';
import { Network, Database, LineChart, ShieldAlert, Cpu, Building2 } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function EnterpriseTransformationPackage() {
  return (
    <ServiceTemplate
      badge="ENTERPRISE TRANSFORMATION"
      title="Holistic Legacy Modernization & Advanced Enterprise Engineering"
      description="Large enterprises are often held back by outdated legacy software, disconnected database silos, and manual data-sync procedures. True digital transformation is not about buying more off-the-shelf software; it is about building bespoke, interconnected digital systems that empower departments, secure company data, and automate operations. Our Enterprise Digital Transformation Package delivers tailored ERP and CRM engineering, cloud migrations, legacy code modernizations, and advanced BI dashboards."
      whyMattersTitle="Modernizing the Core for Unprecedented Velocity"
      whyMattersDesc="Operating with fragmented legacy systems costs enterprises millions in slow processing speeds, security compliance fees, and expensive manual workarounds. We redesign, develop, and integrate your core platforms into a cohesive, secure, and future-proof digital ecosystem that accelerates team throughput and enables data-driven leadership."
      challenges={[
        "Isolated departmental silos operating on disconnected software and giant spreadsheets",
        "Extremely high maintenance fees and security risks from aging legacy systems",
        "Lack of real-time operational visibility, delaying strategic executive decisions",
        "Complex compliance requirements (HIPAA, GDPR, SOC2) that legacy frameworks fail to support"
      ]}
      solutions={[
        {
          title: "Custom CRM & ERP Architecture",
          desc: "We design, develop, and deploy fully custom Enterprise Resource Planning and CRM systems tailored to your unique logistics, HR, sales, and supply chain workflows.",
          icon: Building2,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Legacy System Modernization",
          desc: "We safely refactor legacy architectures, moving slow mainframe codebases to high-performance, modular React and Node.js frameworks with zero disruption to daily business.",
          icon: Cpu,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "Advanced Business Intelligence (BI)",
          desc: "Interactive enterprise data dashboards integrating all departmental metrics in real-time. Features custom query visualizations, trend plotting, and financial analytics.",
          icon: LineChart,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Redundant Cloud Migration",
          desc: "Migrate offline operations or unstable servers onto secure cloud environments (like Google Cloud Platform or AWS) with strict scaling and automated backups.",
          icon: Database,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        }
      ]}
      benefits={[
        "Consolidates Isolated Enterprise Software Layers into a Single Secure Interface",
        "Slashes Maintenance and Licensing Overheads of Unscalable Legacy Systems",
        "Provides Real-Time Executive Reporting Dashboards across All Divisions",
        "Guarantees High-Level Compliance with Modern Multi-Region Privacy Regulations",
        "Supports Infinite Operations Growth with Redundant, Scaling Cloud Infrastructure",
        "Enables Safe Systems Integration via Standard Enterprise-Grade Custom APIs"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Large Corporations Hampered by Monolithic, Outdated Internal Software",
        "Healthcare, Logistics, and Financial Institutions Seeking Secure Digital Upgrades",
        "Multi-Branch Global Organizations Demanding Integrated, Cohesive Systems",
        "Government and NGO Divisions Modernizing Public-Facing Online Services"
      ]}
      process={[
        { title: "1. Systems Audit & Mapping", desc: "TOFU's enterprise architects perform a full technical inventory of your legacy databases, systems, and departmental pain points." },
        { title: "2. Modern Schema Design", desc: "We structure a unified cloud-native relational schema, detailing modern API endpoints, data models, and access roles." },
        { title: "3. Dual-Track Parallel Build", desc: "We develop the modern backend and sleek frontend dashboard in parallel, using live API sandboxes to ensure continuous data fidelity." },
        { title: "4. Migration, Security, & SLA Rollout", desc: "We coordinate database migrations during low-traffic windows, run SOC2-standard security checks, launch the platforms, and activate continuous monitoring SLAs." }
      ]}
      whyChooseUs={[
        { title: "Bespoke Enterprise Focus", desc: "We build exactly what your unique operations demand. No unnecessary commercial licensing charges or rigid features you'll never use." },
        { title: "Zero Disruption Migrations", desc: "Our team has a perfect track record of transferring complex database layers and system endpoints with absolute zero live service downtime." },
        { title: "Dedicated SLA Support", desc: "Our contract includes comprehensive priority support, regular security patches, system upgrades, and immediate hotline access." }
      ]}
      faqs={[
        { q: "Can you safely import our historical customer data from our current legacy databases?", a: "Yes. Data migration is a key core phase of our enterprise workflow. We write custom ETL (Extract, Transform, Load) scripts to clean, map, and import your historical records into the new system with perfect accuracy." },
        { q: "How do you guarantee our system will have zero downtime during migration?", a: "We run migrations using dual-write techniques and staging sandboxes. The legacy system remains fully operational while we test the new modern cloud setup, switching traffic over only after 100% verification." },
        { q: "Does TOFU provide on-site team onboarding and training?", a: "Absolutely. We provide detailed interactive video training, clear technical manuals, and host multiple live onboarding workshops for your administrators, branch managers, and operational staff." }
      ]}
      relatedServices={[
        "Specialized Solutions",
        "AI & Automation",
        "Website Solutions"
      ]}
      ctaTitle="Ready to Execute Your Enterprise Digital Modernization?"
      ctaDesc="Schedule a systems audit with TOFU's engineering partners today to map your legacy upgrade roadmap."
    />
  );
}
