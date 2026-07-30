import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function DesignSystems() {
  return (
    <ServiceTemplate
      badge="DESIGN SYSTEMS"
      title="Build Consistent, Scalable Digital Products with a Robust Design System"
      description="As digital products grow, maintaining consistency across screens, teams, and platforms becomes increasingly challenging. Without a design system, products often suffer from inconsistent interfaces, duplicated work, slower development, and fragmented user experiences.\n\nAt TOFU, we create scalable design systems that unify design and development through reusable components, standardized guidelines, and collaborative workflows—helping organizations build products faster while maintaining exceptional quality."
      whyMattersTitle="Why Design Systems Matter"
      whyMattersDesc="Consistency is the foundation of great digital products.\n\nDesign once. Use everywhere."
      challenges={[
              "Inconsistent UI components",
              "Different styles across screens",
              "Duplicate design work",
              "Slow design iterations",
              "Poor collaboration between designers and developers",
              "Difficult product scaling",
              "Accessibility inconsistencies",
              "High maintenance costs",
              "Fragmented brand identity",
              "Lack of documentation"
      ]}
      solutions={[
              {
                      "title": "UI Component Library",
                      "desc": "Create reusable components such as buttons, forms, cards, tables, navigation, modals, alerts, and other interface elements."
              },
              {
                      "title": "Design Tokens",
                      "desc": "Establish standardized colors, typography, spacing, border radius, shadows, icons, and motion principles for consistent implementation."
              },
              {
                      "title": "Interaction Guidelines",
                      "desc": "Define behaviors for states, transitions, animations, responsiveness, accessibility, and user interactions."
              },
              {
                      "title": "Brand Integration",
                      "desc": "Align your digital products with your brand identity through consistent visual language and design standards."
              },
              {
                      "title": "Cross-Platform Design Systems",
                      "desc": "Develop unified systems for web applications, mobile apps, dashboards, SaaS products, and enterprise software."
              },
              {
                      "title": "Developer Documentation",
                      "desc": "Provide clear implementation guidelines, component specifications, usage examples, and handoff documentation."
              },
              {
                      "title": "Accessibility Standards",
                      "desc": "Build design systems that follow accessibility best practices to create inclusive digital experiences."
              },
              {
                      "title": "Design Governance",
                      "desc": "Establish processes for maintaining, updating, and evolving your design system as your product grows."
              }
      ]}
      benefits={[
              "Faster product development",
              "Better design consistency",
              "Improved collaboration",
              "Easier maintenance",
              "Lower long-term costs",
              "Better accessibility",
              "Stronger brand experience",
              "Scalable product growth"
      ]}
      targetAudienceTitle="Industries That Benefit Most"
      targetAudience={[
              "SaaS Companies",
              "Enterprise Organizations",
              "Product Teams",
              "Design Teams",
              "Development Teams",
              "Startups preparing to scale",
              "Government Digital Platforms",
              "Healthcare Software",
              "Financial Services",
              "Multi-Product Organizations"
      ]}
      process={[
              {
                      "title": "1. Audit",
                      "desc": "Review your existing products, components, workflows, and brand standards."
              },
              {
                      "title": "2. Standardization",
                      "desc": "Define reusable UI components, design tokens, patterns, and visual guidelines."
              },
              {
                      "title": "3. System Creation",
                      "desc": "Build a scalable design system with reusable assets and comprehensive documentation."
              },
              {
                      "title": "4. Collaboration",
                      "desc": "Align designers and developers through shared standards, workflows, and implementation practices."
              },
              {
                      "title": "5. Continuous Evolution",
                      "desc": "Support ongoing updates, governance, and improvements as your product ecosystem grows."
              }
      ]}
      whyChooseUs={[
              {
                      "title": "System-First Thinking",
                      "desc": "We build frameworks that scale with your products—not just individual screens."
              },
              {
                      "title": "Design & Development Alignment",
                      "desc": "Our design systems bridge the gap between creative teams and engineering teams."
              },
              {
                      "title": "Enterprise Scalability",
                      "desc": "Every system is designed to support multiple products, platforms, and future expansion."
              },
              {
                      "title": "Accessibility by Design",
                      "desc": "We incorporate accessibility standards from the beginning—not as an afterthought."
              },
              {
                      "title": "Long-Term Product Governance",
                      "desc": "We help organizations maintain consistency through documentation, processes, and continuous improvement."
              }
      ]}
      faqs={[
              {
                      "q": "What is a Design System?",
                      "a": "A Design System is a centralized collection of reusable components, design standards, documentation, and guidelines that ensure consistency across digital products."
              },
              {
                      "q": "Do startups need a Design System?",
                      "a": "Yes. Even small teams benefit from faster development, consistent interfaces, and easier product scaling."
              },
              {
                      "q": "Can you create a Design System from an existing product?",
                      "a": "Absolutely. We audit your current interfaces and transform them into a structured, reusable design system."
              },
              {
                      "q": "Will developers be able to use it easily?",
                      "a": "Yes. Every design system includes developer-friendly specifications, documentation, and implementation guidance."
              },
              {
                      "q": "Can the Design System evolve over time?",
                      "a": "Yes. Design Systems are living assets that grow alongside your products, teams, and business needs."
              }
      ]}
      relatedServices={[
              {
                      "title": "UX Research & Strategy",
                      "link": "/solutions/ui-ux/ux-research-strategy"
              },
              {
                      "title": "SaaS Product Design",
                      "link": "/solutions/ui-ux/saas-product-design"
              },
              {
                      "title": "Enterprise Software UI Design",
                      "link": "/solutions/ui-ux/enterprise-software-ui"
              }
      ]}
      ctaTitle="Create Products That Stay Consistent as They Grow"
      ctaDesc="A Design System is more than a collection of components—it's the foundation for scalable digital products. Partner with TOFU to build a unified design ecosystem that empowers your teams and supports long-term innovation."
    />
  );
}
