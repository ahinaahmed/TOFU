import React from 'react';
import { TrendingUp, Target, BarChart2, Mail, Users, Zap } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessGrowthPackage() {
  return (
    <ServiceTemplate
      badge="BUSINESS GROWTH PACKAGE"
      title="Accelerate Inbound Lead Acquisition & Brand Authority"
      description="Establishing a digital presence is only the first half of the equation; the real challenge is driving high-intent, predictable traffic and converting those anonymous visitors into paying customers. Our Business Growth Package is engineered for established businesses, high-growth service firms, and ambitious brands looking to dominate Google rankings, run optimized landing page funnels, automate lead capture directly into their CRM, and acquire clients cost-effectively."
      whyMattersTitle="Scaling Revenue Through Scientific Marketing"
      whyMattersDesc="Uncoordinated marketing activities waste valuable ad budgets and lead to stagnant sales loops. This package brings together advanced technical SEO, high-conversion landing page design, conversion rate optimization (CRO) via user behavior tracking, and digital sales enablement collateral into a single unified growth engine."
      challenges={[
        "Stagnant or low website traffic with minimal organic discovery from search",
        "Wasting budgets on paid traffic that leaves the site without converting",
        "Manual, slow, or disorganized lead routing that causes sales agents to lose prospects",
        "Lack of high-impact marketing materials and unified visual templates to close deals"
      ]}
      solutions={[
        {
          title: "Advanced Search Engine Dominance (SEO)",
          desc: "We perform full competitor backlink profiling, keyword mapping, high-intent landing page copy design, and technical schema integrations to rank your services at the top of Google searches.",
          icon: TrendingUp,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "High-Conversion Lead Funnels & Magnets",
          desc: "Custom-coded lead capture mechanisms, modern quote calculators, interactive questionnaires, and automated PDF delivery tools designed to capture commercial intent at high conversion rates.",
          icon: Target,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "Behavioral Analytics & CRO Integration",
          desc: "We configure secure user-interaction tracking, session recordings, and click-heatmaps to understand where visitors face friction, allowing us to continuously polish visual layouts for peak conversion performance.",
          icon: BarChart2,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "CRM & Marketing Email Automation",
          desc: "Connect your intake forms directly to your sales CRM (e.g. HubSpot, Salesforce, Pipedrive) and trigger instant, customized email follow-ups to ensure your sales team never misses a hot lead.",
          icon: Zap,
          color: "text-amber-600 bg-amber-50 border-amber-100"
        }
      ]}
      benefits={[
        "Drives High-Intent, Unpaid Organic Traffic from Your Core Service Keyword Searches",
        "Boosts Site Conversion Rates using Professional Psychology-Based UI Layouts",
        "Automates CRM Data Routing to Ensure Lead Response Times under 5 Minutes",
        "Unifies Sales & Marketing Collateral with Cohesive, Premium Digital Decks",
        "Provides Full Dashboard Analytics to Track ROI and Customer Acquisition Costs",
        "Scales Client Acquisition without Needing Ongoing Expensive Advertising Budgets"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Established Agencies and B2B Firms Wanting to Scale Monthly Client Intake",
        "Growing E-Commerce Brands Seeking to Maximize Traffic and Average Order Value",
        "Multi-Location Businesses Dominating Local and National Service Searches",
        "Software and Consultancy Firms Preparing for Aggressive Product Scaling"
      ]}
      process={[
        { title: "1. Competitor & Keyword Audits", desc: "We run deep technical audits on your industry competitors, mapping out high-value keywords, traffic trends, and backlink opportunities." },
        { title: "2. Landing Funnel Engineering", desc: "Our team designs custom, distraction-free landing experiences with tailored value statements and interactive inquiry elements." },
        { title: "3. Workflow & Tracking Setup", desc: "We deploy secure user interaction recorders, hook up your sales CRM, and setup custom automated follow-up sequences." },
        { title: "4. Continuous Growth Optimizations", desc: "We review behavioral analytics, perform visual layout adjustments, run A/B tests on CTA placement to continuously maximize conversion margins." }
      ]}
      whyChooseUs={[
        { title: "Metrics Over Vanity", desc: "We do not focus on meaningless pageviews. We focus on conversion rates, qualified sales meetings, and real pipeline growth." },
        { title: "Technical Superiority", desc: "Our high-performance custom-coded React funnels load significantly faster than bloated page builders, which drastically decreases ad drop-off rates." },
        { title: "Seamless Handshake", desc: "We unify your marketing pages with your internal sales operations, creating a frictionless path from prospect search to closed deal." }
      ]}
      faqs={[
        { q: "How long does it take to see results from the SEO upgrades?", a: "While search engines can take 3 to 6 months to fully re-index and reward organic rankings, we implement rapid technical fixes that often yield early ranking improvements within 30 to 45 days." },
        { q: "Will this package integrate with my existing sales software?", a: "Yes. Our engineering team integrates with HubSpot, Pipedrive, Salesforce, ActiveCampaign, Mailchimp, and other popular SaaS platforms to ensure flawless operational synchronization." },
        { q: "Do you manage paid ad budgets within this package?", a: "This package focuses on the conversion destination, landing page code, SEO, and sales enablement collateral. If you are planning Google or LinkedIn ad campaigns, we can design matching custom conversion funnels to ensure your ad spend converts efficiently." }
      ]}
      relatedServices={[
        "Website Solutions",
        "AI & Automation",
        "Business Consulting"
      ]}
      ctaTitle="Ready to Accelerate Your Customer Growth?"
      ctaDesc="Speak with a growth architect at TOFU today to map out your conversion funnels and dominate search rankings."
    />
  );
}
