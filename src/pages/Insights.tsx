import { useState, FormEvent } from 'react';
import { ArrowRight, Search, Mail, BookOpen, Brain, Zap, Palette, Monitor, Cpu, HelpCircle, LineChart, TrendingUp, Compass, ChevronRight, Sliders, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Insights() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const categories = [
    "All",
    "Business Strategy",
    "Artificial Intelligence",
    "Digital Transformation",
    "Branding",
    "Marketing",
    "Technology",
    "Software Development",
    "Project Management",
    "UI/UX Design",
    "Business Automation",
    "Leadership",
    "Innovation"
  ];

  const topics = [
    {
      title: "Business Strategy",
      desc: "Growth planning, business models, competitive positioning, operational excellence, and long-term strategic planning.",
      icon: TrendingUp,
      color: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      title: "Artificial Intelligence",
      desc: "AI adoption, automation, machine learning applications, generative AI, productivity, and responsible AI implementation.",
      icon: Brain,
      color: "text-purple-600 bg-purple-50 border-purple-100"
    },
    {
      title: "Digital Transformation",
      desc: "Modernizing business operations through technology, cloud solutions, enterprise systems, and innovation.",
      icon: Zap,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      title: "Branding & Marketing",
      desc: "Brand development, digital marketing, customer engagement, content strategy, and business positioning.",
      icon: Palette,
      color: "text-pink-600 bg-pink-50 border-pink-100"
    },
    {
      title: "Technology & Software",
      desc: "Custom software, SaaS platforms, CRM, ERP, APIs, cloud technologies, cybersecurity, and digital infrastructure.",
      icon: Cpu,
      color: "text-rose-600 bg-rose-50 border-rose-100"
    },
    {
      title: "Project Management",
      desc: "Agile, Scrum, PMO, project planning, risk management, leadership, and execution strategies.",
      icon: Sliders,
      color: "text-amber-600 bg-amber-50 border-amber-100"
    },
    {
      title: "UI/UX & Product Design",
      desc: "User experience, interface design, accessibility, usability, design systems, and digital product strategy.",
      icon: Monitor,
      color: "text-cyan-600 bg-cyan-50 border-cyan-100"
    },
    {
      title: "Automation & Productivity",
      desc: "Workflow automation, business process optimization, operational efficiency, and intelligent systems.",
      icon: Compass,
      color: "text-teal-600 bg-teal-50 border-teal-100"
    }
  ];

  const featuredArticles = [
    {
      title: "How AI Is Transforming Modern Businesses",
      category: "Artificial Intelligence",
      readTime: "6 min read",
      date: "July 28, 2026",
      desc: "An in-depth look at how businesses are incorporating AI to improve decision making, operations, and products.",
      bg: "bg-purple-50"
    },
    {
      title: "10 Signs Your Company Needs Digital Transformation",
      category: "Digital Transformation",
      readTime: "8 min read",
      date: "July 25, 2026",
      desc: "Recognizing key organizational bottlenecks and why staying with legacy software limits your competitive edge.",
      bg: "bg-emerald-50"
    },
    {
      title: "Building a Brand That Customers Trust",
      category: "Branding",
      readTime: "5 min read",
      date: "July 20, 2026",
      desc: "Practical strategies for developing visual identity, brand voice, and customer experience built around authenticity.",
      bg: "bg-pink-50"
    },
    {
      title: "CRM vs ERP: Which One Does Your Business Need?",
      category: "Technology",
      readTime: "7 min read",
      date: "July 15, 2026",
      desc: "Demystifying Enterprise Resource Planning and Customer Relationship Management solutions for scaling operations.",
      bg: "bg-blue-50"
    },
    {
      title: "How Automation Improves Operational Efficiency",
      category: "Business Automation",
      readTime: "6 min read",
      date: "July 10, 2026",
      desc: "Save hours of daily manual workflow by leveraging modern workflow triggers and automated notifications.",
      bg: "bg-teal-50"
    },
    {
      title: "The Complete Guide to Launching a SaaS Product",
      category: "Software Development",
      readTime: "12 min read",
      date: "July 01, 2026",
      desc: "From blueprint wireframes to cloud hosting scaling, understand the exact product roadmap to go to market.",
      bg: "bg-rose-50"
    }
  ];

  const filteredArticles = selectedCategory === 'All' 
    ? featuredArticles 
    : featuredArticles.filter(art => art.category.toLowerCase().includes(selectedCategory.toLowerCase()) || selectedCategory.toLowerCase().includes(art.category.toLowerCase()));

  const readerAudiences = [
    "Business Owners",
    "Entrepreneurs",
    "Startup Founders",
    "Corporate Executives",
    "Project Managers",
    "Marketing Professionals",
    "IT Leaders",
    "Operations Teams",
    "Product Managers",
    "Decision Makers"
  ];

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Insights</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-blue-100 text-blue-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6">
                BUSINESS INSIGHTS
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-950 leading-tight mb-6">
                Expert Perspectives for Smarter Business Decisions
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-8">
                In today's rapidly evolving business landscape, staying informed is essential for sustainable growth. TOFU Insights delivers expert articles, practical advice, industry analysis, and technology trends to help business leaders navigate challenges, embrace innovation, and make confident decisions.
              </p>
              <p className="text-md text-gray-500 max-w-2xl mb-10 leading-relaxed">
                From digital transformation and AI to branding, project management, automation, and business strategy, our insights are designed to turn knowledge into measurable business value.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#articles-section" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                  Explore Articles
                </a>
                <a href="#newsletter-section" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
                  Subscribe for Updates
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative flex justify-center">
              {/* TOFU Insight Framework visualization */}
              <div className="bg-white rounded-[24px] border border-gray-100 p-8 shadow-xl max-w-md w-full relative">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                  <Brain className="w-5 h-5 text-blue-600" />
                  TOFU Insight Framework
                </h3>
                
                <div className="space-y-4 relative">
                  {[
                    { label: "OBSERVE", desc: "Industry Trends", color: "border-blue-500 text-blue-700 bg-blue-50" },
                    { label: "ANALYZE", desc: "Expert Perspectives", color: "border-indigo-500 text-indigo-700 bg-indigo-50" },
                    { label: "LEARN", desc: "Actionable Knowledge", color: "border-purple-500 text-purple-700 bg-purple-50" },
                    { label: "IMPLEMENT", desc: "Business Improvements", color: "border-pink-500 text-pink-700 bg-pink-50" },
                    { label: "GROW", desc: "Sustainable Success", color: "border-emerald-500 text-emerald-700 bg-emerald-50" }
                  ].map((step, idx, arr) => (
                    <div key={idx} className="relative z-10">
                      <div className={`border-l-4 ${step.color} p-4 rounded-r-xl shadow-sm flex flex-col`}>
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

      {/* Why Read TOFU Insights? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
              Why Read TOFU Insights?
            </h2>
            <p className="text-lg text-gray-600">
              Every article is written with one objective: <strong className="text-gray-950">To help businesses solve real problems through knowledge, strategy, and innovation.</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Stay ahead of industry trends", desc: "Keep pace with fast-changing technology paradigms and market expectations." },
              { title: "Discover practical business strategies", desc: "Step-by-step guidance on models, organizational culture, and cashflow optimization." },
              { title: "Learn from real-world experiences", desc: "Read post-mortems and project success metrics that teach real execution values." },
              { title: "Improve operational efficiency", desc: "Uncover workflow bottlenecks and eliminate manual administrative overhead." },
              { title: "Explore emerging technologies", desc: "Practical strategies for integrating artificial intelligence, custom API platforms, and SaaS." },
              { title: "Make data-informed decisions", desc: "Avoid blind planning. Use proven frameworks, data metrics, and business intelligence." },
              { title: "Strengthen leadership capabilities", desc: "Equip your managers with frameworks to lead digital transitions seamlessly." },
              { title: "Prepare for future business challenges", desc: "Build a resilient enterprise that pivots smoothly when market conditions fluctuate." }
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 p-6 rounded-[24px] flex flex-col justify-between h-full">
                <div>
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm mb-4">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{benefit.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Topics */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Explore Topics</h2>
            <p className="text-gray-600 mt-4 text-base">
              Dive deep into specific consulting categories matching your current organizational priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topics.map((topic, i) => {
              const Icon = topic.icon;
              return (
                <div key={i} className="bg-white p-6 rounded-[24px] border border-gray-100 hover:shadow-md transition">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${topic.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{topic.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{topic.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Insights & Filters */}
      <section id="articles-section" className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-950">Featured Insights</h2>
              <p className="text-gray-600 mt-2">Displaying our latest thought leadership publications.</p>
            </div>
            
            {/* Category Selector */}
            <div className="flex flex-wrap gap-2 max-w-3xl">
              {categories.slice(0, 7).map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${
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

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((art, i) => (
                <div key={i} className="border border-gray-100 rounded-[24px] overflow-hidden hover:shadow-lg transition flex flex-col h-full bg-white">
                  <div className={`h-48 ${art.bg} p-8 flex flex-col justify-between border-b border-gray-100`}>
                    <span className="bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-bold text-gray-700 self-start border">
                      {art.category}
                    </span>
                    <BookOpen className="w-10 h-10 text-gray-400 self-end opacity-40" />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex justify-between text-xs text-gray-400 mb-3 font-medium">
                        <span>{art.date}</span>
                        <span>{art.readTime}</span>
                      </div>
                      <h3 className="font-bold text-gray-950 text-lg mb-3 hover:text-blue-600 transition">
                        {art.title}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed mb-6">
                        {art.desc}
                      </p>
                    </div>
                    
                    <button className="text-blue-600 font-bold text-xs inline-flex items-center hover:gap-2 transition self-start pt-4 border-t w-full">
                      Read Full Article <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-16 bg-gray-50 rounded-[24px] border border-gray-100">
                <p className="text-gray-500">No articles match the selected filter category.</p>
                <button onClick={() => setSelectedCategory('All')} className="text-blue-600 font-semibold text-sm mt-3">
                  Show all articles
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Who Should Read TOFU Insights? */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
                Who Should Read TOFU Insights?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our content is curated by veterans to provide direct business utility. We write specifically to address the daily operational and strategic decisions faced by these roles.
              </p>
              <div className="w-16 h-1 bg-blue-600 rounded"></div>
            </div>
            
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                {readerAudiences.map((aud, i) => (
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

      {/* Why TOFU Insights? (Detailed Cards) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950 mb-4">
              Our Publishing Philosophy
            </h2>
            <p className="text-gray-600">Why corporate teams rely on TOFU for strategic insights.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-[24px] border border-gray-100">
              <h3 className="text-xl font-bold text-gray-950 mb-3">Practical, Not Theoretical</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Every article focuses on real-world implementation rather than abstract concepts. We share real strategies, code examples, checklists, and templates you can immediately execute within your business.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-[24px] border border-gray-100">
              <h3 className="text-xl font-bold text-gray-950 mb-3">Business & Technology Together</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We combine strategic thinking with technical expertise to provide balanced, actionable insights. Technology is useless without corporate objective alignment; we clarify exactly how they work together.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-[24px] border border-gray-100">
              <h3 className="text-xl font-bold text-gray-950 mb-3">Enterprise Perspective</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our content reflects the challenges and opportunities faced by organizations at every stage of growth. We analyze high-consequence system transformations as well as lean growth playbooks.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-[24px] border border-gray-100">
              <h3 className="text-xl font-bold text-gray-950 mb-3">Continuously Updated</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                New insights are published regularly to keep pace with changing technologies, markets, and business practices. We monitor and review current guides to keep them aligned with active regulatory policies and system revisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter-section" className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <Mail className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Never Miss an Insight</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Subscribe to receive the latest articles, industry updates, practical guides, and business resources directly in your inbox.
          </p>

          {subscribed ? (
            <div className="bg-blue-800/80 max-w-md mx-auto p-6 rounded-xl border border-blue-700">
              <p className="font-bold text-white text-lg">Thank you for subscribing!</p>
              <p className="text-blue-200 text-sm mt-1">You're now on the list and will receive our next executive roundup.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your professional email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 backdrop-blur-xs border border-white/20 text-white placeholder-white/50 px-5 py-4 rounded-xl flex-grow focus:outline-none focus:ring-2 focus:ring-blue-400 font-medium"
              />
              <button type="submit" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl transition">
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center border-t border-blue-500">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Turn Knowledge Into Competitive Advantage</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            The most successful organizations never stop learning. Explore TOFU Insights and discover practical ideas that help your business innovate, grow, and stay ahead of change.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#articles-section" className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition shadow-lg">
              Explore All Articles
            </a>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-800 transition">
              Contact Our Experts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
