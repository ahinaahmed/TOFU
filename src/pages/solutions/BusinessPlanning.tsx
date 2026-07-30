import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessPlanning() {
  return (
    <ServiceTemplate
      badge={"BUSINESS PLANNING"}
      title={"Build a Clear Roadmap for Sustainable Business Success"}
      description={`A successful business doesn't grow by chance—it grows with a clear plan. Whether you're launching a startup, expanding into new markets, seeking investment, or improving internal operations, a well-structured business plan provides the direction needed to achieve your goals.\n\nAt TOFU, we create practical, customized business plans that align with your vision, support strategic decision-making, and prepare your organization for sustainable growth.`}
      whyMattersTitle={"Why Business Planning Matters"}
      whyMattersDesc={`A business plan is more than a document.\n\nIt provides:\n\n* Strategic direction\n* Clear business objectives\n* Financial planning\n* Market understanding\n* Operational structure\n* Growth roadmap\n* Risk awareness\n* Performance measurement\n\nStrong planning helps businesses reduce uncertainty and make better long-term decisions.`}
      challenges={["No clear roadmap", "Unclear business goals", "Weak financial planning", "Lack of market validation", "Poor operational planning", "Difficulty attracting investors", "Limited growth strategy", "Unstructured execution plans"]}
      solutionsTitle={"Our Business Planning Services"}
      solutions={[
        { title: "Business Plan Development", desc: "Create comprehensive business plans tailored to your organization's goals and industry." },
        { title: "Startup Business Plans", desc: "Develop investor-ready plans for new businesses and early-stage startups." },
        { title: "Strategic Business Roadmaps", desc: "Design phased growth plans with measurable milestones and priorities." },
        { title: "Financial Planning Support", desc: "Outline financial assumptions, budgeting considerations, and revenue planning strategies." },
        { title: "Market & Competitor Analysis", desc: "Include research-backed insights that strengthen your business plan and market positioning." },
        { title: "Operational Planning", desc: "Define organizational structure, business processes, and operational priorities." },
        { title: "Growth Planning", desc: "Prepare long-term expansion strategies that support sustainable business growth." },
        { title: "Executive Summary Development", desc: "Create clear, professional summaries that communicate your business vision and objectives effectively." }
      ]}
      benefits={["Gain a clear business direction", "Improve strategic decision-making", "Reduce business risks", "Prepare for investment opportunities", "Align teams around shared objectives", "Support sustainable growth", "Improve operational planning", "Build long-term business confidence"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Startup Founders", "Small & Medium Businesses", "Growing Companies", "Family Businesses", "Corporate Organizations", "NGOs", "Educational Institutions", "Healthcare Providers", "Professional Service Firms", "Entrepreneurs"]}
      process={[
        { title: "1. Discovery Session", desc: "Understand your business vision, objectives, and current challenges." },
        { title: "2. Business Analysis", desc: "Review your market, competitors, operations, and growth opportunities." },
        { title: "3. Plan Development", desc: "Develop a structured business plan with strategic recommendations and implementation priorities." },
        { title: "4. Review & Refinement", desc: "Collaborate with your team to refine the plan and ensure alignment with your goals." },
        { title: "5. Final Delivery", desc: "Deliver a professional business plan ready to guide decision-making, growth initiatives, or investment discussions." }
      ]}
      whyChooseUs={[
        { title: "Customized Planning", desc: "Every business plan is developed specifically for your organization, industry, and objectives." },
        { title: "Business-First Perspective", desc: "Our plans focus on practical execution, measurable outcomes, and sustainable growth." },
        { title: "Strategy + Technology", desc: "We integrate business strategy with digital transformation, branding, automation, and operational planning." },
        { title: "Practical Roadmaps", desc: "We create actionable plans—not theoretical documents that sit on a shelf." },
        { title: "Long-Term Partnership", desc: "As your business evolves, we continue supporting your planning and growth journey." }
      ]}
      faqs={[
        { q: "Do you write business plans for startups?", a: "Yes. We help entrepreneurs create structured business plans for launching and growing their businesses." },
        { q: "Can you prepare plans for investors?", a: "Yes. We develop professional business plans suitable for investment discussions, funding opportunities, and stakeholder presentations." },
        { q: "Do you include financial projections?", a: "We provide a financial planning framework and assumptions. Detailed financial modeling can also be included based on project scope." },
        { q: "Can you update an existing business plan?", a: "Absolutely. We can review, improve, and modernize existing business plans to reflect your current goals and market conditions." },
        { q: "Is every business plan customized?", a: "Yes. Every engagement is tailored to your business model, industry, objectives, and growth strategy." }
      ]}
      relatedServices={["Business Strategy Consulting", "Startup Consulting", "Growth Strategy", "Market Research & Competitor Analysis", "Operational Consulting"]}
      ctaTitle={"Plan Today. Grow Tomorrow."}
      ctaDesc={"A clear business plan creates clarity, confidence, and direction. Partner with TOFU to develop a strategic roadmap that supports smarter decisions, sustainable growth, and long-term business success."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Business Planning Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Vision</h3>
                <p className="text-sm text-gray-600">Business Goals<br/>Mission<br/>Long-Term Direction</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Research</h3>
                <p className="text-sm text-gray-600">Market Analysis<br/>Competitor Analysis<br/>Customer Insights</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Plan</h3>
                <p className="text-sm text-gray-600">Business Model<br/>Operations<br/>Marketing Strategy<br/>Financial Framework</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
                <p className="text-sm text-gray-600">Action Plan<br/>Timeline<br/>Resource Allocation<br/>KPI Definition</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Grow</h3>
                <p className="text-sm text-gray-600">Performance Reviews<br/>Continuous Improvement<br/>Strategic Adjustments<br/>Sustainable Expansion</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
