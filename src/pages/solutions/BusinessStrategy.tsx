import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessStrategy() {
  return (
    <ServiceTemplate
      badge={"BUSINESS STRATEGY CONSULTING"}
      title={"Build a Clear Strategy That Drives Sustainable Business Growth"}
      description={`Every successful business is built on a strong strategy. Without clear direction, even great products and talented teams can struggle to achieve consistent growth.\n\nAt TOFU, we help businesses develop practical, data-informed strategies that align with their vision, strengthen decision-making, and create a roadmap for long-term success. Whether you're launching a new venture, entering a new market, or preparing for expansion, our strategic consulting helps you move forward with confidence.`}
      whyMattersTitle={"Why Business Strategy Matters"}
      whyMattersDesc={`A business strategy provides clarity, focus, and direction.\n\nIt helps organizations:\n\n* Make better decisions\n* Prioritize investments\n* Improve operational efficiency\n* Identify growth opportunities\n* Manage risks effectively\n* Align teams around shared goals\n* Build competitive advantages\n* Achieve sustainable growth\n\nWithout a clear strategy, businesses often react to challenges instead of planning for success.`}
      challenges={["Unclear business direction", "Slow or inconsistent growth", "Weak market positioning", "Poor strategic planning", "Resource allocation challenges", "Difficulty scaling operations", "Competitive pressure", "Lack of measurable business goals"]}
      solutionsTitle={"Our Business Strategy Consulting Services"}
      solutions={[
        { title: "Business Assessment", desc: "Understand your current business model, strengths, weaknesses, opportunities, and operational challenges." },
        { title: "Strategic Planning", desc: "Develop a customized business strategy aligned with your mission, vision, and long-term objectives." },
        { title: "Market Positioning", desc: "Define how your business should be positioned to stand out in a competitive marketplace." },
        { title: "Competitive Analysis", desc: "Evaluate competitors, identify market opportunities, and uncover strategic advantages." },
        { title: "Growth Roadmap", desc: "Create a structured plan with clear milestones, priorities, and measurable objectives." },
        { title: "Business Model Review", desc: "Assess your business model and recommend improvements for scalability, profitability, and sustainability." },
        { title: "Risk Assessment", desc: "Identify potential business risks and develop strategies to reduce uncertainty and improve resilience." },
        { title: "Executive Advisory", desc: "Provide ongoing strategic guidance to support leadership and informed decision-making." }
      ]}
      benefits={["Gain a clear business direction", "Improve strategic decision-making", "Increase operational focus", "Identify new revenue opportunities", "Strengthen competitive positioning", "Reduce business risks", "Support long-term scalability", "Build a resilient organization"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Startups", "Small & Medium Businesses", "Growing Companies", "Family-Owned Businesses", "Corporate Organizations", "Non-Profit Organizations", "Educational Institutions", "Healthcare Providers", "Technology Companies", "Professional Service Firms"]}
      process={[
        { title: "1. Discovery Session", desc: "Understand your business, objectives, challenges, and aspirations." },
        { title: "2. Business Analysis", desc: "Review your operations, market position, competition, and current performance." },
        { title: "3. Strategy Development", desc: "Develop a practical strategy with prioritized initiatives and measurable goals." },
        { title: "4. Executive Presentation", desc: "Present recommendations, explain key findings, and align on the implementation roadmap." },
        { title: "5. Ongoing Advisory", desc: "Provide continuous support as your business implements and refines its strategic initiatives." }
      ]}
      whyChooseUs={[
        { title: "Business-First Thinking", desc: "Every recommendation is designed to create measurable business value—not just theoretical advice." },
        { title: "Data-Informed Strategies", desc: "We combine market research, business analysis, and industry insights to support confident decision-making." },
        { title: "Practical Recommendations", desc: "Our strategies are actionable, realistic, and tailored to your organization's capabilities and objectives." },
        { title: "Technology-Enabled Growth", desc: "We integrate strategy with digital transformation, automation, branding, and technology solutions to accelerate business performance." },
        { title: "Long-Term Partnership", desc: "We believe strategic consulting is an ongoing relationship that evolves as your business grows." }
      ]}
      faqs={[
        { q: "Who needs Business Strategy Consulting?", a: "Any organization looking to improve decision-making, strengthen market positioning, plan for growth, or overcome business challenges can benefit from strategic consulting." },
        { q: "Is this only for large companies?", a: "No. Our consulting services are designed for startups, small businesses, growing companies, and established enterprises." },
        { q: "Will you help implement the strategy?", a: "Yes. In addition to strategic planning, TOFU can support implementation through technology, branding, websites, automation, and operational consulting services." },
        { q: "How long does a strategy project take?", a: "The timeline depends on the complexity of your business, objectives, and the scope of the engagement." },
        { q: "How is TOFU different from traditional consulting firms?", a: "We combine business strategy with practical execution capabilities, allowing clients not only to plan their future but also to build and implement the solutions needed to achieve it." }
      ]}
      relatedServices={["Business Development", "Growth Strategy", "Market Research & Competitor Analysis", "Operational Consulting", "Digital Transformation Consulting"]}
      ctaTitle={"Build a Stronger Business with a Clear Strategic Direction"}
      ctaDesc={"Every successful business starts with a clear plan. Let TOFU help you define your vision, make smarter decisions, and create a practical strategy that drives sustainable growth and long-term success."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Strategic Planning Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Discover</h3>
                <p className="text-sm text-gray-600">Business Goals<br/>Vision & Mission<br/>Current Challenges</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Analyze</h3>
                <p className="text-sm text-gray-600">SWOT Analysis<br/>Market Research<br/>Competitor Analysis<br/>Financial & Operational Review</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Strategize</h3>
                <p className="text-sm text-gray-600">Business Objectives<br/>Growth Priorities<br/>Strategic Initiatives<br/>KPI Definition</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
                <p className="text-sm text-gray-600">Action Roadmap<br/>Resource Planning<br/>Technology Integration<br/>Team Alignment</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
                <p className="text-sm text-gray-600">Performance Monitoring<br/>KPI Reviews<br/>Continuous Improvement<br/>Strategic Advisory</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
