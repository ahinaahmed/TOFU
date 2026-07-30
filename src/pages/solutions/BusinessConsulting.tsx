import React from 'react';
import { 
  Compass, 
  TrendingUp, 
  Rocket, 
  Cpu, 
  Zap, 
  PieChart, 
  FileText, 
  Target, 
  Settings, 
  CheckSquare 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessConsulting() {
  return (
    <ServiceTemplate
      badge={"BUSINESS CONSULTING & DEVELOPMENT"}
      title={"Strategic Business Consulting to Help Your Organization Grow with Confidence"}
      description={`Every successful business starts with a clear strategy. Whether you're launching a startup, scaling an existing company, improving operations, or planning long-term growth, TOFU provides practical business consulting services that help organizations make informed decisions and achieve sustainable success.\n\nWe combine business strategy, technology, market insights, and operational expertise to help businesses overcome challenges, unlock opportunities, and build a stronger future.`}
      whyMattersTitle={"Why Business Consulting Matters"}
      whyMattersDesc={`Growing a business requires more than hard work.\n\nIt requires:\n\n* Clear business strategy\n* Smart decision-making\n* Operational efficiency\n* Market understanding\n* Sustainable growth planning\n* Digital transformation\n* Risk awareness\n* Continuous improvement\n\nProfessional consulting helps businesses make confident decisions while reducing uncertainty and supporting long-term success.`}
      challenges={["Unclear business direction", "Slow business growth", "Inefficient operations", "Poor strategic planning", "Limited market understanding", "Weak digital adoption", "Difficulty scaling", "Resource allocation challenges", "Competitive pressure", "Lack of structured business planning"]}
      solutionsTitle={"Our Business Consulting Services"}
      solutions={[
        { title: "Business Strategy Consulting", desc: "Develop practical business strategies aligned with your vision, goals, and market opportunities.", link: "/solutions/business-consulting/strategy", icon: Compass, color: "text-blue-600 bg-blue-50 border-blue-100" },
        { title: "Business Development", desc: "Identify growth opportunities, partnerships, customer acquisition strategies, and revenue expansion initiatives.", link: "/solutions/business-consulting/business-development", icon: TrendingUp, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
        { title: "Startup Consulting", desc: "Support entrepreneurs with planning, validation, business models, launch strategies, and early-stage growth.", link: "/solutions/business-consulting/startup-consulting", icon: Rocket, color: "text-purple-600 bg-purple-50 border-purple-100" },
        { title: "Digital Transformation Consulting", desc: "Help businesses modernize operations through technology, automation, and digital solutions.", link: "/solutions/business-consulting/digital-transformation", icon: Cpu, color: "text-indigo-600 bg-indigo-50 border-indigo-100" },
        { title: "Process Improvement & Optimization", desc: "Analyze workflows, eliminate inefficiencies, and improve operational performance.", link: "/solutions/business-consulting/process-improvement", icon: Zap, color: "text-amber-600 bg-amber-50 border-amber-100" },
        { title: "Market Research & Competitor Analysis", desc: "Understand your market, customer behavior, and competitive landscape to make informed decisions.", link: "/solutions/business-consulting/market-research", icon: PieChart, color: "text-pink-600 bg-pink-50 border-pink-100" },
        { title: "Business Planning", desc: "Develop comprehensive business plans, operational roadmaps, and execution strategies.", link: "/solutions/business-consulting/business-planning", icon: FileText, color: "text-cyan-600 bg-cyan-50 border-cyan-100" },
        { title: "Growth Strategy", desc: "Create scalable strategies that support expansion, customer growth, and long-term profitability.", link: "/solutions/business-consulting/growth-strategy", icon: Target, color: "text-rose-600 bg-rose-50 border-rose-100" },
        { title: "Operational Consulting", desc: "Improve organizational structure, internal processes, resource management, and business performance.", link: "/solutions/business-consulting/operational-consulting", icon: Settings, color: "text-teal-600 bg-teal-50 border-teal-100" },
        { title: "Business Performance Review", desc: "Evaluate key business areas, identify opportunities, and recommend improvements based on measurable insights.", link: "/solutions/business-consulting/performance-review", icon: CheckSquare, color: "text-sky-600 bg-sky-50 border-sky-100" }
      ]}
      benefits={["Make informed decisions", "Improve operational efficiency", "Reduce business risks", "Identify growth opportunities", "Increase productivity", "Support digital transformation", "Strengthen competitive positioning", "Build long-term business resilience"]}
      targetAudienceTitle={"Industries We Support"}
      targetAudience={["Startups", "Small & Medium Businesses", "Corporate Organizations", "Educational Institutions", "Healthcare Providers", "Restaurants", "Hotels & Hospitality", "Construction Companies", "Retail Businesses", "Professional Service Firms", "NGOs", "Government Organizations"]}
      process={[
        { title: "1. Discovery", desc: "Understand your business, goals, challenges, and opportunities." },
        { title: "2. Assessment", desc: "Analyze your current operations, market position, and business performance." },
        { title: "3. Strategy Development", desc: "Develop practical recommendations and a customized roadmap." },
        { title: "4. Implementation Support", desc: "Provide guidance as you execute key initiatives and improvements." },
        { title: "5. Continuous Growth", desc: "Monitor progress, review outcomes, and refine strategies as your business evolves." }
      ]}
      whyChooseUs={[
        { title: "Business-First Approach", desc: "We focus on solving real business challenges—not just delivering reports." },
        { title: "Strategic Thinking", desc: "Every recommendation is aligned with your business goals, resources, and long-term vision." },
        { title: "Technology + Business Expertise", desc: "We combine business consulting with technology, design, automation, and digital solutions." },
        { title: "Practical Recommendations", desc: "Our strategies are designed to be actionable, measurable, and achievable." },
        { title: "Long-Term Partnership", desc: "We work alongside your organization as a trusted business growth partner." }
      ]}
      faqs={[
        { q: "Who can benefit from business consulting?", a: "Our services are suitable for startups, growing businesses, established companies, and organizations seeking strategic guidance or operational improvements." },
        { q: "Do you provide one-time consultations?", a: "Yes. We offer both one-time consulting sessions and long-term advisory engagements based on your needs." },
        { q: "Can TOFU help implement the recommendations?", a: "Yes. Depending on the project, we can support implementation through our website development, branding, automation, digital marketing, and operational services." },
        { q: "Do you work with international clients?", a: "Yes. We collaborate with businesses across different industries and regions through remote consulting and digital communication." },
        { q: "How do you customize your consulting approach?", a: "Every engagement begins with understanding your business, objectives, challenges, and opportunities. We then develop recommendations tailored to your specific goals." }
      ]}
      relatedServices={["Website Design", "Website Development", "Branding & Creative Solutions", "Google Business Solutions", "AI & Automation Solutions", "Project Management Solutions"]}
      ctaTitle={"Turn Challenges into Opportunities with Strategic Business Consulting"}
      ctaDesc={"Business growth doesn't happen by chance—it happens through informed decisions, clear strategies, and consistent execution. Partner with TOFU to gain practical guidance, uncover new opportunities, and build a stronger, more resilient business."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Business Growth Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Discover</h3>
                <p className="text-sm text-gray-600">Business Assessment<br/>Goal Identification<br/>Stakeholder Discussions</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Analyze</h3>
                <p className="text-sm text-gray-600">SWOT Analysis<br/>Market Research<br/>Process Evaluation<br/>Performance Review</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Strategize</h3>
                <p className="text-sm text-gray-600">Business Strategy<br/>Growth Roadmap<br/>Digital Transformation Plan</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
                <p className="text-sm text-gray-600">Implementation Support<br/>Technology Integration<br/>Branding & Marketing<br/>Process Improvement</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
                <p className="text-sm text-gray-600">KPI Tracking<br/>Continuous Improvement<br/>Performance Reviews<br/>Long-Term Advisory</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
