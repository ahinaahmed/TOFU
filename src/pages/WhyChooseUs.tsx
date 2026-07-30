import { CheckCircle, Shield, TrendingUp, Handshake, Cpu, PhoneCall, Layers, FileSearch, ArrowRight, Zap, Headphones, Focus, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Why Choose TOFU</span>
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
            WHY CHOOSE TOFU
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight"
          >
            Why Businesses Choose TOFU
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10"
          >
            Choosing the right digital partner is more than selecting a service provider—it's about finding a team that understands your business, shares your vision, and is committed to your long-term success.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/contact" className="inline-block bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/25">
              Get Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Handshake, title: "Our Commitment", color: "blue", desc: "We believe every business deserves solutions that are practical, scalable, and results-driven. Our commitment goes beyond delivering projects—we build long-term partnerships." },
              { icon: Target, title: "Business-First Approach", color: "emerald", desc: "Every business is unique. We begin by understanding your goals, industry, and opportunities before recommending any solution. Technology should support strategy." },
              { icon: Layers, title: "End-to-End Solutions", color: "purple", desc: "From business consulting and branding to websites, AI, automation, and specialized technology, TOFU provides everything your business needs under one roof." },
              { icon: Focus, title: "Strategic Thinking", color: "amber", desc: "We don't just execute tasks—we analyze challenges, identify opportunities, and develop strategic solutions that support sustainable business growth." },
              { icon: Cpu, title: "Innovation & Technology", color: "indigo", desc: "Technology evolves rapidly. We continuously adopt modern technologies, best practices, and innovative approaches to deliver future-ready digital solutions." },
              { icon: PhoneCall, title: "Transparent Communication", color: "teal", desc: "Clear communication is the foundation of any successful project. We maintain complete transparency regarding timelines, deliverables, progress, and expectations." },
              { icon: Zap, title: "Result-Oriented Delivery", color: "rose", desc: "Our ultimate goal is your success. We define clear KPIs, measure outcomes, and ensure that our solutions deliver measurable business value and ROI." },
              { icon: FileSearch, title: "Continuous Improvement", color: "cyan", desc: "We are committed to continuous learning and improvement. We regularly review our processes and outcomes to ensure we consistently deliver high-quality results." },
              { icon: Headphones, title: "Dedicated Support", color: "orange", desc: "Our partnership doesn't end when a project launches. We provide ongoing support, maintenance, and optimization to ensure continuous performance." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border border-gray-100 p-8 rounded-[24px] hover:shadow-xl transition-all duration-300 flex flex-col hover:border-blue-100 group"
              >
                <div className={`w-14 h-14 bg-${feature.color}-50 rounded-[24px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Why TOFU at a Glance */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why TOFU at a Glance</h2>
            <p className="text-lg text-gray-400">
              The core advantages of choosing us as your digital partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Business-First Strategy", desc: "Solutions aligned with your business objectives." },
              { title: "Enterprise-Grade Quality", desc: "Professional standards designed for long-term success." },
              { title: "Complete Digital Ecosystem", desc: "Strategy, branding, technology, AI, and consulting under one roof." },
              { title: "Transparent Collaboration", desc: "Open communication and clear expectations throughout every project." },
              { title: "Future-Ready Technology", desc: "Modern, scalable solutions built for tomorrow's business challenges." },
              { title: "Long-Term Support", desc: "A dedicated partner committed to your continued growth." },
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Build the Future of Your Business?</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Whether you're launching a startup, growing an established business, or transforming an enterprise, TOFU is here to help you achieve your goals with confidence.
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

function TargetIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
