import React from 'react';
import { ShieldCheck, Target, Palette, Globe, Mail, MapPin } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function StarterPackage() {
  return (
    <ServiceTemplate
      badge="STARTER PACKAGE"
      title="Build a Professional Identity & Secure Your Web Foundation"
      description="Establishing a professional brand identity and a modern, secure, and blazing-fast online footprint is critical to winning customer trust. Our Starter Package provides early-stage startups, freelancers, local businesses, and entrepreneurs with everything they need to launch a beautiful online identity and begin attracting clients from day one."
      whyMattersTitle="Why the Starter Package is Critical"
      whyMattersDesc="First impressions are everything in the digital economy. A mismatched logo, an unoptimized template website, or using a generic email address (like @gmail.com) instantly signals a lack of professional stature. This package consolidates premium custom branding, professional business email setup, high-performance web development, and local SEO discovery into one seamless, cost-effective launch pad."
      challenges={[
        "Fragmented brand presentation across multiple uncoordinated freelancers",
        "High initial launch costs and confusing platform/hosting options",
        "Slow, unoptimized website templates that fail to convert organic visitors",
        "Poor local visibility and lack of professional corporate communication channels"
      ]}
      solutions={[
        {
          title: "Premium Logo & Brand Identity",
          desc: "Our senior design team collaborates with you to craft a modern, custom logo, choose a balanced color palette, establish elegant typography pairings, and document a cohesive brand style guide.",
          icon: Palette,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "High-Conversion Custom Landing Page",
          desc: "We design and engineer a blazing-fast, responsive one-page business website using React and Tailwind CSS. It is fully optimized for mobile devices and engineered to convert visitors into inquiries.",
          icon: Globe,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "Corporate Email & Cloud Setup",
          desc: "Set up secure domain registration, connect high-speed cloud hosting with SSL security certificates, and establish up to 3 custom corporate email addresses (e.g., info@yourcompany.com).",
          icon: Mail,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Google Business & Local Discovery",
          desc: "Claim, verify, and fully optimize your Google Business Profile and Google Maps listings. We align your local SEO configuration so nearby prospects can find your services instantly.",
          icon: MapPin,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        }
      ]}
      benefits={[
        "Establishes Instant Credibility with Premium Custom Visual Branding",
        "Unifies All Launch Tasks with One Trusted Engineering Partner",
        "Provides 100% Mobile-Responsive, Super-Fast Modern Landing Page",
        "Guarantees High-Speed Secure Cloud Web Hosting with SSL Included",
        "Delivers Local Search Discoverability to Drive Organic Local Leads",
        "Enables Corporate Grade Professional Email Setup in Under 48 Hours"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Early-Stage Tech and Services Startups",
        "Local Business Owners (Clinics, Studios, Trade Professionals)",
        "Freelancers & Independent Consultants Upgrading Their Footprint",
        "E-Commerce Founders Preparing for a Soft Product Launch"
      ]}
      process={[
        { title: "1. Brand Strategy Alignment", desc: "We host an initial intake session to align on your business's visual direction, core audience, and value proposition." },
        { title: "2. Identity Crafting", desc: "Our creative design team outputs custom logo mockups, typography options, and modern color palettes for your final selection." },
        { title: "3. Coding & Copywriting", desc: "We draft engaging high-conversion copy and develop your custom React/Vite landing page, ensuring absolute performance speeds." },
        { title: "4. Global Launch & Handover", desc: "We handle DNS configurations, point corporate emails to Google Workspace/Outlook, publish the site live, and deliver a clean documentation packet." }
      ]}
      whyChooseUs={[
        { title: "Handcrafted Architecture", desc: "No generic templates or bloated builders. We write clean, custom code that loads in milliseconds." },
        { title: "Saves Valuable Time", desc: "Skip the headache of managing three separate agencies. We unify branding, coding, SEO, and email setups." },
        { title: "Upgrade Ready", desc: "We use a modular, component-based structure so you can seamlessly expand your site into a multi-page app or portal as you grow." }
      ]}
      faqs={[
        { q: "How long does the entire Starter Package take to deliver?", a: "A typical timeline from kickoff to live publication and Google Business setup is 7 to 14 business days, depending on prompt review approvals." },
        { q: "Can we add more sections or pages to the website later?", a: "Absolutely. The landing page is coded in React, which is highly modular. Upgrading to a multi-page website or integrating custom client portals is extremely straightforward." },
        { q: "Do you purchase the domain and host the site for us?", a: "We guide you in registering your domain to ensure you retain 100% legal ownership. We then configure and include 12 months of high-speed cloud hosting and continuous technical support." }
      ]}
      relatedServices={[
        "Website Solutions",
        "Branding Solutions",
        "Business Consulting"
      ]}
      ctaTitle="Ready to Launch Your Digital Footprint?"
      ctaDesc="Choose TOFU to handle your brand launch. Contact our launch coordinators today to kickstart your Starter Package."
    />
  );
}
