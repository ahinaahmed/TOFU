import React from 'react';
import { Cloud, Lock, CreditCard, Layers, Database, ShieldCheck } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function SaaSLaunchPackage() {
  return (
    <ServiceTemplate
      badge="SAAS LAUNCH PACKAGE"
      title="Accelerate Your Product Roadmap & Launch a Scalable Cloud SaaS"
      description="Building a Software-as-a-Service (SaaS) application requires balancing product vision with complex software infrastructure. Setting up secure multi-tenant databases, configuring subscription billing, implementing user login roles, and designing elegant responsive web dashboards can distract you from building your core product. Our SaaS Launch Package takes care of the entire tech stack, delivering a production-ready, highly secure, and beautifully styled SaaS platform that is ready to onboard users."
      whyMattersTitle="A Robust Foundation for Software Founders"
      whyMattersDesc="The first version of your software product (MVP) must load instantly, look visually pristine, and keep client accounts securely isolated. By leaving the core backend, database architecture, Stripe integrations, and UI library code to TOFU's experienced full-stack engineers, you can focus 100% on marketing, sales, and fundraising."
      challenges={[
        "Spending months coding basic infrastructure (login, payments, dashboards) instead of core features",
        "Security failures or data leakage between multi-tenant client accounts",
        "Complex subscription billing loops (upgrades, cancellations, failed cards) that break down",
        "Slow web application load speeds that discourage trial sign-ups and drive churn"
      ]}
      solutions={[
        {
          title: "Premium Responsive SaaS Dashboard",
          desc: "We design and build a stunning, fast, interactive user dashboard using modern React, custom chart widgets (Recharts), fluid transitions, and clear mobile-responsive navigation panels.",
          icon: Layers,
          color: "text-sky-600 bg-sky-50 border-sky-100"
        },
        {
          title: "Multi-Tenant Auth & User Controls",
          desc: "Secure token-based login systems with multi-tenant isolation. Supports role-based access controls (Admin, Team Member, Viewer), password resets, and optional multi-factor authentication (MFA).",
          icon: Lock,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Stripe Subscription & Billing",
          desc: "Complete Stripe integration including pricing tables, recurring card subscription tiers, automated invoicing, customer portals for billing changes, and webhook handlers for cards.",
          icon: CreditCard,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Scalable Cloud Architecture & API",
          desc: "A custom server API (Express/Node.js) backed by a relational PostgreSQL or high-performance NoSQL database. We build robust RESTful endpoints with security, rate-limiting, and detailed logging.",
          icon: Cloud,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        }
      ]}
      benefits={[
        "Cuts Software Time-to-Market by Up to 60% with Our Modular SaaS Blueprints",
        "Guarantees Absolute Multi-Tenant Isolation Protecting Client Data",
        "Includes Out-of-the-Box Stripe Billing Support for Monthly & Annual Tiers",
        "Delivers Blazing-Fast, Beautifully Animated Frontend UI to Amaze Customers",
        "Sets Up Standard API Security Shielding to Prevent Bruteforce and Malicious Injections",
        "Prepares Redundant, Low-Cost Automated Cloud Hosting Scaling to Millions of Users"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Tech Startups and Product Founders Looking to Launch an MVP in Under 6 Weeks",
        "Established Companies Moving from Consulting/Services to a Productized SaaS Model",
        "Product Managers Requiring a Rapid Custom Built Web Application to Test Market Fit",
        "Angel-Funded Teams Preparing for Scalable Product Demonstrations and VC Pitches"
      ]}
      process={[
        { title: "1. Product Blueprint Alignment", desc: "We host an intensive technical workshop to detail user personas, database relationships, feature specifications, and API integrations." },
        { title: "2. High-Fidelity UI/UX Design", desc: "Our UI experts create fully customized layouts for the landing page, sign-up flows, billing screens, and main user dashboards." },
        { title: "3. Full-Stack Agile Coding", desc: "Our React and Node.js developers build the database schema, write secure APIs, integrate Stripe, and construct the interactive dashboard." },
        { title: "4. Compliance, Hardening, & Launch", desc: "We run comprehensive security, billing webhook, and device tests before deploying the SaaS live on secure scalable cloud servers." }
      ]}
      whyChooseUs={[
        { title: "No Tech Debt", desc: "We write strict, beautifully documented TypeScript code that is modular and clean, allowing your internal team to extend features easily." },
        { title: "Billing Made Easy", desc: "We design robust Stripe integrations that handle edge cases like card failures, subscription pauses, and pro-rated plan changes automatically." },
        { title: "Designed to Scale", desc: "Our architectures utilize lightweight, serverless, or scalable container structures, keeping your initial hosting fees incredibly low." }
      ]}
      faqs={[
        { q: "How long does a typical SaaS MVP build take with this package?", a: "A standard, highly functional SaaS platform is engineered and launched within 4 to 6 weeks, depending on the complexity of your core proprietary features." },
        { q: "Will I own the complete code and IP of the platform?", a: "Yes, 100%. Upon project completion, we hand over complete intellectual property and source code repositories (typically via GitHub) with zero licensing or developer lock-ins." },
        { q: "What database systems and backend servers do you use?", a: "We prefer highly robust relational databases (like PostgreSQL) paired with Node.js/Express and React. We can adapt this stack to use Google Firestore, Firebase Auth, or other systems based on your needs." }
      ]}
      relatedServices={[
        "Specialized Solutions",
        "Website Solutions",
        "AI & Automation"
      ]}
      ctaTitle="Ready to Bring Your SaaS Idea to Life?"
      ctaDesc="Partner with TOFU's full-stack engineers to build your custom software application. Schedule a product blueprint call today."
    />
  );
}
