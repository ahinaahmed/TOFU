import React from 'react';
import { Rocket, Globe, TrendingUp, Building2, Zap, Cpu, Cloud, Network } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function Packages() {
  return (
    <ServiceTemplate
      badge="SERVICE PACKAGES"
      title="Ready-Made Business Solutions for Every Stage of Growth"
      description="Every business has different goals, challenges, and budgets. Choosing individual services can be time-consuming and often leaves gaps in your digital strategy. TOFU's Service Packages combine carefully selected solutions into complete, value-driven bundles that help businesses launch, grow, automate, and transform with confidence. Whether you're a startup building your first brand or an enterprise leading digital transformation, our packages provide everything you need in one strategic solution."
      whyMattersTitle="Why Choose a Package?"
      whyMattersDesc="Our packages are designed to provide complete, integrated solutions that solve real business problems, rather than disjointed services. By bundling branding, development, marketing, automation, and technology consulting, we help you save time, reduce costs, and ensure a unified digital strategy."
      challenges={[
        "Fragmented approach to digital growth with inconsistent tools",
        "Unpredictable expenses from coordinating multiple separate agencies",
        "Slow time-to-market due to alignment and communication gaps",
        "Operational bottlenecks caused by manual and repetitive tasks"
      ]}
      solutions={[
        {
          title: "Starter Package",
          desc: "Build a professional business identity and establish a strong digital foundation. Perfect for early-stage startups and local businesses.",
          link: "/solutions/packages/starter",
          icon: Rocket,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "Digital Presence Package",
          desc: "Launch a complete online presence that helps customers discover and trust your business across modern platforms.",
          link: "/solutions/packages/digital-presence",
          icon: Globe,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "Business Growth Package",
          desc: "Strengthen your brand, improve search visibility, and accelerate sustainable lead acquisition and customer conversion.",
          link: "/solutions/packages/business-growth",
          icon: TrendingUp,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Corporate Package",
          desc: "Enterprise-grade digital systems designed to improve process efficiency, security, and team collaboration at scale.",
          link: "/solutions/packages/corporate",
          icon: Building2,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        },
        {
          title: "Business Automation Package",
          desc: "Automate manual operations, connect disconnected systems, and streamline business workflows via intelligent bots.",
          link: "/solutions/packages/business-automation",
          icon: Zap,
          color: "text-amber-600 bg-amber-50 border-amber-100"
        },
        {
          title: "AI Transformation Package",
          desc: "Introduce state-of-the-art Artificial Intelligence to boost workplace productivity and personalize customer customer experiences.",
          link: "/solutions/packages/ai-transformation",
          icon: Cpu,
          color: "text-cyan-600 bg-cyan-50 border-cyan-100"
        },
        {
          title: "SaaS Launch Package",
          desc: "Accelerate your product roadmap and launch a scalable, fully custom, secure multi-tenant cloud-based SaaS platform.",
          link: "/solutions/packages/saas-launch",
          icon: Cloud,
          color: "text-sky-600 bg-sky-50 border-sky-100"
        },
        {
          title: "Enterprise Digital Transformation",
          desc: "Holistic modernization combining custom ERP/CRM, legacy system upgrades, advanced BI dashboards, and cloud migrations.",
          link: "/solutions/packages/enterprise-transformation",
          icon: Network,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        }
      ]}
      benefits={[
        "Complete End-to-End Business Solutions",
        "Significantly Better Value than Individual Services",
        "Accelerated Time-to-Market & Project Delivery",
        "Unified Visual Branding & Strategic Execution",
        "Dedicated Multi-Disciplinary Team & Project Managers",
        "Future-Proof Technology Choices & Frameworks"
      ]}
      targetAudienceTitle="Growth Stages We Support"
      targetAudience={[
        "New Startups & Aspiring Entrepreneurs",
        "Growing Small-to-Medium Businesses (SMBs)",
        "Established Companies Modernizing Legacy Operations",
        "Enterprises Aiming for Scalability & Process Automation"
      ]}
      process={[
        { title: "1. Growth Alignment", desc: "We evaluate your current business stage, immediate goals, and operational budget to recommend or customize the optimal package." },
        { title: "2. Strategic Architecture", desc: "Our product architects build a precise execution plan combining branding guidelines, design wireframes, and technology choices." },
        { title: "3. Multi-Track Delivery", desc: "TOFU's development, design, and automation teams work in parallel tracks to deliver robust, pixel-perfect results ahead of schedule." },
        { title: "4. Unified Testing & Launch", desc: "We run deep cross-browser, security, and automation workflow testing to guarantee absolute quality before taking your platform live." }
      ]}
      whyChooseUs={[
        { title: "Strategic Vision", desc: "We align every technical and creative deliverable with your overall business model and growth trajectory." },
        { title: "Zero Fragmented Code", desc: "All systems are built using cohesive, standardized modern software engineering practices." },
        { title: "Transparent Pricing", desc: "No hidden charges, no sudden hosting markups. Clear scope with defined milestones." },
        { title: "Long-Term Partners", desc: "We don't just deliver files; we partner with you to support and scale your operations continuously." }
      ]}
      faqs={[
        { q: "Can we customize a package to fit our exact needs?", a: "Absolutely! While our packages are optimized for value and cohesion, we regularly add or swap services to match unique business challenges." },
        { q: "Is ongoing hosting, support, and maintenance included?", a: "Yes, we offer flexible post-launch SLA agreements covering security updates, continuous monitoring, and ongoing feature development." },
        { q: "How do we get started?", a: "Simply click the consultation button, specify your current growth stage, and we will schedule an alignment call within 24 hours." }
      ]}
      relatedServices={[
        "Website Solutions",
        "AI & Automation",
        "Specialized Solutions",
        "Business Consulting"
      ]}
      ctaTitle="Ready to Choose Your Solution Package?"
      ctaDesc="Let's align on a tailored strategy. Contact TOFU's solution architects today to select the perfect package for your stage of growth."
    />
  );
}
