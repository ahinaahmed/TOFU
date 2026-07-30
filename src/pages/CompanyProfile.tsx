import { useState, FormEvent } from 'react';
import { 
  ArrowRight, Download, FileText, CheckCircle, ShieldCheck, 
  Briefcase, ChevronRight, Award, Target, Compass, Users, 
  Building, Globe, Settings, Activity, Check, Mail, Phone, 
  MapPin, Clock, Star, Landmark
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function CompanyProfile() {
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);
  const [showDownloadSuccess, setShowDownloadSuccess] = useState(false);
  const [proposalSubmitted, setProposalSubmitted] = useState(false);
  const [proposalName, setProposalName] = useState('');
  const [proposalEmail, setProposalEmail] = useState('');
  const [proposalDetails, setProposalDetails] = useState('');

  const handleDownload = (format: string) => {
    setDownloadingFormat(format);
    setTimeout(() => {
      setDownloadingFormat(null);
      setShowDownloadSuccess(true);
      setTimeout(() => setShowDownloadSuccess(false), 4000);
    }, 1500);
  };

  const handleProposalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (proposalName && proposalEmail) {
      setProposalSubmitted(true);
      setTimeout(() => {
        setProposalSubmitted(false);
        setProposalName('');
        setProposalEmail('');
        setProposalDetails('');
      }, 5000);
    }
  };

  const internalSections = [
    {
      title: "Company Overview",
      desc: "Learn about TOFU's history, mission, vision, values, and commitment to helping organizations grow through innovation and digital transformation.",
      icon: Building,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      title: "Our Mission",
      desc: "Discover our purpose, the problems we solve, and the value we strive to create for businesses worldwide.",
      icon: Target,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Our Vision",
      desc: "Understand our long-term ambition to become a trusted global partner in business consulting, technology, and digital transformation.",
      icon: Compass,
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      title: "Our Services",
      desc: "Explore our complete portfolio of services, including Website Solutions, Branding, AI & Automation, Google Solutions, and UI/UX Design.",
      icon: Settings,
      color: "text-rose-600 bg-rose-50 border-rose-100",
    },
    {
      title: "Industries We Serve",
      desc: "See how we support organizations across healthcare, education, retail, manufacturing, logistics, finance, and startups.",
      icon: Globe,
      color: "text-amber-600 bg-amber-50 border-amber-100",
    },
    {
      title: "Why Choose TOFU?",
      desc: "Learn what makes TOFU different—from our business-first mindset and enterprise-quality solutions to our commitment to long-term partnerships.",
      icon: Award,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      title: "Our Process",
      desc: "Understand how we collaborate with clients through discovery, planning, execution, optimization, and continuous support.",
      icon: Activity,
      color: "text-teal-600 bg-teal-50 border-teal-100",
    },
    {
      title: "Contact Information",
      desc: "Access our official contact details, consultation channels, and corporate business inquiry information.",
      icon: Users,
      color: "text-cyan-600 bg-cyan-50 border-cyan-100",
    }
  ];

  const profileInclusions = [
    "Executive Summary", "Company Overview", "Mission & Vision", "Core Values",
    "Service Portfolio", "Industries We Serve", "Business Process", "Competitive Advantages",
    "Technology Expertise", "Contact Information"
  ];

  const downloadOptions = [
    { id: "pdf", title: "Company Profile (PDF)", desc: "Full profile with comprehensive capability overview.", size: "4.8 MB" },
    { id: "brochure", title: "Corporate Brochure", desc: "A condensed visual overview of our services and mission.", size: "2.1 MB" },
    { id: "portfolio", title: "Service Portfolio", desc: "Detailed breakdown of our digital and strategic solutions.", size: "3.5 MB" },
    { id: "capability", title: "Capability Statement", desc: "Procurement-ready overview of credentials and tech-stack.", size: "1.2 MB" }
  ];

  const valuePropositions = [
    {
      title: "Trusted Expertise",
      desc: "Our multidisciplinary team combines business consulting, design, technology, and innovation to deliver integrated solutions."
    },
    {
      title: "Enterprise Standards",
      desc: "Every engagement follows structured methodologies, transparent communication, and measurable objectives."
    },
    {
      title: "Global Perspective",
      desc: "We support organizations across industries with solutions designed for both local and international markets."
    },
    {
      title: "Future-Focused",
      desc: "We continuously evolve our capabilities to help clients stay competitive in a rapidly changing digital world."
    }
  ];

  const corePrinciples = [
    {
      title: "Innovation",
      desc: "Leveraging modern technologies, cloud-native frameworks, and intelligent algorithms to solve complex business challenges.",
      color: "border-blue-500 bg-blue-50/50"
    },
    {
      title: "Quality",
      desc: "Delivering pristine user experiences, clean code architectures, and high-security compliance that meet enterprise standards.",
      color: "border-emerald-500 bg-emerald-50/50"
    },
    {
      title: "Collaboration",
      desc: "Working closely with internal stakeholders and technical departments to execute and integrate shared corporate goals.",
      color: "border-purple-500 bg-purple-50/50"
    },
    {
      title: "Long-Term Partnership",
      desc: "Supporting organizations beyond the initial deployment through maintenance SLA parameters, security updates, and strategic consulting.",
      color: "border-pink-500 bg-pink-50/50"
    }
  ];

  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Company Profile</span>
          </nav>
        </div>
      </div>

      {/* Floating Download Success Notification */}
      {showDownloadSuccess && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-emerald-500 animate-bounce">
          <CheckCircle className="w-6 h-6 animate-pulse" />
          <div>
            <p className="font-bold text-sm">Download Started!</p>
            <p className="text-xs text-emerald-100">Thank you for downloading TOFU's corporate files.</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-blue-100 text-blue-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6">
                ABOUT TOFU
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-950 leading-tight mb-6">
                Discover the Company Behind the Solutions
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-6">
                A successful partnership begins with trust and understanding.
              </p>
              <p className="text-md text-gray-500 max-w-2xl mb-10 leading-relaxed">
                Our Company Profile provides a comprehensive overview of who we are, what we do, and how we help businesses grow through strategy, technology, design, automation, and innovation. Whether you're a potential client, business partner, investor, or procurement team, this profile gives you a clear understanding of TOFU's capabilities, values, industries, and approach to delivering measurable business outcomes.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#downloads" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg inline-flex items-center gap-2">
                  <Download className="w-5 h-5" /> Download Company Profile
                </a>
                <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition">
                  Get Free Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              {/* TOFU Partnership Journey Map */}
              <div id="company-profile-framework" className="bg-white rounded-[24px] border border-gray-100 p-8 shadow-xl max-w-md w-full">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                  <Activity className="w-5 h-5 text-blue-600" />
                  Partnership Journey
                </h3>

                <div className="space-y-4">
                  {[
                    { label: "DISCOVER", desc: "Who We Are", color: "border-blue-500 text-blue-700 bg-blue-50" },
                    { label: "UNDERSTAND", desc: "Our Expertise", color: "border-indigo-500 text-indigo-700 bg-indigo-50" },
                    { label: "EXPLORE", desc: "Our Solutions", color: "border-purple-500 text-purple-700 bg-purple-50" },
                    { label: "CONNECT", desc: "Start the Conversation", color: "border-pink-500 text-pink-700 bg-pink-50" },
                    { label: "PARTNER", desc: "Grow Together", color: "border-emerald-500 text-emerald-700 bg-emerald-50" }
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

      {/* What's Inside Our Company Profile? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
              What's Inside Our Company Profile?
            </h2>
            <p className="text-lg text-gray-600">
              A comprehensive blueprint mapping out our capabilities, history, processes, and service matrices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {internalSections.map((sec, i) => {
              const Icon = sec.icon;
              return (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white border border-gray-100 p-8 rounded-[24px] hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:border-blue-100"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${sec.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-950 text-lg mb-3">{sec.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{sec.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail Inclusions Showcase */}
      <section className="py-20 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-5 max-w-5xl text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-950 mb-4">Our Company Profile Includes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-sm leading-relaxed">
            Every document is compiled and formatted to meet international corporate standards, providing exhaustive clarity into:
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-left">
            {profileInclusions.map((check, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-white p-4 rounded-xl border border-gray-100 flex items-center shadow-sm hover:shadow-md transition-shadow"
              >
                <ShieldCheck className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                <span className="font-semibold text-gray-800 text-xs">{check}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Download Our Company Profile? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-950 mb-6">
                Why Download Our Company Profile?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether assessing TOFU for a single project design or considering us as a continuous engineering vendor, our company profile establishes a concrete framework for collaboration.
              </p>
              <div className="space-y-4">
                {[
                  "Understand our corporate history & leadership framework.",
                  "Evaluate our technical capabilities & engineering scales.",
                  "Explore our multidisciplinary service portfolio.",
                  "Learn about our risk mitigation & process structures.",
                  "Share information internally with senior executives.",
                  "Support corporate procurement & vendor listing panels."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-blue-600 mr-3 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-gray-50 rounded-[24px] border border-gray-100 p-8">
                <h3 className="font-bold text-gray-950 text-xl mb-6">Who Is This Profile For?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: "Prospective Clients", desc: "Businesses evaluating vendors for custom technology or software development." },
                    { title: "Business Partners", desc: "Consulting agencies or independent service providers planning joint-ventures." },
                    { title: "Investors", desc: "Stakeholders interested in TOFU's growth strategy, client footprint, and future roadmap." },
                    { title: "Procurement Teams", desc: "Corporate buyers standardizing service levels and technology credentials." },
                    { title: "Government Organizations", desc: "Public sectors checking compliance parameters and technological capabilities." },
                    { title: "Enterprise Buyers", desc: "MNCs requiring secure, end-to-end software integration and SLA reliability." }
                  ].map((target, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100">
                      <h4 className="font-bold text-gray-900 text-sm mb-1">{target.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{target.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Our Commitment</h2>
            <p className="text-gray-600 mt-4 text-base">Every project we undertake is guided by four core principles designed to guarantee client success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {corePrinciples.map((cp, i) => (
              <div key={i} className={`p-8 rounded-[24px] border-t-4 border bg-white shadow-xs ${cp.color}`}>
                <h3 className="font-bold text-gray-950 text-lg mb-3">{cp.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{cp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why TOFU? (Val Propositions) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Why TOFU?</h2>
            <p className="text-gray-600 mt-4 text-base">Unifying business consulting with tactical execution to build sustainable digital operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valuePropositions.map((prop, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[24px] border border-gray-100 hover:border-gray-200 transition">
                <Award className="w-8 h-8 text-blue-600 mb-4" />
                <h4 className="font-bold text-gray-950 text-base mb-2">{prop.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Options */}
      <section id="downloads" className="py-24 bg-gray-50 border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-950">Download Corporate Options</h2>
            <p className="text-gray-600 mt-4 text-base">Choose the specific corporate brochure or capability statement tailored to your business assessment requirements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {downloadOptions.map((opt, i) => (
              <div key={i} className="bg-white border border-gray-100 p-6 rounded-[24px] flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 border border-blue-100">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">{opt.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed mb-6">{opt.desc}</p>
                </div>
                <div className="border-t pt-4 flex items-center justify-between mt-auto">
                  <span className="text-[10px] text-gray-400 font-semibold">{opt.size}</span>
                  <button 
                    onClick={() => handleDownload(opt.id)}
                    disabled={downloadingFormat !== null}
                    className="text-blue-600 hover:text-blue-800 font-bold text-xs flex items-center gap-1 disabled:text-gray-400"
                  >
                    {downloadingFormat === opt.id ? (
                      <span className="inline-block animate-pulse">Downloading...</span>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" /> Get Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Need More Information? (Custom proposal interactive widget) */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <h3 className="text-3xl font-bold text-gray-950 mb-4">Need More Information?</h3>
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  If you have questions, need custom clarification, or require a personalized proposal tailored specifically to your organizational workflows and technology requirements, our partners are ready to engage.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center text-gray-700 font-semibold text-sm">
                    <Mail className="w-5 h-5 text-blue-600 mr-3" />
                    <span>corporate@tofu.com</span>
                  </div>
                  <div className="flex items-center text-gray-700 font-semibold text-sm">
                    <Phone className="w-5 h-5 text-blue-600 mr-3" />
                    <span>+880 1338-699948, +244 948 479 645</span>
                  </div>
                  <div className="flex items-center text-gray-700 font-semibold text-sm">
                    <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                    <span>Corporate Office, Dhaka, Bangladesh</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="bg-white border border-gray-300 text-gray-800 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-sm">
                    Contact Our Team
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white border border-gray-100 rounded-[24px] p-6 lg:p-8 shadow-md">
                  <h4 className="font-bold text-gray-950 text-lg mb-2">Request a Custom Proposal</h4>
                  <p className="text-gray-500 text-xs mb-6">Submit your project outlines directly to our corporate consulting partners.</p>

                  {proposalSubmitted ? (
                    <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl text-center">
                      <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                      <h5 className="font-bold text-emerald-800 text-sm mb-1">Proposal Request Sent!</h5>
                      <p className="text-emerald-600 text-xs">Our executive partners will analyze your criteria and reach out within 24 business hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleProposalSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-1.5">Name</label>
                        <input 
                          type="text" 
                          required
                          value={proposalName}
                          onChange={(e) => setProposalName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-1.5">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={proposalEmail}
                          onChange={(e) => setProposalEmail(e.target.value)}
                          placeholder="corporate@yourcompany.com"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-1.5">Project Brief / Details</label>
                        <textarea 
                          value={proposalDetails}
                          onChange={(e) => setProposalDetails(e.target.value)}
                          placeholder="Describe the operational or technology roadblocks you need to address..."
                          rows={3}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 font-medium"
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="w-full bg-blue-600 text-white font-bold p-3.5 rounded-xl hover:bg-blue-700 transition text-sm shadow-sm inline-flex items-center justify-center gap-2"
                      >
                        Submit Proposal Request <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Learn More About TOFU</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Download our Company Profile to explore our capabilities, services, and vision—and discover how we can help your organization achieve its next stage of growth.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => handleDownload('pdf')}
              className="bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition shadow-lg inline-flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" /> Download Company Profile
            </button>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded-xl border border-blue-500 hover:bg-blue-800 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
