import { Link } from 'react-router-dom';
import { FileText, Megaphone, Image, Video, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function DigitalMarketing() {
  const categories = [
    { title: "Content Marketing", icon: FileText, desc: "High-value articles, copies, and optimization schemas that drive organic traffic." },
    { title: "Social Media Marketing", icon: Megaphone, desc: "Targeted campaigns and profile management systems that build real communities." },
    { title: "Graphics Design", icon: Image, desc: "Bespoke marketing assets, banners, and digital creatives that capture brand voice." },
    { title: "Video Editing & Animation", icon: Video, desc: "High-fidelity explainer videos, ads, and story snippets that engage and convert." }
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
            Powerful Digital Marketing Solutions to Drive Business Growth
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-blue-200/80 max-w-3xl mx-auto font-light"
          >
            Discover the power of digital marketing and take your business to new heights.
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
              Audience Growth
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Digital Marketing
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              TOFU offers end-to-end Digital Marketing services for businesses and individuals looking to scale their digital reach.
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
            {/* Content Marketing Section */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">COPY & OPTIMIZATION</div>
                  <FileText className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Content Marketing</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  Consumers trust brands that help them make better, more informed decisions. TOFU's Content Marketing services can help you achieve your objectives. Partnering with a leading marketing agency, you can boost your leads, revenue, and profitability.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Copywriting
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Article Writing
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> SEO Optimization
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Promotional Content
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

            {/* Social Media Marketing Section */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">OUTREACH & SOCIALS</div>
                  <Megaphone className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Social Media Marketing</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  Consumers trust brands that help them make better, more informed decisions. TOFU offers a variety of services in one location that can help you build your brand and company, including social media cover photos, social media stories, and Google Ads designs.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Business Profile Setup
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Google ad Marketing
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Facebook Marketing
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-medium">
                    <Check className="w-5 h-5 text-blue-600 bg-blue-50 p-1 rounded-full border border-blue-100" /> Youtube Marketing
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
