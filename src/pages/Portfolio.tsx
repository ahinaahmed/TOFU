import { Briefcase, ArrowRight, ArrowUpRight, BarChart3, Search, Layout, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const categories = [
    "All",
    "Website Solutions",
    "Branding",
    "Google Business",
    "Business Consulting",
    "AI & Automation",
    "UI/UX",
    "Project Management",
    "Corporate Support"
  ];

  const projects = [
    {
      title: "TOFU Corporate Identity",
      client: "Internal Showcase",
      industry: "Digital Agency",
      category: "Branding",
      desc: "A complete brand identity design demonstrating our approach to modern corporate branding, color theory, and typography.",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800",
      slug: "tofu-corporate-identity"
    },
    {
      title: "Enterprise Dashboard Concept",
      client: "Concept Project",
      industry: "SaaS / Technology",
      category: "UI/UX",
      desc: "A data-rich administrative dashboard designed for clarity, usability, and rapid decision-making in enterprise environments.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      slug: "enterprise-dashboard-concept"
    },
    {
      title: "Restaurant Ordering System",
      client: "Concept Project",
      industry: "Hospitality",
      category: "Website Solutions",
      desc: "An intuitive web application allowing seamless online ordering, menu management, and table reservations.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
      slug: "restaurant-ordering-system"
    },
    {
      title: "School Management Portal",
      client: "Concept Project",
      industry: "Education",
      category: "Website Solutions",
      desc: "A centralized platform for managing student records, attendance, grades, and parent-teacher communication.",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800",
      slug: "school-management-portal"
    },
    {
      title: "Real Estate Property Platform",
      client: "Concept Project",
      industry: "Real Estate",
      category: "Website Solutions",
      desc: "A dynamic property listing website with advanced search filters, virtual tours, and agent contact integration.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
      slug: "real-estate-platform"
    },
    {
      title: "Retail E-Commerce Integration",
      client: "Concept Project",
      industry: "Retail",
      category: "Website Solutions",
      desc: "A robust e-commerce storefront integrated with secure payment gateways and inventory management.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800",
      slug: "retail-ecommerce"
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Portfolio</span>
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
            OUR PORTFOLIO
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight"
          >
            Turning Ideas Into Measurable Business Results
          </motion.h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10">
            Explore a selection of projects that demonstrate our expertise in strategy, branding, websites, digital transformation, and technology solutions. Every project reflects our commitment to solving business challenges and delivering measurable value.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#projects" className="bg-blue-600 text-white font-bold px-8 py-4 rounded hover:bg-blue-700 transition shadow-md">
              Explore Projects
            </a>
            <Link to="/contact" className="bg-white border border-gray-300 text-gray-900 font-bold px-8 py-4 rounded hover:bg-gray-50 transition shadow-sm">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section id="projects" className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  filter === cat 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.slug} 
                  className="group bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col hover:border-blue-100"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-200">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full text-gray-800 shadow-sm">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1 leading-tight group-hover:text-blue-600 transition-colors">
                          <Link to={`/portfolio/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-gray-500 font-medium">{project.client} &bull; {project.industry}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                      {project.desc}
                    </p>
                    <Link to={`/portfolio/${project.slug}`} className="inline-flex items-center text-blue-600 font-bold text-sm hover:text-blue-800 transition-colors mt-auto">
                      View Case Study <ArrowUpRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <p className="text-lg">No projects found in this category yet.</p>
              <button onClick={() => setFilter('All')} className="mt-4 text-blue-600 font-semibold hover:underline">View All Projects</button>
            </div>
          )}
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-black text-blue-400 mb-2">50+</div>
              <p className="text-gray-400 font-medium">Projects Completed</p>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-black text-blue-400 mb-2">10+</div>
              <p className="text-gray-400 font-medium">Industries Served</p>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-black text-blue-400 mb-2">95%</div>
              <p className="text-gray-400 font-medium">Client Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-black text-blue-400 mb-2">24/7</div>
              <p className="text-gray-400 font-medium">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Our Portfolio Matters */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Briefcase className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Our Portfolio Matters</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our portfolio represents more than completed projects—it reflects our approach to solving business challenges through strategy, technology, creativity, and innovation. Every solution is designed to create measurable impact and long-term value.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's Create Your Next Success Story</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Whether you're launching a new business, improving an existing brand, or transforming your operations, TOFU is ready to help you achieve your goals.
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
