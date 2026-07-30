import React from 'react';
import { 
  Monitor, 
  Smartphone, 
  LayoutDashboard, 
  Cloud, 
  Building2, 
  Eye, 
  PenTool, 
  Palette, 
  ClipboardCheck, 
  Compass 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function UIUX() {
  return (
    <ServiceTemplate
      badge="UI/UX DESIGN SOLUTIONS"
      title="Design Digital Experiences That Users Love and Businesses Trust"
      description="Exceptional digital products begin with exceptional user experiences. Great design isn't just about aesthetics—it's about solving problems, improving usability, and helping businesses achieve measurable results.\n\nAt TOFU, we create intuitive, modern, and user-centered digital experiences for websites, mobile applications, SaaS platforms, enterprise systems, and custom software. Every interface is designed to improve usability, increase engagement, and support your business objectives."
      whyMattersTitle="Why UI/UX Design Matters"
      whyMattersDesc="A well-designed product creates better experiences, stronger engagement, and higher conversions.\n\nGood design is not decoration—it's a business advantage."
      challenges={[
              "Confusing user interfaces",
              "Poor user experience",
              "Low conversion rates",
              "High user drop-off",
              "Outdated product design",
              "Complex customer journeys",
              "Inconsistent design systems",
              "Poor mobile usability",
              "Limited accessibility",
              "Difficult enterprise workflows"
      ]}
      solutions={[
              {
                      "title": "Website UI Design",
                      "desc": "Create modern, responsive, and conversion-focused website interfaces that deliver exceptional user experiences.",
                      "link": "/solutions/ui-ux/website-ui-design",
                      icon: Monitor,
                      color: "text-blue-600 bg-blue-50 border-blue-100"
              },
              {
                      "title": "Mobile App UI/UX Design",
                      "desc": "Design intuitive mobile applications for iOS, Android, and cross-platform environments.",
                      "link": "/solutions/ui-ux/mobile-app-design",
                      icon: Smartphone,
                      color: "text-rose-600 bg-rose-50 border-rose-100"
              },
              {
                      "title": "Dashboard & Admin Panel Design",
                      "desc": "Build clean, data-driven dashboards and management systems that simplify complex business operations.",
                      "link": "/solutions/ui-ux/dashboard-design",
                      icon: LayoutDashboard,
                      color: "text-purple-600 bg-purple-50 border-purple-100"
              },
              {
                      "title": "SaaS Product Design",
                      "desc": "Design scalable Software-as-a-Service platforms focused on usability, productivity, and customer retention.",
                      "link": "/solutions/ui-ux/saas-product-design",
                      icon: Cloud,
                      color: "text-cyan-600 bg-cyan-50 border-cyan-100"
              },
              {
                      "title": "Enterprise Software UI",
                      "desc": "Create enterprise-grade interfaces for CRM, ERP, HRM, finance, operations, and internal business systems.",
                      "link": "/solutions/ui-ux/enterprise-software-ui",
                      icon: Building2,
                      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
              },
              {
                      "title": "UX Research & Strategy",
                      "desc": "Understand users through research, journey mapping, usability evaluation, and strategic UX planning.",
                      "link": "/solutions/ui-ux/ux-research-strategy",
                      icon: Eye,
                      color: "text-indigo-600 bg-indigo-50 border-indigo-100"
              },
              {
                      "title": "Wireframing & Prototyping",
                      "desc": "Visualize ideas quickly through low-fidelity wireframes and interactive prototypes before development begins.",
                      "link": "/solutions/ui-ux/wireframing-prototyping",
                      icon: PenTool,
                      color: "text-pink-600 bg-pink-50 border-pink-100"
              },
              {
                      "title": "Design Systems",
                      "desc": "Develop scalable design systems with reusable components, typography, color standards, and UI guidelines.",
                      "link": "/solutions/ui-ux/design-systems",
                      icon: Palette,
                      color: "text-amber-600 bg-amber-50 border-amber-100"
              },
              {
                      "title": "UX Audit & Usability Testing",
                      "desc": "Evaluating digital products to uncover usability issues, improve user satisfaction, and optimize business performance.",
                      "link": "/solutions/ui-ux/ux-audit-usability",
                      icon: ClipboardCheck,
                      color: "text-teal-600 bg-teal-50 border-teal-100"
              },
              {
                      "title": "Product Design Consulting",
                      "desc": "Helping founders, executives, and product teams make smarter product decisions through strategic design leadership.",
                      "link": "/solutions/ui-ux/product-design-consulting",
                      icon: Compass,
                      color: "text-sky-600 bg-sky-50 border-sky-100"
              }
      ]}
      benefits={[
              "Improve user satisfaction",
              "Increase customer engagement",
              "Boost conversion rates",
              "Simplify complex workflows",
              "Reduce user frustration",
              "Strengthen brand perception",
              "Improve product adoption",
              "Support long-term business growth"
      ]}
      targetAudienceTitle="Industries That Benefit Most"
      targetAudience={[
              "Healthcare",
              "Education",
              "Finance",
              "E-commerce",
              "Real Estate",
              "Logistics",
              "Manufacturing",
              "Hospitality",
              "Government",
              "NGOs",
              "Technology & SaaS"
      ]}
      process={[
              {
                      "title": "1. Discovery",
                      "desc": "Understand your users, business goals, and product vision."
              },
              {
                      "title": "2. Research",
                      "desc": "Analyze user behavior, competitors, and business requirements."
              },
              {
                      "title": "3. UX Strategy",
                      "desc": "Plan user flows, information architecture, and customer journeys."
              },
              {
                      "title": "4. UI Design",
                      "desc": "Design visually engaging, accessible, and responsive interfaces."
              },
              {
                      "title": "5. Validation & Handoff",
                      "desc": "Prototype, test, refine, and prepare designs for seamless development."
              }
      ]}
      whyChooseUs={[
              {
                      "title": "User-Centered Design",
                      "desc": "Every design decision begins with understanding your users."
              },
              {
                      "title": "Business-Focused UX",
                      "desc": "Beautiful interfaces are valuable only when they help achieve measurable business outcomes."
              },
              {
                      "title": "Enterprise Design Standards",
                      "desc": "We create scalable systems suitable for startups, growing businesses, and enterprise organizations."
              },
              {
                      "title": "Developer-Friendly Delivery",
                      "desc": "Our designs are organized, documented, and ready for efficient implementation."
              },
              {
                      "title": "Long-Term Product Partner",
                      "desc": "We support continuous product improvements beyond the initial design phase."
              }
      ]}
      faqs={[
              {
                      "q": "Do you only design interfaces?",
                      "a": "No. We focus on the complete user experience, including research, user flows, wireframes, prototypes, and design systems."
              },
              {
                      "q": "Can you redesign an existing product?",
                      "a": "Yes. We improve existing websites, mobile apps, dashboards, and enterprise software while preserving business continuity."
              },
              {
                      "q": "Do you design for developers?",
                      "a": "Absolutely. Every project includes organized design files, specifications, and developer-ready assets."
              },
              {
                      "q": "Do you build the product too?",
                      "a": "Yes. Through TOFU's Website Solutions and Technology Services, we can support both design and development."
              },
              {
                      "q": "Is UI/UX only for mobile apps?",
                      "a": "No. We design websites, web applications, SaaS platforms, enterprise systems, dashboards, customer portals, and many other digital products."
              }
      ]}
      relatedServices={[
              {
                      "title": "Website Solutions",
                      "link": "/services/website-solutions"
              },
              {
                      "title": "AI & Automation",
                      "link": "/solutions/ai-automation"
              },
              {
                      "title": "Branding & Creative",
                      "link": "/services/branding-solutions"
              },
              {
                      "title": "Project Management",
                      "link": "/solutions/project-management"
              }
      ]}
      ctaTitle="Great Products Begin with Great User Experiences"
      ctaDesc="Whether you're launching a new digital product or improving an existing one, TOFU helps you design experiences that delight users, strengthen your brand, and drive measurable business results."
    />
  );
}
