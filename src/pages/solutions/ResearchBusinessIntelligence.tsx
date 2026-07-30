import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Search, FileText, TrendingUp } from 'lucide-react';

export default function ResearchBusinessIntelligence() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      phase: "Brief",
      title: "Scope Definition",
      desc: "Collaborating with your leadership to map key research questions, target competitor lists, data parameters, and timeline deliverables.",
      items: ["Research goal briefs", "Target competitor logs", "Data points templates"]
    },
    {
      phase: "Gather",
      title: "Data Crawling & Scraping",
      desc: "Sourcing details from public registers, SaaS pricing cards, competitor websites, financial logs, and directory databases.",
      items: ["Competitor card crawls", "Directory scraping logs", "Price tracking grids"]
    },
    {
      phase: "Analyze",
      title: "Insight Structuring",
      desc: "Synthesizing raw data collections into structured comparisons, SWOT grids, feature matrix maps, and competitive trend indexes.",
      items: ["SWOT grid compilation", "Feature comparison charts", "Pricing model indexes"]
    },
    {
      phase: "Deliver",
      title: "Executive Summaries",
      desc: "Packaging raw datasets and analysis into highly polished executive presentation slides, PDF summaries, and Google sheets.",
      items: ["Executive summary slides", "Slick presentation briefs", "Structured master sheets"]
    }
  ];

  const customResearch = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Search className="w-4 h-4 text-blue-600" />
            Market Insights
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Research Delivery Model
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Make strategic decisions backed by real, structured market intelligence. Eliminate guesswork."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {stages.map((stage, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStage(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStage === idx 
                  ? 'bg-white shadow-xl border-blue-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStage === idx ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{stage.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{stage.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2 block">
                RESEARCH COMPONENT
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {stages[activeStage].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {stages[activeStage].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {stages[activeStage].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-blue-50/50 p-3 rounded-xl border border-blue-100/40">
                  <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Strategic Value
                </h4>
              </div>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed">
                We crawl complex databases and market indicators, structuring insights that allow executives to identify risks and close market gaps.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Detailed competitive pricing models mapped</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Slick presentation briefs ready for stakeholders</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="RESEARCH & BUSINESS INTELLIGENCE"
      title="Unlock Competitive Advantages with Thorough Market Intelligence"
      description="Guessing hurts business margins. Our Research & Business Intelligence services crawl competitors, benchmark pricing models, audit features, and analyze target segments, providing highly polished executive reports to back your strategies."
      whyMattersTitle="Information Rules the Market"
      whyMattersDesc="Analyzing pricing changes, product releases, competitor strategies, and target audience feedback manually wastes valuable execution time. Sourcing structured intelligence ensures your leadership proceeds with high confidence and minimal risks."
      challenges={[
        "Blind product releases with zero competitor checks",
        "Inefficient pricing models causing margin leaks",
        "Wasting hours of leadership time searching web folders",
        "Struggling to locate trustworthy supplier/vendor costs",
        "Lack of structured market size data to show board members"
      ]}
      solutions={[
        {
          title: "Competitor Analysis & Teardowns",
          desc: "Mapping rival features, customer offerings, positioning, and marketing campaigns."
        },
        {
          title: "Pricing & SaaS Cost Benchmarking",
          desc: "Crawling competitive price grids, packages, and tier models to optimize your margins."
        },
        {
          title: "Vendor & Supplier Audits",
          desc: "Investigating SaaS applications, platforms, or service vendors to provide clear cost-benefit summaries."
        },
        {
          title: "Target Market Profile Mapping",
          desc: "Gathering prospect demographics, common complaints, and needs on reviews/social boards."
        },
        {
          title: "Executive Summaries & Decks",
          desc: "Packaging raw datasets into beautifully designed presentation slides, charts, and Google Sheets."
        }
      ]}
      whatsIncluded={[
        "Scope Definition Briefs",
        "Competitor Matrix Files",
        "SaaS Price Comparison Tables",
        "SWOT Strategy Boards",
        "Executive Review Slides",
        "Structured Datasets"
      ]}
      benefits={[
        "Confidence in pricing and expansion choices",
        "Immediate identification of competitor weak points",
        "Pristine, board-ready executive summaries",
        "Dramatically reduced research overhead for founders"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Strategic Product Managers",
        "Startup Founders pitching VC boards",
        "Corporate Expansion Directors",
        "Marketing Strategy Coordinators",
        "Business Consultants auditing sectors"
      ]}
      process={[
        {
          title: "1. Scope Alignment",
          desc: "Define critical research questions, list target competitors, and clarify metric outputs."
        },
        {
          title: "2. Deep-Dive Sourcing",
          desc: "Our research analysts crawl public registers, pricing pages, social boards, and press releases."
        },
        {
          title: "3. Synthesis & Analysis",
          desc: "Clean datasets, structure comparisons, build SWOT diagrams, and identify market opportunities."
        },
        {
          title: "4. Executive Briefing",
          desc: "Package insights into polished, readable slide decks, sheets, and text summaries."
        }
      ]}
      whyChooseUs={[
        {
          title: "Rigorous Sourcing Methods",
          desc: "We verify datasets across multiple reputable sources, ensuring highly-reliable corporate analysis."
        },
        {
          title: "Stunning Display Formats",
          desc: "We don't just dump raw text—we deliver highly structured slides, tables, and comparative charts."
        }
      ]}
      faqs={[
        {
          q: "What types of research do you exclude?",
          a: "We focus on open-source intelligence, competitive reviews, and market audits. We do not run specialized academic or clinical laboratory research."
        },
        {
          q: "Can you help evaluate internal corporate software?",
          a: "Yes. We conduct vendor audits, comparing pricing, reviews, and features of target SaaS tools (e.g., Salesforce vs HubSpot)."
        }
      ]}
      relatedServices={[
        "Business Consulting & Growth",
        "CRM Management",
        "Back Office Operations"
      ]}
      ctaTitle="Lead Your Industry with Data-Backed Decisions"
      ctaDesc="Stop guessing and start outperforming. Partner with TOFU to secure premium competitive market intelligence reports."
      customSection={customResearch}
    />
  );
}
