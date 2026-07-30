import { useState } from 'react';
import { ArrowRight, BookOpen, Brain, Zap, Palette, Monitor, Cpu, GraduationCap, ChevronRight, CheckCircle, ShieldCheck, FileText, MessageSquare, Compass, Sliders, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Guides() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    "All", "Business Growth", "Digital Transformation", "AI & Automation", "Technology & Software", "Branding & Marketing", "Project Management"
  ];

  const categoryDetails = [
    {
      title: "Business Growth Guides",
      desc: "Learn how to start, grow, and scale a successful business through proven strategies, planning frameworks, and operational best practices.",
      icon: GraduationCap,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      tag: "Business Growth"
    },
    {
      title: "Digital Transformation Guides",
      desc: "Understand how to modernize business operations, adopt new technologies, and build future-ready organizations.",
      icon: Zap,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      tag: "Digital Transformation"
    },
    {
      title: "AI & Automation Guides",
      desc: "Step-by-step guidance on implementing AI solutions, workflow automation, chatbots, and intelligent business systems.",
      icon: Brain,
      color: "text-purple-600 bg-purple-50 border-purple-100",
      tag: "AI & Automation"
    },
    {
      title: "Technology & Software Guides",
      desc: "Practical resources covering websites, custom software, CRM, ERP, SaaS platforms, APIs, cloud solutions, and system integration.",
      icon: Cpu,
      color: "text-rose-600 bg-rose-50 border-rose-100",
      tag: "Technology & Software"
    },
    {
      title: "Branding & Marketing Guides",
      desc: "Learn how to build a strong brand, improve online visibility, attract customers, and create consistent marketing strategies.",
      icon: Palette,
      color: "text-pink-600 bg-pink-50 border-pink-100",
      tag: "Branding & Marketing"
    },
    {
      title: "Project Management Guides",
      desc: "Best practices for project planning, Agile methodologies, risk management, team collaboration, and successful project delivery.",
      icon: Sliders,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      tag: "Project Management"
    }
  ];

  const featuredGuides = [
    { title: "The Complete Guide to Starting a Business", cat: "Business Growth", duration: "15 min read", level: "Beginner" },
    { title: "How to Build a Professional Brand Identity", cat: "Branding & Marketing", duration: "10 min read", level: "Intermediate" },
    { title: "Digital Transformation Roadmap for Growing Companies", cat: "Digital Transformation", duration: "18 min read", level: "Advanced" },
    { title: "AI Adoption Guide for Small & Medium Businesses", cat: "AI & Automation", duration: "12 min read", level: "Intermediate" },
    { title: "CRM vs ERP: Choosing the Right Solution", cat: "Technology & Software", duration: "8 min read", level: "Beginner" },
    { title: "Business Automation Implementation Guide", cat: "AI & Automation", duration: "14 min read", level: "Advanced" },
    { title: "Website Launch Checklist", cat: "Technology & Software", duration: "6 min read", level: "Beginner" },
    { title: "Project Planning & Execution Handbook", cat: "Project Management", duration: "20 min read", level: "Advanced" }
  ];

  const filteredGuides = selectedCategory === 'All'
    ? featuredGuides
    : featuredGuides.filter(g => g.cat === selectedCategory);

  const targetAudiences = [
    "Entrepreneurs", "Startup Founders", "Small & Medium Businesses", "Enterprise Organizations",
    "Business Consultants", "Project Managers", "Marketing Teams", "Technology Leaders",
    "Operations Managers", "Decision Makers"
  ];

  const frameworks = [
    { title: "1. Introduction", desc: "Explain the topic, objectives, and business importance." },
    { title: "2. Understanding the Problem", desc: "Identify common challenges, risks, and opportunities." },
    { title: "3. Step-by-Step Implementation", desc: "Provide practical actions, best practices, recommended tools, and proven frameworks." },
    { title: "4. Best Practices", desc: "Highlight expert recommendations, common mistakes to avoid, and optimization tips." },
    { title: "5. Next Steps", desc: "Recommend additional resources, related services, and practical actions to continue the journey." }
  ];

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Guides</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-blue-100 text-blue-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6">
                BUSINESS GUIDES & PLAYBOOKS
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-950 leading-tight mb-6">
                Practical Guides That Turn Knowledge into Action
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
                Successful businesses don't grow by chance—they grow through informed decisions, proven processes, and consistent execution.
              </p>
              <p className="text-md text-gray-500 max-w-2xl mb-10 leading-relaxed">
                TOFU Guides provide practical, step-by-step resources that simplify complex business, technology, and digital transformation topics. Whether you're launching a business, improving operations, implementing new technologies, or planning future growth, our guides help you move from planning to execution with confidence. Designed for business leaders, entrepreneurs, and teams, every guide focuses on practical implementation rather than theory.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#categories-section" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg">
                  Explore Guides
                </a>
                <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
                  Get Free Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              {/* TOFU Learning Framework visualization */}
              <div id="guides-framework" className="bg-white rounded-[24px] border border-gray-100 p-8 shadow-xl max-w-md w-full">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  TOFU Learning Framework
                </h3>

                <div className="space-y-4">
                  {[
                    { label: "LEARN", desc: "Understand the Challenge", color: "border-blue-500 text-blue-700 bg-blue-50" },
                    { label: "PLAN", desc: "Build the Right Strategy", color: "border-indigo-500 text-indigo-700 bg-indigo-50" },
                    { label: "IMPLEMENT", desc: "Apply Proven Best Practices", color: "border-purple-500 text-purple-700 bg-purple-50" },
                    { label: "OPTIMIZE", desc: "Measure & Improve", color: "border-pink-500 text-pink-700 bg-pink-50" },
                    { label: "GROW", desc: "Achieve Sustainable Success", color: "border-emerald-500 text-emerald-700 bg-emerald-50" }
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

      {/* Why Use TOFU Guides? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
              Why Use TOFU Guides?
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Our guides are designed to help organizations learn proven frameworks, simplify technologies, reduce risks, and standardize operations.
            </p>
            <p className="text-blue-600 font-extrabold text-base uppercase tracking-widest">
              Knowledge creates value only when it is applied.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Learn proven business frameworks", desc: "Access standard operating procedures drafted by industry veterans with high success rates." },
              { title: "Simplify complex technologies", desc: "Break down SaaS servers, headless APIs, CRM, and cloud computing databases into human terms." },
              { title: "Improve operational efficiency", desc: "Stop reinventing the wheel. Align your workflows with established standards." },
              { title: "Reduce implementation risks", desc: "Learn what common technical and design mistakes to bypass during system migrations." },
              { title: "Save time through structured guidance", desc: "Proceed from point A to point Z with clear, chronologically organized subtasks." },
              { title: "Build scalable business processes", desc: "Design systems that support ten to ten thousand active users cleanly." },
              { title: "Accelerate digital transformation", desc: "Enable non-technical teams to quickly adapt to modern workflow automation scripts." },
              { title: "Make better strategic decisions", desc: "Consult structured comparisons (e.g., CRM vs ERP) before allocating budget." }
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-[24px]">
                <CheckCircle className="w-5 h-5 text-emerald-500 mb-4" />
                <h4 className="font-bold text-gray-900 text-sm mb-2">{benefit.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section id="categories-section" className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Browse by Category</h2>
            <p className="text-gray-600 mt-4 text-base">Select your active business challenge area and consult our premium, highly actionable checklists.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryDetails.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div key={i} className="bg-white p-8 rounded-[24px] border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${cat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-950 text-lg mb-3">{cat.title}</h3>
                    <p className="text-gray-600 text-xs leading-relaxed mb-6">{cat.desc}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedCategory(cat.tag)}
                    className="text-blue-600 text-xs font-bold inline-flex items-center hover:gap-2 transition self-start border-t pt-4 w-full"
                  >
                    Filter featured guides <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Guides Filter section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-950">Featured Guides Library</h2>
              <p className="text-gray-600 mt-2">Ready to download and read playbooks from our executive resource team.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGuides.map((guide, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-[24px] hover:bg-white hover:shadow-md hover:border-gray-200 transition flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-extrabold text-blue-600 uppercase tracking-wider mb-4">
                    <span>{guide.cat}</span>
                    <span className="bg-blue-50 px-2 py-0.5 rounded text-gray-500 font-medium border border-blue-100/50">{guide.level}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-4 leading-snug">{guide.title}</h4>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium mt-4 pt-4 border-t border-gray-100">
                  <span>{guide.duration}</span>
                  <button className="text-blue-600 hover:text-blue-800 transition font-bold flex items-center">
                    Read <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Are These Guides For? */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
                Who Are These Guides For?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                We design these files so that corporate operators across any technical or strategic hierarchy can extract clear steps and take immediate responsibility for executing changes.
              </p>
              <div className="w-16 h-1 bg-blue-600 rounded"></div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4">
                {targetAudiences.map((aud, i) => (
                  <div key={i} className="bg-white border border-gray-100 p-4 rounded-xl flex items-center shadow-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-4"></span>
                    <span className="font-semibold text-gray-800 text-sm">{aud}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Framework */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Our Guide Framework</h2>
            <p className="text-gray-600 mt-4 text-base">Every TOFU guide follows a structured approach for maximum corporate transparency and scientific delivery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {frameworks.map((fw, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[24px] border border-gray-100 relative">
                <span className="absolute top-4 right-4 text-xs font-bold text-blue-200">0{i+1}</span>
                <h4 className="font-bold text-gray-950 text-base mb-3 border-b pb-2">{fw.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{fw.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose TOFU Guides? */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950 mb-4">Why Choose TOFU Guides?</h2>
            <p className="text-gray-600">The difference lies in our rigorous, enterprise-ready documentation standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Practical & Actionable", desc: "Every guide focuses on implementation—not just education. We replace abstract lectures with direct command scripts and workflows." },
              { title: "Business & Technology Combined", desc: "We bridge the gap between strategy, technology, and execution. Understand both cost implication and server scale." },
              { title: "Enterprise Perspective", desc: "Our guides are developed using real-world business experience and industry best practices tested in enterprise deployments." },
              { title: "Continuously Updated", desc: "As technologies and business practices evolve, our guides are regularly reviewed and enhanced with new templates." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-[24px] border border-gray-100">
                <h3 className="font-bold text-gray-950 text-base mb-3">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkmarks detail */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-gray-950 mb-6">Every Playbook Package Includes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm leading-relaxed">To ensure that you obtain immediate practical benefits, our playbooks ship with nested assets designed for direct team execution:</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            {[
              "Executive Summary", "Business Objective", "Common Challenges", "Step-by-Step Implementation",
              "Best Practices", "Recommended Tools", "Common Mistakes to Avoid", "Success Checklist",
              "Related Resources", "Call-to-Action", "Interactive Playbooks", "Technical References"
            ].map((check, i) => (
              <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center">
                <ShieldCheck className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="font-semibold text-gray-800 text-xs">{check}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Need Personalized Guidance? */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Need Personalized Guidance?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Every organization has unique goals and challenges. If you need advice beyond our published guides, our consultants are ready to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition shadow-lg">
              Speak with a Consultant
            </Link>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-800 transition">
              Request a Custom Roadmap
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
