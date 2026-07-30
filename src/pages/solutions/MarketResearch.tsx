import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function MarketResearch() {
  return (
    <ServiceTemplate
      badge={"MARKET RESEARCH & COMPETITOR ANALYSIS"}
      title={"Make Smarter Business Decisions with Market Insights and Competitive Intelligence"}
      description={`Every successful business decision begins with understanding the market. Whether you're launching a new product, entering a new industry, or expanding your business, accurate market research and competitor analysis provide the insights needed to reduce uncertainty and identify new opportunities.\n\nAt TOFU, we help businesses understand their customers, evaluate competitors, identify market trends, and develop strategies backed by reliable data and practical business intelligence.`}
      whyMattersTitle={"Why Market Research Matters"}
      whyMattersDesc={`Successful businesses rely on information—not assumptions.\n\nMarket research helps organizations:\n\n* Understand customer needs\n* Identify market opportunities\n* Analyze competitors\n* Reduce business risks\n* Validate business ideas\n* Improve strategic planning\n* Discover industry trends\n* Support confident decision-making\n\nKnowledge creates competitive advantage.`}
      challenges={["Limited market knowledge", "Unclear customer needs", "Strong competition", "Poor market positioning", "Entering new markets", "Pricing uncertainty", "Weak product validation", "Lack of reliable business insights"]}
      solutionsTitle={"Our Market Research & Competitor Analysis Services"}
      solutions={[
        { title: "Market Opportunity Analysis", desc: "Identify growth opportunities, emerging trends, and market demand within your industry." },
        { title: "Customer Research", desc: "Understand your target audience, customer behavior, preferences, buying patterns, and expectations." },
        { title: "Competitor Analysis", desc: "Evaluate your competitors' strengths, weaknesses, positioning, services, pricing strategies, and digital presence." },
        { title: "Industry Trend Analysis", desc: "Monitor industry developments, technology trends, customer expectations, and market changes that may impact your business." },
        { title: "Market Positioning Review", desc: "Assess how your business is positioned within the market and identify opportunities to strengthen your competitive advantage." },
        { title: "Pricing Strategy Insights", desc: "Analyze market pricing trends and competitor positioning to support informed pricing decisions." },
        { title: "SWOT Analysis", desc: "Evaluate your organization's Strengths, Weaknesses, Opportunities, and Threats to support strategic planning." },
        { title: "Strategic Business Insights", desc: "Transform research findings into practical recommendations that guide business growth and decision-making." }
      ]}
      benefits={["Make informed decisions", "Reduce business risks", "Understand customer expectations", "Identify new market opportunities", "Improve competitive positioning", "Support product and service development", "Strengthen strategic planning", "Increase confidence in business decisions"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Startups", "Growing Businesses", "Corporate Organizations", "Product Launches", "Market Expansion Projects", "Educational Institutions", "Healthcare Providers", "Retail Businesses", "Manufacturing Companies", "Technology Companies", "Professional Service Firms"]}
      process={[
        { title: "1. Discovery", desc: "Understand your business objectives, research goals, and decision-making needs." },
        { title: "2. Research & Data Collection", desc: "Collect relevant market information, customer insights, competitor intelligence, and industry data from appropriate sources." },
        { title: "3. Analysis", desc: "Interpret the findings, identify patterns, opportunities, risks, and competitive advantages." },
        { title: "4. Strategic Recommendations", desc: "Develop practical recommendations that support your business objectives and growth plans." },
        { title: "5. Executive Presentation", desc: "Present the findings, explain key insights, and provide a roadmap for informed decision-making." }
      ]}
      whyChooseUs={[
        { title: "Business-Focused Research", desc: "We conduct research with a clear purpose—to support better business decisions." },
        { title: "Actionable Insights", desc: "Our reports don't just present data; they translate findings into practical recommendations you can implement." },
        { title: "Strategic Perspective", desc: "We combine market intelligence with business consulting to help you understand not only what's happening—but what to do next." },
        { title: "Customized Research", desc: "Every business is different. Our research is tailored to your industry, objectives, and target audience." },
        { title: "Long-Term Business Partnership", desc: "As markets evolve, we continue supporting your organization with updated insights and strategic guidance." }
      ]}
      faqs={[
        { q: "Why is market research important?", a: "Market research helps businesses understand customers, competitors, and industry trends, reducing uncertainty and improving decision-making." },
        { q: "Can you research a specific industry or country?", a: "Yes. We customize research based on your target industry, geographic market, and business objectives." },
        { q: "Do you provide competitor analysis?", a: "Yes. We evaluate competitors' positioning, offerings, strengths, weaknesses, and market presence to help identify opportunities for differentiation." },
        { q: "Will I receive a report?", a: "Yes. Every engagement includes a structured report with findings, insights, and practical recommendations." },
        { q: "Can this help before launching a new business or product?", a: "Absolutely. Market research is one of the most valuable steps before entering a new market or introducing a new product or service." }
      ]}
      relatedServices={["Business Strategy Consulting", "Business Development", "Startup Consulting", "Growth Strategy", "Business Planning"]}
      ctaTitle={"Turn Market Insights into Business Success"}
      ctaDesc={"The best decisions are built on reliable information. Partner with TOFU to understand your market, outperform competitors, and develop strategies backed by research—not assumptions."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Business Intelligence Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Research</h3>
                <p className="text-sm text-gray-600">Market Trends<br/>Customer Behavior<br/>Industry Analysis</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Benchmark</h3>
                <p className="text-sm text-gray-600">Competitor Comparison<br/>Pricing Analysis<br/>Market Position</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Analyze</h3>
                <p className="text-sm text-gray-600">SWOT Analysis<br/>Opportunity Assessment<br/>Risk Evaluation</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Strategize</h3>
                <p className="text-sm text-gray-600">Growth Recommendations<br/>Market Entry Strategy<br/>Competitive Positioning</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
                <p className="text-sm text-gray-600">Business Planning<br/>Performance Monitoring<br/>Continuous Market Review</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
