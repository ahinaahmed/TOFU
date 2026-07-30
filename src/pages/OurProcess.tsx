import { Search, Compass, Map, FileText, PenTool, Code, CheckSquare, Rocket, BookOpen, Repeat, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function OurProcess() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Our Process</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-50 pointer-events-none"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-blue-100 text-blue-700 font-bold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider"
          >
            OUR PROCESS
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight"
          >
            A Proven Process Built for Successful Digital Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10"
          >
            Every successful project begins with a clear strategy and a structured process. At TOFU, we follow a collaborative, transparent, and results-driven approach to ensure every solution is delivered on time, within scope, and aligned with your business objectives.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/contact" className="inline-block bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/25">
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our 10-Step Delivery Framework</h2>
          </div>

          <div className="space-y-12">
            {[
              {
                step: 1,
                title: "Discovery",
                icon: Search,
                desc: "We begin by understanding your business, goals, challenges, and vision. Through discussions and research, we identify the best path forward.",
                deliverables: ["Business Understanding", "Initial Consultation", "Requirement Gathering"]
              },
              {
                step: 2,
                title: "Research & Analysis",
                icon: Compass,
                desc: "We analyze your industry, competitors, target audience, and business opportunities to build a solid strategic foundation.",
                deliverables: ["Market Research", "Competitor Analysis", "Opportunity Assessment"]
              },
              {
                step: 3,
                title: "Strategy & Planning",
                icon: Map,
                desc: "Based on our research, we define project goals, timelines, technologies, and execution plans tailored to your business needs.",
                deliverables: ["Project Roadmap", "Technology Selection", "Timeline Planning"]
              },
              {
                step: 4,
                title: "Proposal & Approval",
                icon: FileText,
                desc: "We prepare a detailed proposal outlining project scope, deliverables, timeline, pricing, and milestones for your approval.",
                deliverables: ["Scope Document", "Project Proposal", "Cost Estimation"]
              },
              {
                step: 5,
                title: "Design & User Experience",
                icon: PenTool,
                desc: "Our designers create intuitive and engaging user experiences that align with your brand and business objectives.",
                deliverables: ["Wireframes", "UI/UX Design", "Design Prototype"]
              },
              {
                step: 6,
                title: "Development",
                icon: Code,
                desc: "Our development team transforms approved designs into secure, scalable, and high-performance digital solutions.",
                deliverables: ["Front-End Development", "Back-End Development", "System Integration"]
              },
              {
                step: 7,
                title: "Testing & Quality Assurance",
                icon: CheckSquare,
                desc: "Every solution undergoes comprehensive testing to ensure functionality, performance, security, and compatibility before launch.",
                deliverables: ["Bug Testing", "Performance Testing", "Security Checks"]
              },
              {
                step: 8,
                title: "Deployment",
                icon: Rocket,
                desc: "After successful testing, we deploy your project in a secure production environment and ensure everything is running smoothly.",
                deliverables: ["Production Deployment", "Configuration", "Final Verification"]
              },
              {
                step: 9,
                title: "Training & Handover",
                icon: BookOpen,
                desc: "We provide training, documentation, and guidance so your team can confidently manage the delivered solution.",
                deliverables: ["User Training", "Documentation", "Knowledge Transfer"]
              },
              {
                step: 10,
                title: "Ongoing Support & Growth",
                icon: Repeat,
                desc: "Our partnership continues after launch with maintenance, updates, optimization, and continuous improvements.",
                deliverables: ["Technical Support", "Performance Monitoring", "Future Enhancements"]
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-12 bg-white p-8 rounded-[24px] border border-gray-100 items-start shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-100 group"
              >
                <div className="shrink-0 text-center md:w-32">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[24px] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Step {item.step}</span>
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg mb-6">{item.desc}</p>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Deliverables</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {item.deliverables.map((del, idx) => (
                        <li key={idx} className="flex items-center text-gray-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0" />
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Process Works */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-12">Why Our Process Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              "Transparent Communication",
              "Clearly Defined Milestones",
              "Agile Collaboration",
              "Continuous Feedback",
              "Quality Assurance",
              "Long-Term Support"
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex items-center">
                <CheckCircle className="w-6 h-6 text-blue-500 mr-4 shrink-0" />
                <span className="font-semibold text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's Build Something Great Together</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Whether you're starting a new project or transforming an existing business, TOFU is ready to guide you through every step of the journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded hover:bg-gray-100 transition shadow-lg inline-flex items-center">
              Get Free Consultation <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded border border-blue-500 hover:bg-blue-800 transition">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
