import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function UXResearchStrategy() {
  return (
    <ServiceTemplate
      badge="UX RESEARCH & STRATEGY"
      title="Design Better Products Through Research, Insight, and Strategy"
      description="Great digital products begin with understanding people. Without research, businesses often build features users don't need, create confusing experiences, and invest in the wrong priorities.\n\nAt TOFU, we combine user research, business analysis, and UX strategy to help organizations make informed product decisions. Our approach reduces uncertainty, improves usability, and creates experiences that deliver measurable business value."
      whyMattersTitle="Why UX Research Matters"
      whyMattersDesc="Successful products are built on evidence—not assumptions.\n\nResearch saves both time and development costs."
      challenges={[
              "Building features users rarely use",
              "Low customer engagement",
              "Poor product adoption",
              "High user drop-off",
              "Confusing user journeys",
              "Limited customer insights",
              "Inconsistent product decisions",
              "Expensive redesigns",
              "Weak product-market fit",
              "High development risk"
      ]}
      solutions={[
              {
                      "title": "User Research",
                      "desc": "Understand your users through interviews, surveys, behavioral analysis, and observation to uncover their needs, motivations, and pain points."
              },
              {
                      "title": "User Persona Development",
                      "desc": "Create research-backed personas that help teams design products for real users instead of assumptions."
              },
              {
                      "title": "Customer Journey Mapping",
                      "desc": "Visualize every stage of the customer experience to identify friction points, opportunities, and moments that matter."
              },
              {
                      "title": "Information Architecture",
                      "desc": "Organize content, navigation, and features into clear structures that help users find information quickly and complete tasks efficiently."
              },
              {
                      "title": "User Flow Design",
                      "desc": "Map the most efficient paths users take to achieve their goals while reducing unnecessary complexity."
              },
              {
                      "title": "Feature Prioritization",
                      "desc": "Identify high-impact features based on user value, business objectives, technical feasibility, and product strategy."
              },
              {
                      "title": "Competitive UX Analysis",
                      "desc": "Evaluate competitor products to identify strengths, weaknesses, industry trends, and opportunities for differentiation."
              },
              {
                      "title": "Product UX Strategy",
                      "desc": "Develop a long-term experience strategy that aligns user needs with business goals and product growth."
              }
      ]}
      benefits={[
              "Better product decisions",
              "Higher user satisfaction",
              "Lower development costs",
              "Reduced product risks",
              "Stronger product-market fit",
              "Improved customer retention",
              "Faster product validation",
              "Increased business confidence"
      ]}
      targetAudienceTitle="Industries That Benefit Most"
      targetAudience={[
              "Startups",
              "SaaS Companies",
              "Enterprise Organizations",
              "E-commerce Businesses",
              "Healthcare Platforms",
              "Educational Technology",
              "Financial Services",
              "Government Organizations",
              "NGOs",
              "Digital Product Teams"
      ]}
      process={[
              {
                      "title": "1. Discovery",
                      "desc": "Understand your business objectives, product vision, users, and research goals."
              },
              {
                      "title": "2. Research",
                      "desc": "Gather qualitative and quantitative insights through user research, stakeholder interviews, and market analysis."
              },
              {
                      "title": "3. Analysis",
                      "desc": "Identify patterns, user needs, pain points, opportunities, and business priorities."
              },
              {
                      "title": "4. Strategy",
                      "desc": "Develop UX recommendations, customer journeys, information architecture, and product direction."
              },
              {
                      "title": "5. Action Plan",
                      "desc": "Deliver a practical roadmap that guides design, development, and future product improvements."
              }
      ]}
      whyChooseUs={[
              {
                      "title": "Research-Driven Decisions",
                      "desc": "We replace assumptions with evidence to help you build products that users genuinely value."
              },
              {
                      "title": "Business + User Perspective",
                      "desc": "Our recommendations balance customer needs with business objectives and technical realities."
              },
              {
                      "title": "Strategic Product Thinking",
                      "desc": "We don't just identify problems—we create practical strategies for solving them."
              },
              {
                      "title": "Cross-Functional Collaboration",
                      "desc": "We work closely with stakeholders, designers, developers, and business leaders throughout the research process."
              },
              {
                      "title": "Long-Term Product Partnership",
                      "desc": "As your product evolves, we continue providing insights that support ongoing improvement and innovation."
              }
      ]}
      faqs={[
              {
                      "q": "Why should we invest in UX research before design?",
                      "a": "Research reduces uncertainty, helps prioritize the right features, and minimizes expensive redesigns later in the project."
              },
              {
                      "q": "Can UX research improve an existing product?",
                      "a": "Yes. We analyze existing products to uncover usability issues, customer pain points, and opportunities for improvement."
              },
              {
                      "q": "Do you research competitors?",
                      "a": "Absolutely. Competitive UX analysis helps identify industry standards, market gaps, and opportunities for differentiation."
              },
              {
                      "q": "Is UX research only for large companies?",
                      "a": "No. Startups and small businesses often benefit even more because research helps validate ideas before significant development investment."
              },
              {
                      "q": "Will we receive actionable recommendations?",
                      "a": "Yes. Every engagement includes practical insights and prioritized recommendations that your team can implement."
              }
      ]}
      relatedServices={[
              {
                      "title": "Wireframing & Prototyping",
                      "link": "/solutions/ui-ux/wireframing-prototyping"
              },
              {
                      "title": "UX Audit & Usability Testing",
                      "link": "/solutions/ui-ux/ux-audit-usability"
              },
              {
                      "title": "Product Design Consulting",
                      "link": "/solutions/ui-ux/product-design-consulting"
              }
      ]}
      ctaTitle="Build Products Based on Insight, Not Assumption"
      ctaDesc="The most successful digital products begin with understanding users. Partner with TOFU to uncover meaningful insights, reduce product risks, and create experiences that people truly value."
    />
  );
}
