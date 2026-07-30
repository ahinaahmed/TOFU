import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function PerformanceReview() {
  return (
    <ServiceTemplate
      badge={"BUSINESS PERFORMANCE REVIEW"}
      title={"Measure Performance. Identify Opportunities. Drive Continuous Business Improvement."}
      description={`Business success isn't measured by assumptions—it's measured by performance. Regular business performance reviews help organizations understand what's working, identify improvement opportunities, and make informed decisions that support long-term growth.\n\nAt TOFU, we evaluate your business performance across strategy, operations, marketing, technology, customer experience, and financial indicators to provide practical recommendations that strengthen your organization.`}
      whyMattersTitle={"Why Business Performance Reviews Matter"}
      whyMattersDesc={`Businesses that regularly measure performance make better decisions.\n\nPerformance reviews help organizations:\n\n* Measure business health\n* Identify strengths and weaknesses\n* Improve operational efficiency\n* Monitor strategic progress\n* Increase profitability\n* Improve customer satisfaction\n* Support continuous improvement\n* Prepare for future growth\n\nYou can't improve what you don't measure.`}
      challenges={["Limited visibility into business performance", "No clear KPIs", "Slow decision-making", "Inefficient reporting", "Operational blind spots", "Poor performance tracking", "Difficulty identifying improvement areas", "Lack of strategic reviews"]}
      solutionsTitle={"Our Business Performance Review Services"}
      solutions={[
        { title: "Business Health Assessment", desc: "Evaluate the overall performance of your organization across key business functions." },
        { title: "KPI Review & Analysis", desc: "Assess existing Key Performance Indicators (KPIs) and recommend meaningful performance metrics." },
        { title: "Operational Performance Review", desc: "Analyze workflow efficiency, productivity, and operational effectiveness." },
        { title: "Financial Performance Review", desc: "Review financial trends, budgeting practices, and revenue performance from a strategic perspective." },
        { title: "Customer Experience Evaluation", desc: "Assess customer satisfaction, service quality, and engagement opportunities." },
        { title: "Digital Performance Assessment", desc: "Review your website, digital presence, marketing effectiveness, and online business performance." },
        { title: "Strategic Progress Review", desc: "Measure progress against business objectives and long-term strategic goals." },
        { title: "Improvement Recommendations", desc: "Deliver prioritized recommendations with practical actions that support measurable business improvement." }
      ]}
      benefits={["Gain objective business insights", "Improve decision-making", "Identify operational improvements", "Increase productivity", "Strengthen business strategy", "Improve customer experience", "Support continuous growth", "Build a high-performing organization"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Startups", "Small & Medium Businesses", "Growing Companies", "Corporate Organizations", "Educational Institutions", "Healthcare Providers", "Retail Businesses", "Manufacturing Companies", "NGOs", "Government Organizations", "Professional Service Firms"]}
      process={[
        { title: "1. Discovery", desc: "Understand your business objectives, challenges, and performance expectations." },
        { title: "2. Business Evaluation", desc: "Assess your strategy, operations, technology, customer experience, and organizational performance." },
        { title: "3. Performance Analysis", desc: "Identify strengths, weaknesses, opportunities, risks, and improvement priorities." },
        { title: "4. Executive Report", desc: "Deliver a comprehensive report with findings, recommendations, and measurable action items." },
        { title: "5. Continuous Improvement", desc: "Support ongoing reviews, KPI tracking, and performance optimization to ensure long-term success." }
      ]}
      whyChooseUs={[
        { title: "Holistic Business Reviews", desc: "We evaluate your business from multiple perspectives—not just one department or process." },
        { title: "Data-Informed Insights", desc: "Our recommendations are based on measurable performance indicators and practical business analysis." },
        { title: "Action-Oriented Approach", desc: "We don't just identify problems—we provide clear recommendations to solve them." },
        { title: "Business + Technology Expertise", desc: "Our reviews combine strategy, operations, digital transformation, branding, automation, and technology." },
        { title: "Long-Term Growth Partner", desc: "We help businesses build a culture of continuous improvement and sustainable growth." }
      ]}
      faqs={[
        { q: "How often should a business performance review be conducted?", a: "Most businesses benefit from quarterly or annual performance reviews, although the ideal frequency depends on your goals, industry, and stage of growth." },
        { q: "Do I need established KPIs?", a: "No. If you don't already have performance metrics, TOFU can help define meaningful KPIs aligned with your business objectives." },
        { q: "Will I receive a written report?", a: "Yes. Every engagement includes a structured report with findings, performance insights, and prioritized recommendations." },
        { q: "Can TOFU help implement the recommendations?", a: "Absolutely. We can support implementation through consulting, digital transformation, branding, website development, automation, and project management." },
        { q: "Is this suitable for small businesses?", a: "Yes. Organizations of all sizes benefit from regularly evaluating performance and identifying opportunities for improvement." }
      ]}
      relatedServices={["Business Strategy Consulting", "Operational Consulting", "Growth Strategy", "Process Improvement & Optimization", "Digital Transformation Consulting"]}
      ctaTitle={"Great Businesses Never Stop Improving"}
      ctaDesc={"Continuous improvement is the foundation of long-term success. Partner with TOFU to evaluate your performance, uncover new opportunities, and build a stronger, smarter, and more resilient organization."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Continuous Business Improvement Cycle</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Measure</h3>
                <p className="text-sm text-gray-600">Business KPIs<br/>Financial Performance<br/>Customer Satisfaction<br/>Operational Metrics</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Analyze</h3>
                <p className="text-sm text-gray-600">Performance Trends<br/>Operational Bottlenecks<br/>Market Changes<br/>Growth Opportunities</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Improve</h3>
                <p className="text-sm text-gray-600">Strategy Refinement<br/>Process Optimization<br/>Technology Enhancements<br/>Team Development</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Implement</h3>
                <p className="text-sm text-gray-600">Action Plans<br/>Operational Changes<br/>Performance Tracking<br/>Executive Reporting</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Grow</h3>
                <p className="text-sm text-gray-600">Sustainable Growth<br/>Business Resilience<br/>Competitive Advantage<br/>Continuous Innovation</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
