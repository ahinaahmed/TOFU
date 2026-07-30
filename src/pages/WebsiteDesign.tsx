import { Link } from 'react-router-dom';
import { Globe, Building2, ShoppingCart, LayoutTemplate, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function WebsiteDesign() {
  const categories = [
    {
      title: "Business Web Design",
      icon: Globe,
      desc: "Tailored brand platforms that showcase services, build credibility, and capture customer interest."
    },
    {
      title: "Corporate Web Design",
      icon: Building2,
      desc: "Robust, high-performance web systems built for large-scale operations and secure communications."
    },
    {
      title: "eCommerce Web Design",
      icon: ShoppingCart,
      desc: "Seamless, high-converting digital storefronts focused on transactions, speed, and conversion."
    },
    {
      title: "CMS Website",
      icon: LayoutTemplate,
      desc: "Dynamic, easily manageable websites backed by secure and customizable administrative systems."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white overflow-hidden"
    >
      {/* Header Banner */}
      <div className="bg-[#0B132B] py-24 text-center relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight"
          >
            Web Design And Development Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-blue-200/80 max-w-3xl mx-auto font-light"
          >
            Powering scalable digital experiences built with precision and speed
          </motion.p>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
            >
              Enterprise Engineering
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Web Design
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              TOFU offers modern web design and deployment services for businesses, corporations, and ambitious individuals.
            </motion.p>
          </div>

          {/* Grid Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ 
                    y: -6,
                    scale: 1.02,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  className="p-8 bg-slate-50 border border-[#E8EEF8] rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)] transition-all duration-300 flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[24px] flex items-center justify-center mb-6 border border-blue-100 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-3">{cat.title}</h3>
                  <p className="text-sm text-slate-500 font-light leading-relaxed">{cat.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="space-y-36">
            {/* Business Web Design */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">PLATFORM</div>
                  <Globe className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Business Web Design Service</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  A website may serve as the portfolio or CV for a company. The website may serve as a resource for possible investors to learn more about your services, your accomplishments to date, and your future ambitions as a company, which can be advantageous for enterprises.
                </p>
                <div className="flex gap-4">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-500/10">
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-md">
                      Contact Us
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Corporate Web Design */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">ENTERPRISE</div>
                  <Building2 className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Corporate Web Design Service</h2>
                <p className="text-slate-600 mb-6 leading-relaxed font-light">
                  In today's digital age, your website is the initial point of contact for customers with your company. A perfect website can make a huge impact on your company's bottom line. Because 95% of a user's first impression is related to web design.
                </p>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  We have extensive experience building scalable corporate websites. Contact us today to tell us more about your company and to begin developing your personalized website!
                </p>
                <div className="flex gap-4">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-500/10">
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-md">
                      Contact Us
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* eCommerce Web Design */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">RETAIL & ECOMMERCE</div>
                  <ShoppingCart className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">eCommerce Web Design Service</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  Are you looking for the best eCommerce website development company? Are you getting tired of traditional business? Do you wish to manage your business online? You've come to the right place. TOFU is one of the best eCommerce website development partners to elevate your brand.
                </p>
                <div className="flex gap-4">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-500/10">
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-md">
                      Contact Us
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
            
            {/* CMS Website */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">MANAGEMENT</div>
                  <LayoutTemplate className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">CMS Website Service</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  Nowadays, CMS-based websites are very popular. We bring the most unique CMS systems. You can develop secure, responsive, dynamic, and mobile-friendly websites with our CMS integrations. Its main feature is that it is super SEO-friendly.
                </p>
                <div className="flex gap-4">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-500/10">
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="inline-flex px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-md">
                      Contact Us
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
