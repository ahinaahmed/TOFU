import { Building2, GraduationCap, Stethoscope, Utensils, ShoppingCart, Home, Briefcase, HardHat, Factory, Landmark, HeartHandshake, Rocket, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Industries() {
  const industries = [
    {
      icon: GraduationCap,
      title: "Education",
      desc: "Helping educational institutions embrace digital transformation.",
      solutions: ["School Website", "College Website", "University Portal", "Student Management System", "Learning Management System", "Online Admission System"]
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      desc: "Modern digital solutions for hospitals, clinics, and healthcare providers.",
      solutions: ["Hospital Website", "Clinic Website", "Appointment System", "Patient Portal", "Hospital Management System", "Branding"]
    },
    {
      icon: Utensils,
      title: "Restaurant & Hospitality",
      desc: "Helping restaurants create exceptional customer experiences online and offline.",
      solutions: ["Restaurant Website", "QR Menu", "Online Ordering", "Booking System", "Social Media Assets", "Google Business"]
    },
    {
      icon: ShoppingCart,
      title: "Retail & E-Commerce",
      desc: "Empowering retailers with modern digital commerce solutions.",
      solutions: ["E-commerce Website", "Inventory Integration", "POS Integration", "Product Branding", "Customer Experience Design"]
    },
    {
      icon: Home,
      title: "Real Estate",
      desc: "Helping property businesses showcase projects and generate qualified leads.",
      solutions: ["Property Website", "CRM Integration", "Booking System", "Lead Management", "Digital Branding"]
    },
    {
      icon: Briefcase,
      title: "Finance & Professional Services",
      desc: "Secure, professional digital solutions for financial organizations.",
      solutions: ["Corporate Website", "Client Portal", "Secure Forms", "Business Branding", "Consulting"]
    },
    {
      icon: HardHat,
      title: "Construction & Engineering",
      desc: "Digital solutions that improve project visibility and business growth.",
      solutions: ["Company Website", "Project Portfolio", "Project Management", "Corporate Branding"]
    },
    {
      icon: Factory,
      title: "Manufacturing",
      desc: "Helping manufacturers modernize operations and strengthen digital presence.",
      solutions: ["ERP Integration", "Factory Website", "Supply Chain Dashboard", "Business Automation"]
    },
    {
      icon: Landmark,
      title: "Government & Public Organizations",
      desc: "Digital platforms designed for transparency, accessibility, and public engagement.",
      solutions: ["Government Portal", "Citizen Services", "Document Management", "Accessibility Compliance"]
    },
    {
      icon: HeartHandshake,
      title: "NGOs & Non-Profit",
      desc: "Helping organizations maximize social impact through digital innovation.",
      solutions: ["Donation Platform", "NGO Website", "Volunteer Management", "Campaign Landing Pages"]
    },
    {
      icon: Rocket,
      title: "Startups",
      desc: "Helping startups launch, grow, and scale with confidence.",
      solutions: ["Brand Identity", "Website", "Landing Pages", "Business Consulting", "MVP Development"]
    }
  ];

  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Industries We Serve</span>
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
            INDUSTRIES WE SERVE
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight"
          >
            Digital Solutions Tailored for Every Industry
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10"
          >
            Every industry has unique challenges, goals, and opportunities. At TOFU, we combine business strategy, technology, and innovation to deliver industry-specific solutions that help organizations improve efficiency, strengthen their digital presence, and achieve sustainable growth.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <a href="#industries" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/25">
              Explore Solutions
            </a>
            <Link to="/contact" className="bg-white border border-gray-300 text-gray-900 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition shadow-sm hover:shadow-xl hover:border-blue-100">
              Get Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Industry Expertise Matters */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Building2 className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Industry Expertise Matters</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Technology alone doesn't solve business problems. Understanding your industry does. Our team develops solutions based on your industry's unique workflows, customer expectations, operational challenges, and growth opportunities—ensuring every solution delivers real business value.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section id="industries" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Industries We Serve</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300 group hover:border-blue-100"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-[24px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <industry.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{industry.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{industry.desc}</p>
                
                <div className="mt-auto pt-6 border-t border-gray-100">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Key Solutions</h4>
                  <ul className="space-y-2">
                    {industry.solutions.map((solution, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/industries/${industry.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="mt-8 inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition text-sm">
                  View {industry.title} Solutions <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Industry Approach */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our Industry Approach</h2>
            <p className="text-lg text-gray-600 mt-4">Regardless of the industry, every project follows the same commitment.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { title: "Discover", desc: "Understanding your business." },
              { title: "Analyze", desc: "Researching your market." },
              { title: "Build", desc: "Creating the right solution." },
              { title: "Optimize", desc: "Improving performance." },
              { title: "Grow", desc: "Supporting long-term success." }
            ].map((step, i) => (
              <div key={i} className="text-center p-6 bg-gray-50 rounded-xl border border-gray-100 relative">
                <div className="text-4xl font-black text-blue-100 mb-4">{i + 1}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
                {i < 4 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-gray-300">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Businesses Choose TOFU */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-12">Why Businesses Across Industries Choose TOFU</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              "Industry-Focused Strategy",
              "Business-First Thinking",
              "Scalable Technology",
              "Long-Term Partnership",
              "End-to-End Solutions",
              "Continuous Support"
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
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Industry Is Unique. Your Digital Strategy Should Be Too.</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Let's discuss your business, understand your challenges, and build a solution designed specifically for your industry.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded hover:bg-gray-100 transition shadow-lg inline-flex items-center">
              Schedule a Consultation <ArrowRight className="w-5 h-5 ml-2" />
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
