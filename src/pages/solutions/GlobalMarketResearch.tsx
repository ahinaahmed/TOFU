import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function GlobalMarketResearch() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU Global Market Intelligence Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Market Intelligence Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Discover</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Target Markets<br/>
                Customer Needs<br/>
                Industry Trends<br/>
                Competitive Landscape
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Research</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Market Data Sourcing<br/>
                Consumer Insights<br/>
                Pricing Metrics<br/>
                Country Intelligence
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Analyze</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Sizing Opportunities<br/>
                Operational Risks<br/>
                Competitive Positions<br/>
                Growth Potentials
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Recommend</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Market Entry Strategy<br/>
                Investment Priorities<br/>
                Expansion Roadmaps<br/>
                Strategic Actions
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Expand</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Confident Decisions<br/>
                Sustainable Sourcing<br/>
                Global Competitiveness<br/>
                Long-Term Success
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your International Expansion Backed by Market Intelligence?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Entering a new market without research often leads to costly delays, missed opportunities, and poor strategic decisions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Expansion decisions rely on assumptions rather than data",
            "Customer needs in target markets are unclear",
            "Competitor strategies are poorly understood",
            "Pricing decisions lack market validation",
            "Leadership lacks reliable international market insights",
            "Multiple countries are being considered without structured comparison",
            "Market risks are difficult to evaluate",
            "Business opportunities are identified too late"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these challenges, it's time for a Global Market Intelligence Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a Global Market Intelligence Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="GLOBAL MARKET RESEARCH"
      title="Understand Global Markets Before You Expand"
      description="Entering a new international market without reliable research can lead to costly mistakes. Understanding customer behavior, market demand, competitors, industry trends, pricing, and regulatory environments is essential for successful expansion."
      whyMattersTitle="Why Global Market Research Matters"
      whyMattersDesc="Better market intelligence leads to better international decisions. Professional Global Market Research helps organizations identify new market opportunities, understand consumer choices, and evaluate competitors reliably."
      challenges={[
        "Entering markets without reliable data",
        "Limited understanding of local customers",
        "Unknown competitive landscapes",
        "Difficulty identifying market opportunities",
        "Pricing uncertainty",
        "Regulatory complexity",
        "Weak expansion planning",
        "Poor investment decisions",
        "Inaccurate demand forecasting",
        "Information scattered across multiple sources"
      ]}
      solutions={[
        {
          title: "Market Entry Research",
          desc: "Evaluate the feasibility of entering new countries by analyzing demand, competition, customer expectations, and business opportunities."
        },
        {
          title: "Industry Analysis",
          desc: "Research industry size, growth trends, innovation, regulatory developments, market maturity, and future outlook."
        },
        {
          title: "Competitor Intelligence",
          desc: "Analyze competitor products, pricing, positioning, marketing strategies, strengths, weaknesses, and market share."
        },
        {
          title: "Consumer Behavior Research",
          desc: "Study customer preferences, buying behavior, decision-making factors, demographics, and purchasing trends."
        },
        {
          title: "Pricing & Positioning Research",
          desc: "Evaluate pricing strategies, customer expectations, value propositions, and competitive positioning within target markets."
        },
        {
          title: "Country & Regional Analysis",
          desc: "Assess economic conditions, political environment, infrastructure, digital maturity, workforce availability, and business climate."
        },
        {
          title: "Opportunity Assessment",
          desc: "Identify emerging trends, underserved markets, partnership opportunities, and long-term business potential."
        },
        {
          title: "Regulatory & Business Environment Research",
          desc: "Provide high-level research on the business environment, industry regulations, licensing considerations, and operational factors. (Note: We provide strategic research only, not regulatory or legal representation.)"
        }
      ]}
      whatsIncluded={[
        "Research Scope Definition",
        "Market Opportunity Analysis",
        "Competitor Benchmarking",
        "Consumer Insights",
        "Country Risk Overview",
        "Pricing Analysis",
        "Strategic Recommendations",
        "Executive Summary",
        "Business Intelligence Dashboard",
        "Presentation-Ready Report"
      ]}
      benefits={[
        "Smarter expansion decisions",
        "Reduced business risks",
        "Better competitive positioning",
        "Stronger investment confidence",
        "Deeper customer understanding",
        "More effective market entry strategies",
        "Reliable business intelligence",
        "Sustainable international growth"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Startups",
        "SMEs",
        "Enterprise Organizations",
        "Export & Import Businesses",
        "SaaS Companies",
        "Manufacturers",
        "Investors",
        "E-commerce Brands",
        "Consulting Firms",
        "Government & NGOs"
      ]}
      process={[
        { title: "1. Research Planning", desc: "Define target markets, business objectives, research questions, and key performance indicators." },
        { title: "2. Data Collection", desc: "Gather information from reliable industry sources, market databases, public reports, and business intelligence resources." },
        { title: "3. Analysis & Validation", desc: "Analyze trends, benchmark competitors, evaluate opportunities, and validate findings for accuracy and relevance." },
        { title: "4. Strategic Reporting", desc: "Present research findings through executive summaries, visual reports, actionable insights, and strategic recommendations." },
        { title: "5. Decision Support", desc: "Support leadership teams with ongoing market intelligence, updated research, and strategic guidance as markets evolve." }
      ]}
      whyChooseUs={[
        { title: "Strategic Intelligence", desc: "We focus on delivering actionable business intelligence—not just collecting information." },
        { title: "Global Perspective", desc: "Our research considers economic, cultural, competitive, and operational factors across international markets." },
        { title: "Executive-Level Reporting", desc: "Research is presented in clear, decision-ready formats that support leadership discussions and strategic planning." },
        { title: "Reliable Research Methodology", desc: "We use structured research frameworks to ensure consistency, credibility, and business relevance." },
        { title: "Long-Term Market Intelligence Partner", desc: "We continue monitoring markets and trends as your international business grows." }
      ]}
      faqs={[
        { q: "Which countries can TOFU research?", a: "We provide research for markets across Asia, Europe, North America, South America, Africa, the Middle East, and Oceania." },
        { q: "Can you compare multiple countries?", a: "Yes. We can compare markets based on demand, competition, pricing, regulations, business environment, and growth opportunities." },
        { q: "Do you conduct competitor research?", a: "Absolutely. We analyze competitors' products, pricing, positioning, marketing, and strategic activities." },
        { q: "Can you help determine the best market for expansion?", a: "Yes. Our research helps identify the most suitable markets based on your business goals and expansion strategy." },
        { q: "Will we receive strategic recommendations?", a: "Yes. Every report includes practical recommendations and executive insights—not just raw data." }
      ]}
      relatedServices={[
        "International Business Consulting",
        "Cross-Border Business Support",
        "Translation & Localization Services",
        "International Documentation Support",
        "Business Consulting & Development"
      ]}
      ctaTitle="Expand with Confidence Through Market Intelligence"
      ctaDesc="Global opportunities belong to businesses that make informed decisions. Partner with TOFU to gain the research, insights, and strategic intelligence needed to expand successfully into international markets."
      customSection={customSection}
    />
  );
}
