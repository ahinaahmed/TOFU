import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function AIStrategy() {
  return (
    <ServiceTemplate
      badge="AI STRATEGY & CONSULTING"
      title="Strategic AI Consulting for Forward-Thinking Organizations"
      description="Navigate the complex world of Artificial Intelligence with confidence. TOFU provides strategic AI consulting to help businesses identify opportunities, mitigate risks, and develop comprehensive roadmaps for successful technology adoption."
      whyMattersTitle="Why AI Strategy Matters"
      whyMattersDesc="Implementing AI without a clear strategy often leads to wasted resources and disconnected systems. A solid AI strategy ensures that every technological investment directly supports your business goals, operational requirements, and long-term vision."
      challenges={[
        "Uncertainty about how AI can actually benefit the business",
        "Fear of investing in the wrong technology or platforms",
        "Lack of internal expertise to evaluate AI opportunities",
        "Concerns regarding data privacy, security, and compliance",
        "Difficulty securing stakeholder buy-in for transformation initiatives"
      ]}
      solutions={[
        { title: "AI Readiness Assessment", desc: "Evaluate your organization's technical infrastructure, data quality, and culture to determine readiness for AI adoption." },
        { title: "Use Case Identification", desc: "Pinpoint specific business problems and operational bottlenecks that can be solved with AI solutions." },
        { title: "Technology Selection", desc: "Receive unbiased recommendations on the best AI platforms, LLMs, and automation tools for your specific needs." },
        { title: "Implementation Roadmapping", desc: "Develop a phased, step-by-step plan for rolling out AI initiatives across your organization." },
        { title: "Risk & Compliance Advisory", desc: "Ensure your AI strategy adheres to data protection regulations and industry security standards." }
      ]}
      benefits={[
        "Invest in technology with a clear, measurable ROI",
        "Avoid costly missteps and incompatible technology choices",
        "Align AI initiatives with overarching business objectives",
        "Build internal confidence and secure stakeholder approval",
        "Ensure data security and ethical AI usage",
        "Create a scalable foundation for future technological growth"
      ]}
      targetAudienceTitle="Who Needs AI Strategy?"
      targetAudience={[
        "Enterprise Organizations",
        "Scaling Startups",
        "Financial Institutions",
        "Healthcare Providers",
        "Manufacturing Leaders",
        "Professional Services Firms"
      ]}
      process={[
        { title: "1. Business Alignment", desc: "We start by understanding your core business goals, challenges, and competitive landscape." },
        { title: "2. Data & Systems Audit", desc: "We assess your current technology stack and data architecture to determine AI feasibility." },
        { title: "3. Opportunity Mapping", desc: "We identify and prioritize AI use cases based on potential impact and implementation effort." },
        { title: "4. Strategic Roadmap", desc: "We deliver a comprehensive, phased roadmap detailing timelines, resources, and technology recommendations." },
        { title: "5. Execution Support", desc: "We transition from strategy to execution, guiding your team through the implementation process." }
      ]}
      whyChooseUs={[
        { title: "Business-Centric Focus", desc: "We prioritize business outcomes over technological hype, ensuring real-world value." },
        { title: "Unbiased Recommendations", desc: "We are technology agnostic, recommending only what truly fits your business model." },
        { title: "Holistic Approach", desc: "We consider technology, people, processes, and culture when developing your strategy." },
        { title: "Proven Methodologies", desc: "Our frameworks are designed to minimize risk while accelerating digital transformation." },
        { title: "End-to-End Capability", desc: "Beyond strategy, we have the technical expertise to actually build and implement the solutions we recommend." }
      ]}
      faqs={[
        { q: "What is an AI Readiness Assessment?", a: "It is an evaluation of your current data infrastructure, technical capabilities, and business processes to determine if you are prepared to adopt AI." },
        { q: "How long does the strategic consulting phase take?", a: "Depending on the size of your organization, a comprehensive AI strategy engagement typically takes between 2 to 6 weeks." },
        { q: "Do you only work with specific AI vendors?", a: "No. We are vendor-agnostic and will recommend the best tools (OpenAI, Google Cloud, AWS, custom models, etc.) based purely on your needs." },
        { q: "Can you help present the strategy to our board?", a: "Yes. We frequently assist leadership teams in communicating the value and ROI of AI initiatives to boards and stakeholders." }
      ]}
      relatedServices={["Business Consulting", "Digital Transformation Consulting", "Process Automation", "AI Implementation"]}
      ctaTitle="Build a Winning AI Strategy"
      ctaDesc="Don't let technological disruption leave you behind. Partner with TOFU to develop a clear, actionable AI strategy that drives growth and operational excellence."
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">AI Readiness Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 border border-gray-100 rounded-xl">
                <h3 className="font-bold text-gray-900 mb-2">1. Data Maturity</h3>
                <p className="text-sm text-gray-600">Assessing data quality, accessibility, and storage architecture to support AI models.</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 border border-gray-100 rounded-xl">
                <h3 className="font-bold text-gray-900 mb-2">2. Operational Readiness</h3>
                <p className="text-sm text-gray-600">Evaluating existing workflows and systems for integration capabilities.</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 border border-gray-100 rounded-xl">
                <h3 className="font-bold text-gray-900 mb-2">3. Cultural Alignment</h3>
                <p className="text-sm text-gray-600">Ensuring teams are prepared to adopt and leverage new intelligent tools effectively.</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
