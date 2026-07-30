import { useState } from 'react';
import { ArrowRight, Brain, Zap, ShieldCheck, Cpu, Code, ClipboardList, CheckCircle, HelpCircle, ChevronRight, Activity, Award, BarChart3, Star, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CaseStudies() {
  const [selectedIndustry, setSelectedIndustry] = useState('All');

  const industries = [
    "All", "Technology", "Retail", "Healthcare", "Manufacturing", "Education", "Professional Services", "Logistics", "Real Estate", "Hospitality", "Non-Profit Organizations"
  ];

  const caseStudiesList = [
    {
      title: "Enterprise Digital Transformation Solutions",
      industry: "Manufacturing",
      challenge: "A growing company relied on disconnected systems, manual processes, and outdated reporting.",
      solution: "Implemented an integrated digital ecosystem with automation, cloud solutions, and executive dashboards.",
      results: [
        "Faster operations",
        "Improved collaboration",
        "Better business visibility",
        "Reduced manual work"
      ],
      tag: "Digital Transformation",
      bg: "bg-emerald-50",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-100"
    },
    {
      title: "AI & Automation Optimization",
      industry: "Retail",
      challenge: "Customer inquiries overwhelmed the support team, causing delays and inconsistent responses.",
      solution: "Developed an AI-powered chatbot integrated with CRM and automated workflows.",
      results: [
        "Faster response times",
        "Reduced manual workload",
        "Improved customer experience",
        "Higher operational efficiency"
      ],
      tag: "AI & Automation",
      bg: "bg-purple-50",
      textColor: "text-purple-700",
      borderColor: "border-purple-100"
    },
    {
      title: "Business Process Optimization Integration",
      industry: "Logistics",
      challenge: "Manual approval processes created bottlenecks across multiple departments.",
      solution: "Designed and implemented workflow automation with role-based approvals and notifications.",
      results: [
        "Faster approvals",
        "Increased productivity",
        "Better process visibility",
        "Reduced administrative effort"
      ],
      tag: "Business Process Optimization",
      bg: "bg-blue-50",
      textColor: "text-blue-700",
      borderColor: "border-blue-100"
    },
    {
      title: "Custom Business Management Platform",
      industry: "Healthcare",
      challenge: "The client needed a business management platform tailored to unique operational requirements.",
      solution: "Developed a custom web-based system integrating CRM, project management, reporting, and analytics.",
      results: [
        "Centralized operations",
        "Improved reporting",
        "Better scalability",
        "Enhanced user experience"
      ],
      tag: "Custom Software Development",
      bg: "bg-rose-50",
      textColor: "text-rose-700",
      borderColor: "border-rose-100"
    }
  ];

  const filteredStudies = selectedIndustry === 'All'
    ? caseStudiesList
    : caseStudiesList.filter(study => study.industry.toLowerCase().includes(selectedIndustry.toLowerCase()) || selectedIndustry.toLowerCase().includes(study.industry.toLowerCase()));

  const frameworks = [
    { step: "1. Client Background", desc: "Understand the client's business, industry, and objectives." },
    { step: "2. Business Challenge", desc: "Identify the operational, technological, or strategic issues." },
    { step: "3. Our Solution", desc: "Explain the strategy, technologies, and services implemented." },
    { step: "4. Results & Impact", desc: "Highlight measurable improvements, operational benefits, and long-term value." },
    { step: "5. Key Takeaways", desc: "Share practical lessons and best practices that other businesses can learn from." }
  ];

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Case Studies</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-blue-100 text-blue-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6">
                SUCCESS STORIES & CASE STUDIES
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-950 leading-tight mb-6">
                Real Challenges. Smart Solutions. Measurable Results.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
                Every organization faces unique challenges. What defines success is the ability to solve those challenges with the right strategy, technology, and execution.
              </p>
              <p className="text-md text-gray-500 max-w-2xl mb-10 leading-relaxed">
                Our Case Studies showcase how TOFU partners with businesses to overcome obstacles, improve operations, accelerate growth, and achieve measurable outcomes. Each case study highlights the client's objectives, our approach, implemented solutions, and the impact delivered.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#featured-section" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg">
                  Explore Case Studies
                </a>
                <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
                  Discuss Your Project
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              {/* TOFU Success Framework visualization */}
              <div className="bg-white rounded-[24px] border border-gray-100 p-8 shadow-xl max-w-md w-full">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                  <Activity className="w-5 h-5 text-blue-600" />
                  TOFU Success Framework
                </h3>

                <div className="space-y-4">
                  {[
                    { label: "CHALLENGE", desc: "Business Problem", color: "border-red-500 text-red-700 bg-red-50" },
                    { label: "DISCOVERY", desc: "Analysis & Strategy", color: "border-blue-500 text-blue-700 bg-blue-50" },
                    { label: "IMPLEMENTATION", desc: "Technology & Execution", color: "border-purple-500 text-purple-700 bg-purple-50" },
                    { label: "RESULTS", desc: "Measurable Outcomes", color: "border-emerald-500 text-emerald-700 bg-emerald-50" },
                    { label: "LONG-TERM GROWTH", desc: "Continuous Partnership", color: "border-indigo-500 text-indigo-700 bg-indigo-50" }
                  ].map((step, idx, arr) => (
                    <div key={idx} className="relative z-10">
                      <div className={`border-l-4 ${step.color} p-4 rounded-r-xl shadow-xs flex flex-col`}>
                        <span className="text-xs font-bold tracking-widest">{step.label}</span>
                        <span className="font-semibold text-gray-950 text-sm mt-0.5">{step.desc}</span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="flex justify-center my-1">
                          <div className="w-0.5 h-4 bg-gray-200"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Explore Our Case Studies? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
              Why Explore Our Case Studies?
            </h2>
            <p className="text-lg text-gray-600">
              Our case studies provide a transparent look at how we approach business challenges and deliver measurable outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Understand our problem-solving approach", desc: "See the operational discovery, testing, and implementation playbooks that define our client engagements." },
              { title: "Learn from real-world business scenarios", desc: "Observe how other organizations addressed system fragmentation, bad retention, and manual log bottlenecks." },
              { title: "Discover industry best practices", desc: "Take away proven software integrations, modern design principles, and automation scripts directly relevant to your field." },
              { title: "Evaluate our expertise", desc: "Examine our technological fluency, software architecture quality, and business consultation credentials." },
              { title: "Gain confidence before starting a project", desc: "Review real-life statistics, live system builds, and certified outcomes instead of relying on generic promises." },
              { title: "Identify solutions relevant to your business", desc: "Find analogous corporate roadblocks and map out potential technology blueprints to share with your leadership." }
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-8 rounded-[24px]">
                <CheckCircle className="w-8 h-8 text-blue-600 mb-5" />
                <h3 className="font-bold text-gray-950 text-lg mb-3">{benefit.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Display & Category Filters */}
      <section id="featured-section" className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-950">Featured Success Stories</h2>
              <p className="text-gray-600 mt-2">Browse actual transformation stories across multiple industrial categories.</p>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-2 max-w-3xl">
              {industries.slice(0, 6).map((ind, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                    selectedIndustry === ind
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredStudies.map((study, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-[24px] overflow-hidden hover:shadow-lg transition p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${study.bg} ${study.textColor} border`}>
                      {study.tag}
                    </span>
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{study.industry}</span>
                  </div>

                  <h3 className="font-bold text-gray-950 text-xl mb-4">{study.title}</h3>

                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-xs font-bold text-red-500 uppercase tracking-widest block mb-1">Challenge</span>
                      <p className="text-gray-600 text-sm leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-blue-500 uppercase tracking-widest block mb-1">Our Solution</span>
                      <p className="text-gray-600 text-sm leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-2">Results & Impact</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {study.results.map((res, rIdx) => (
                        <li key={rIdx} className="flex items-center text-xs text-gray-700 font-semibold">
                          <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 shrink-0" />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-50">
                  <button className="text-blue-600 font-bold text-sm inline-flex items-center hover:gap-2 transition">
                    Read Full Case Study <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Have Helped */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Industries We Have Helped</h2>
            <p className="text-gray-600 mt-4 text-base">We possess multi-disciplinary expertise to optimize digital operations and brand positioning across these domains.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {industries.slice(1).map((ind, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-xl text-center hover:bg-blue-50/50 hover:border-blue-100 transition">
                <Briefcase className="w-6 h-6 text-blue-600 mx-auto mb-3" />
                <span className="font-semibold text-gray-800 text-xs sm:text-sm block">{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Framework */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
                Our Case Study Framework
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Every case study follows a structured format for transparency and consistency. We believe in showing exact methodologies, technology stack choices, and concrete quantitative metrics.
              </p>
              <div className="w-16 h-1 bg-blue-600 rounded"></div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-4">
                {frameworks.map((fw, i) => (
                  <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 flex items-start shadow-xs">
                    <span className="text-blue-600 font-extrabold text-base mr-4 shrink-0">0{i+1}</span>
                    <div>
                      <h4 className="font-bold text-gray-950 text-sm mb-1">{fw.step}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{fw.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why TOFU? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950 mb-4">Why TOFU?</h2>
            <p className="text-gray-600">Our core values align directly with achieving sustainable business results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Results-Driven Approach", desc: "We focus on delivering measurable business outcomes—not just completing projects. Every milestone matches target business KPIs." },
              { title: "Strategic Thinking", desc: "Every solution begins with understanding the business challenge before recommending technology. No cookie-cutter scripts." },
              { title: "End-to-End Expertise", desc: "From consulting and design to development, automation, and long-term support, we deliver complete solutions with zero structural gaps." },
              { title: "Long-Term Partnerships", desc: "Our goal is to build lasting relationships that continue creating value as our clients grow and tackle deeper technical scales." }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[24px] border border-gray-100">
                <h3 className="font-bold text-gray-950 text-base mb-3">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Case Study Contents Detail */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-gray-950 mb-6">Every Case Study We Publish Includes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm leading-relaxed">To maintain maximum consulting standards, every publication is thoroughly reviewed by our engineering and business transformation boards to encompass:</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            {[
              "Executive Summary", "Client Industry", "Business Challenge", "Project Objectives",
              "Solution Overview", "Technologies Used", "Project Timeline", "Results & Business Impact",
              "Client Testimonial", "Related Services", "Call-to-Action", "Key Lessons"
            ].map((check, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center">
                <ShieldCheck className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="font-semibold text-gray-800 text-xs">{check}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Want Your Success Story Here? */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Want Your Success Story Here?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Every successful partnership begins with a conversation. Whether you're solving operational challenges, modernizing technology, or accelerating growth, TOFU is ready to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition shadow-lg">
              Start Your Project
            </Link>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-800 transition">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
