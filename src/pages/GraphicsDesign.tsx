import { Link } from 'react-router-dom';
import { Image, Box, Printer, MonitorPlay, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function GraphicsDesign() {
  const categories = [
    { title: "Social Post Design", icon: Image, desc: "High-engaging visuals customized for Facebook, LinkedIn, Instagram, and more." },
    { title: "Social Cover Photo", icon: Image, desc: "Premium, standard brand banners for high-impact social media presences." },
    { title: "Social Media Stories", icon: Image, desc: "Interactive and visual slide designs styled to drive client interactions." },
    { title: "Google Ads Design", icon: MonitorPlay, desc: "Highly professional web banners built to optimize clicks and ad spend." }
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
            className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight"
          >
            Professional Graphics Design Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-blue-200/80 max-w-3xl mx-auto font-light"
          >
            Translating core business values into premium visual masterpieces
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
              Creative Assets
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Graphics Design
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              TOFU offers premium Graphics Design services crafted specifically to boost Digital Marketing conversion rates.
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
            {/* Art And Illustration */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">ART & CREATIVE</div>
                  <Image className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Art And Illustration</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  TOFU is an industry-leading company for custom graphics and brand design. We specialize in art and illustration design, print layouts, identity branding, merchandise styling, signage, and high-impact billboard designs.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Art & Illustration
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Book Cover Design
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Character Design
                  </div>
                </div>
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

            {/* Product And Merchandise */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">BRAND MERCHANDISE</div>
                  <Box className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Product And Merchandise</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  TOFU is your premium strategic partner for physical products and custom corporate merchandise. Through our integrated pipelines, you can easily conceptualize, design, and deliver t-shirts, mugs, packaging, and custom brand bags.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> T-shirt Design
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Cup and Mug Design
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Packaging Design
                  </div>
                </div>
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

            {/* Print Design */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">PRINT MEDIA</div>
                  <Printer className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Print Design</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  With TOFU, you get access to top-tier print materials like premium flyers, posters, corporate postcards, invitations, product catalogs, brochures, sticker sheets, and executive resumes.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Poster Design
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Brochure Design
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Magazine Design
                  </div>
                </div>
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
