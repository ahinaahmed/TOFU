import { useState } from 'react';
import { ChevronDown, MessageCircle, ArrowRight, CheckCircle, ShieldCheck, HelpCircle, Activity, UserCheck, Settings, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { id: "all", label: "All" },
    { id: "general", label: "General" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "pricing", label: "Pricing & Payments" },
    { id: "support", label: "Support" },
    { id: "international", label: "International Clients" }
  ];

  const faqItems = [
    {
      q: "What services does TOFU provide?",
      a: "TOFU offers end-to-end business consulting and digital solutions, including branding, websites, UI/UX design, AI & automation, CRM, ERP, SaaS development, project management, business consulting, Google Business solutions, and digital transformation.",
      category: "Services"
    },
    {
      q: "Which industries do you work with?",
      a: "We support startups, SMEs, enterprise organizations, healthcare providers, educational institutions, retailers, manufacturers, logistics companies, financial organizations, hospitality businesses, and many other industries.",
      category: "General"
    },
    {
      q: "Do you work with international clients?",
      a: "Yes. TOFU collaborates with businesses and organizations worldwide through remote communication and digital collaboration tools.",
      category: "International Clients"
    },
    {
      q: "How do I start a project?",
      a: "Simply contact our team to schedule a free consultation. We'll discuss your goals, understand your requirements, and recommend the best solution for your business.",
      category: "Projects"
    },
    {
      q: "How long does a project usually take?",
      a: "Project timelines vary depending on scope, complexity, and business requirements. After the discovery phase, we provide a detailed project timeline and milestones.",
      category: "Projects"
    },
    {
      q: "Can I request a custom solution?",
      a: "Absolutely. Every business is unique. We frequently develop tailored solutions that align with specific operational goals, workflows, and business strategies.",
      category: "Services"
    },
    {
      q: "Do you provide support after project completion?",
      a: "Yes. We offer maintenance, optimization, technical support, and long-term partnership options to ensure your solution continues to perform effectively.",
      category: "Support"
    },
    {
      q: "Will I receive project updates?",
      a: "Yes. Throughout the project, we maintain transparent communication with regular progress updates, milestone reviews, and collaborative feedback sessions.",
      category: "Projects"
    },
    {
      q: "Do you sign NDAs or confidentiality agreements?",
      a: "Yes. We respect the confidentiality of our clients and can work under Non-Disclosure Agreements (NDAs) whenever required.",
      category: "General"
    },
    {
      q: "How do I request a quotation?",
      a: "You can request a free consultation or contact our team with your project requirements. We'll review your needs and prepare a customized proposal and quotation.",
      category: "Pricing & Payments"
    }
  ];

  const filteredFaqs = activeCategory === 'All'
    ? faqItems
    : faqItems.filter(item => item.category === activeCategory);

  const toggleAccordion = (index: string) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">FAQ</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-50 pointer-events-none"></div>
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.span 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block bg-blue-100 text-blue-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6"
              >
                FREQUENTLY ASKED QUESTIONS
              </motion.span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-950 leading-tight mb-6">
                Find Answers Before You Get Started
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-10">
                Choosing the right business partner is an important decision. We understand that you may have questions about our services, processes, timelines, pricing, and collaboration approach. Our Frequently Asked Questions section is designed to provide clear, straightforward answers to the most common questions we receive.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg">
                  Contact Our Team
                </Link>
                <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
                  Book Free Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              {/* TOFU Client Journey flowchart */}
              <div className="bg-white rounded-[24px] border border-gray-100 p-8 shadow-xl max-w-md w-full">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                  <Activity className="w-5 h-5 text-blue-600" />
                  TOFU Client Journey
                </h3>

                <div className="flex flex-col items-center space-y-2">
                  {[
                    { step: "QUESTION", desc: "Your Active Operational Roadblocks", bg: "bg-red-50 text-red-700 border-red-100" },
                    { step: "DISCUSSION", desc: "Analyzing System Integration Options", bg: "bg-blue-50 text-blue-700 border-blue-100" },
                    { step: "CONSULTATION", desc: "Expert Blueprinting Session", bg: "bg-purple-50 text-purple-700 border-purple-100" },
                    { step: "PROPOSAL", desc: "Custom Deliverables & Quotation", bg: "bg-pink-50 text-pink-700 border-pink-100" },
                    { step: "PROJECT", desc: "Chronological Technical Execution", bg: "bg-orange-50 text-orange-700 border-orange-100" },
                    { step: "PARTNERSHIP", desc: "Long-term Maintenance & Scaling", bg: "bg-emerald-50 text-emerald-700 border-emerald-100" }
                  ].map((j, idx, arr) => (
                    <div key={idx} className="w-full flex flex-col items-center">
                      <div className={`w-full border p-3 rounded-xl ${j.bg} flex flex-col items-center text-center shadow-xs`}>
                        <span className="text-xs font-bold tracking-widest">{j.step}</span>
                        <span className="text-[10px] text-gray-500 font-semibold mt-0.5">{j.desc}</span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="w-0.5 h-4 bg-gray-200"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category Filter Buttons */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-950">Browse by Category</h2>
            <p className="text-gray-500 text-sm mt-2">Click on a category below to filter questions related to specific stages or domains of your collaboration.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(cat.label)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition border ${
                  activeCategory === cat.label
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion Questions Display */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white border border-gray-100 rounded-3xl p-6 lg:p-12 shadow-sm space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, i) => {
                  const id = `faq-${i}`;
                  const isOpen = openIndex === id;
                  return (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      key={id} 
                      className="border border-gray-100 rounded-[24px] overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleAccordion(id)}
                        className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-blue-50/50 transition text-left focus:outline-none"
                      >
                        <span className="font-bold text-gray-950 text-base pr-4">{faq.q}</span>
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 border-t' : 'max-h-0 opacity-0'}`}
                      >
                        <div className="p-6 text-gray-600 text-sm leading-relaxed bg-white font-medium">
                          {faq.a}
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-16">
                  <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-semibold">No questions available under this category.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Choose TOFU? Section */}
      <section className="py-24 bg-white border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950 mb-4">Why Choose TOFU?</h2>
            <p className="text-gray-600">The standards that guide our client relationships and service delivery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Transparent Communication", desc: "We believe informed clients make better decisions, which is why we communicate openly throughout every engagement. No hidden metrics or surprises." },
              { title: "Business-First Approach", desc: "Our recommendations are based on your goals, challenges, and long-term success—not one-size-fits-all software templates." },
              { title: "Long-Term Partnership", desc: "We're committed to supporting your business beyond project completion through continuous collaboration, security updates, and performance optimizations." },
              { title: "Enterprise Standards", desc: "Every client engagement follows structured processes, clear communication, and professional project management templates." }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[24px] border border-gray-100 flex flex-col justify-between">
                <div>
                  <Award className="w-8 h-8 text-blue-600 mb-4" />
                  <h3 className="font-bold text-gray-950 text-base mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions? Section */}
      <section className="py-24 bg-gray-50 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <MessageCircle className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-950 mb-4">Still Have Questions?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            If you couldn't find the answer you're looking for, our team is always available to provide personalized guidance. Whether you're planning a new project or exploring future opportunities, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-md inline-flex items-center">
              Contact Support <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's Build Something Great Together</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you have a simple question or a complex business challenge, our experts are ready to help you find the right solution.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition shadow-lg">
              Book Free Consultation
            </Link>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-800 transition">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
