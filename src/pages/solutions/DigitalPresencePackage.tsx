import React from 'react';
import { Globe, Briefcase, Search, Share2, Mail, Users } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function DigitalPresencePackage() {
  return (
    <ServiceTemplate
      badge="DIGITAL PRESENCE PACKAGE"
      title="Establish a Rich, Multi-Page Online Footprint"
      description="Modern buyers want to thoroughly research businesses before initiating contact. A single-page landing site is often insufficient to represent a diverse suite of services, complex case studies, and corporate history. Our Digital Presence Package provides growing service providers, small-to-medium enterprises, and local brands with a structured, custom-designed, multi-page web platform built to engage prospects, drive search visibility, and capture commercial intent."
      whyMattersTitle="The Inbound Traffic Engine"
      whyMattersDesc="To win high-ticket b2b contracts or premium b2c clients, your online presentation must match your real-world capability. Providing dedicated pages for each of your key services, introducing an elegant historical portfolio of client case studies, and optimizing every page's meta architecture for Google Search is the only way to build a reliable inbound client pipeline."
      challenges={[
        "Single-page sites that feel cramped and fail to represent multiple distinct services",
        "Loss of high-intent organic Google traffic due to a lack of keyword-specific service subpages",
        "No structured mechanism or interactive gallery to highlight successful historical client projects",
        "Disconnect between social media campaigns and the main conversion landing points"
      ]}
      solutions={[
        {
          title: "Custom Multi-Page Design & Build",
          desc: "We build up to 6 custom designed pages (typically Home, Services, Company/About, Case Studies, Careers, and Contact) with clean layouts, custom animations, and professional copywriting.",
          icon: Globe,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "Interactive Client Case Studies / Portfolio",
          desc: "A custom-engineered visual grid allowing you to organize, categorize, and showcase your historical works, client feedback, and real-world results in high fidelity.",
          icon: Briefcase,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "On-Page SEO Optimization",
          desc: "We write precise meta tags, optimize image sizes, map semantic HTML hierarchies, and perform page-speed adjustments to ensure your business ranks highly for relevant commercial keywords.",
          icon: Search,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Social Media & API Connections",
          desc: "Unify your digital channels. We embed interactive social feeds, link your social channels with optimized metadata images, and integrate live chat widgets or newsletter capture blocks.",
          icon: Share2,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        }
      ]}
      benefits={[
        "Showcases Multiple Core Services on Dedicated Search-Optimized Subpages",
        "Captures High-Value Client Inquiries with Optimized Form Funnels",
        "Builds Unshakeable Trust with Structured Case Studies & Social Proof",
        "Ensures Blazing-Fast Load Speeds Across Mobile, Tablet, and Desktop Devices",
        "Drives Unpaid Organic Google Traffic through Keyword Strategy",
        "Integrates CRM or Booking Software Directly into Your Contact Forms"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Service Agencies (Marketing, Consulting, Architecture, Recruitment)",
        "Established Local Brands Expanding into Multiple Operational Regions",
        "B2B Service Companies Aiming to Close Large-Scale Commercial Contracts",
        "Product Brands Launching a Dedicated Informational Hub alongside Social Channels"
      ]}
      process={[
        { title: "1. Content & Architecture Mapping", desc: "We map out your site's full structure, defining service pages, target focus keywords, and wireframing conversion points." },
        { title: "2. Premium UI/UX Design", desc: "Our product designers build interactive desktop and mobile prototypes of all pages, matching your brand guidelines perfectly." },
        { title: "3. Clean React Development", desc: "Our React engineers build the approved layout, integrating reusable UI components, optimizing site performance, and mapping form submissions." },
        { title: "4. Deployment & Search Indexing", desc: "We secure your cloud hosting, connect custom domains, perform final site-speed audits, submit XML sitemaps directly to Google Search Console." }
      ]}
      whyChooseUs={[
        { title: "Zero Developer Bloat", desc: "Unlike template-based web builder platforms, our custom React sites load instantly, helping your SEO rankings enormously." },
        { title: "Tailored Case Studies", desc: "We design a presentation structure that aligns with how your clients purchase, emphasizing numbers, metrics, and outcomes." },
        { title: "Security Built-In", desc: "Static and client-side page generation means there are no databases or plugins for malicious actors to hack." }
      ]}
      faqs={[
        { q: "How many subpages are included in this package?", a: "The standard package includes up to 6 custom-designed pages (e.g. Home, About, Services Hub, Individual Service Page, Portfolio, and Contact). Additional pages can be added seamlessly." },
        { q: "Can we manage, edit, or add articles/blog posts ourselves?", a: "Yes. If requested, we can connect a headless CMS (like Sanity, Straity, or Contentful) so your team can add articles or update portfolio items without writing code." },
        { q: "Will my website look good on iPhones and tablets?", a: "Absolutely. Responsive design is a core engineering guideline for TOFU. Every single interactive card, navigation element, and visual asset adapts fluidly to all screen dimensions." }
      ]}
      relatedServices={[
        "Website Solutions",
        "Branding Solutions",
        "AI & Automation"
      ]}
      ctaTitle="Ready to Upgrade Your Corporate Web Presence?"
      ctaDesc="Connect with a TOFU digital architect to map out your multi-page structure and attract premium inbound contracts today."
    />
  );
}
