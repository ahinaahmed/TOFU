import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function ProductDesignConsulting() {
  return (
    <ServiceTemplate
      badge="PRODUCT DESIGN CONSULTING"
      title="Transform Product Ideas into Successful Digital Experiences"
      description="Building a successful digital product requires more than great design—it requires the right strategy, informed decisions, and a deep understanding of users, business goals, and technology.\n\nAt TOFU, we provide strategic product design consulting to help founders, executives, and product teams reduce uncertainty, prioritize the right opportunities, and build products that deliver measurable business value.\n\nWhether you're launching a new product, scaling an existing platform, or redesigning a complex system, we help you make confident product decisions every step of the way."
      whyMattersTitle="Why Product Design Consulting Matters"
      whyMattersDesc="Great products are built through great decisions.\n\nA better strategy creates a better product."
      challenges={[
              "Unclear product vision",
              "Feature overload",
              "Weak product-market fit",
              "Conflicting stakeholder priorities",
              "Poor user experience",
              "Inefficient product planning",
              "Slow product growth",
              "Expensive redesigns",
              "Low customer retention",
              "Limited product strategy"
      ]}
      solutions={[
              {
                      "title": "Product Strategy",
                      "desc": "Define your product vision, goals, roadmap, and long-term growth strategy."
              },
              {
                      "title": "Product Discovery Workshops",
                      "desc": "Collaborate with stakeholders to clarify business objectives, customer needs, product requirements, and success metrics."
              },
              {
                      "title": "MVP Planning",
                      "desc": "Identify the minimum feature set needed to validate your idea quickly while reducing development costs and time-to-market."
              },
              {
                      "title": "Feature Prioritization",
                      "desc": "Evaluate features based on business value, customer impact, implementation complexity, and strategic importance."
              },
              {
                      "title": "Product Roadmap Planning",
                      "desc": "Develop phased product roadmaps that align with business priorities, user needs, and future scalability."
              },
              {
                      "title": "UX & Product Reviews",
                      "desc": "Review existing products to identify opportunities for improving usability, customer experience, and business performance."
              },
              {
                      "title": "Cross-Functional Collaboration",
                      "desc": "Facilitate collaboration between founders, product managers, designers, developers, marketing teams, and business stakeholders."
              },
              {
                      "title": "Design Leadership & Advisory",
                      "desc": "Provide ongoing strategic guidance throughout the product lifecycle—from concept to launch and beyond."
              }
      ]}
      benefits={[
              "Better product decisions",
              "Reduced business risk",
              "Faster product validation",
              "Improved team alignment",
              "Stronger product-market fit",
              "Higher customer satisfaction",
              "Better return on investment",
              "Sustainable product growth"
      ]}
      targetAudienceTitle="Industries That Benefit Most"
      targetAudience={[
              "Startup Founders",
              "Product Managers",
              "CEOs & Executives",
              "SaaS Companies",
              "Enterprise Organizations",
              "Innovation Teams",
              "Digital Transformation Projects",
              "Government Initiatives",
              "NGOs",
              "Technology Companies"
      ]}
      process={[
              {
                      "title": "1. Discovery",
                      "desc": "Understand your vision, business goals, users, challenges, and market opportunities."
              },
              {
                      "title": "2. Product Assessment",
                      "desc": "Evaluate your current product, competitive landscape, customer needs, and business objectives."
              },
              {
                      "title": "3. Strategic Planning",
                      "desc": "Develop a practical product strategy, roadmap, feature priorities, and experience recommendations."
              },
              {
                      "title": "4. Executive Alignment",
                      "desc": "Work with leadership teams to align business goals, technical feasibility, user needs, and investment priorities."
              },
              {
                      "title": "5. Ongoing Advisory",
                      "desc": "Continue supporting product evolution through strategic reviews, roadmap updates, and continuous improvement."
              }
      ]}
      whyChooseUs={[
              {
                      "title": "Business-Driven Product Thinking",
                      "desc": "We approach every product as a business investment—not simply a design project."
              },
              {
                      "title": "User-Centered Strategy",
                      "desc": "Our recommendations balance customer needs, business goals, and technical feasibility."
              },
              {
                      "title": "Cross-Disciplinary Expertise",
                      "desc": "We combine UX design, business consulting, technology strategy, and digital transformation expertise under one partner."
              },
              {
                      "title": "Executive-Level Perspective",
                      "desc": "We help leadership teams make confident, evidence-based product decisions."
              },
              {
                      "title": "Long-Term Partnership",
                      "desc": "We stay involved beyond planning to help your product adapt, grow, and succeed."
              }
      ]}
      faqs={[
              {
                      "q": "Is this service only for startups?",
                      "a": "No. We work with startups, growing businesses, enterprise organizations, and public sector institutions."
              },
              {
                      "q": "Can you help validate a new product idea?",
                      "a": "Yes. We help evaluate market opportunities, user needs, business viability, and MVP scope before development begins."
              },
              {
                      "q": "Do you work with existing product teams?",
                      "a": "Absolutely. We collaborate with founders, product managers, designers, developers, and executive leadership."
              },
              {
                      "q": "Can TOFU also design and develop the product?",
                      "a": "Yes. We provide end-to-end services—from research and strategy to UI/UX design, software development, AI integration, and long-term support."
              },
              {
                      "q": "Is this a one-time engagement or ongoing partnership?",
                      "a": "Both options are available. We can provide one-time strategic consulting or ongoing product advisory services."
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
                      "title": "Business Consulting & Development",
                      "link": "/solutions/business-consulting"
              }
      ]}
      ctaTitle="Build Better Products with the Right Strategy"
      ctaDesc="The most successful products aren't created by chance—they're built through thoughtful decisions, continuous learning, and strategic execution. Partner with TOFU to transform ideas into products that create lasting value for both your users and your business."
    />
  );
}
