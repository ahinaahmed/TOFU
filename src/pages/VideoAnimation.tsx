import { Link } from 'react-router-dom';
import { PlayCircle, Video, Film, Youtube, PlaySquare, MonitorPlay, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function VideoAnimation() {
  const items = [
    { icon: PlayCircle, title: "2D Animation" },
    { icon: Video, title: "Explainer Videos" },
    { icon: Film, title: "Product Promo" },
    { icon: PlaySquare, title: "Logo Stings/Animation" },
    { icon: MonitorPlay, title: "Video Editing" },
    { icon: PlayCircle, title: "Social Media Videos" },
    { icon: Video, title: "Corporate Video" },
    { icon: Youtube, title: "Youtube Intro" },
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
            Professional Video And Animation Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-blue-200/80 max-w-3xl mx-auto font-light"
          >
            Powering storytelling with premium visual effects, editing, and animation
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
              Visual Storytelling
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Video And Animation
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              TOFU offers modern video and animation services tailored for high-impact social, corporate, and promotional campaigns.
            </motion.p>
          </div>

          {/* Grid Categories */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-32">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  whileHover={{ 
                    y: -5,
                    scale: 1.03,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  className="p-6 bg-slate-50 border border-[#E8EEF8] rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)] transition-all duration-300 flex flex-col items-center text-center group"
                >
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 border border-blue-100 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                </motion.div>
              );
            })}
          </div>

          <div className="space-y-36">
            {/* 2D Animation */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">2D ENGINE</div>
                  <PlayCircle className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">2D Animation Services</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  2D explanation videos promote brand expansion. TOFU offers clients the best 2D animation services while upholding quality. A brand may reach a large audience and make a big impact with the help of 2D animation.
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

            {/* Explainer Videos */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">EXPLAINERS</div>
                  <Video className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Explainer Videos Services</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  Explainer videos are animated or live videos that explain what you do. TOFU makes animated explainer videos that are engaging and memorable. TOFU has been developing animated explainer video content for marketing purposes.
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

            {/* Product Promo */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">PROMOTIONS</div>
                  <Film className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Product Promo Services</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  Promoting a product is using innovative marketing techniques to target a certain demographic and boost sales. Both the product's launch and its promotion are steps that firms take to increase sales and foster customer loyalty.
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
            
            {/* Logo Stings */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <div className="w-full aspect-video bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 border border-slate-100 rounded-[24px] flex items-center justify-center text-slate-400 font-medium relative overflow-hidden shadow-md">
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-600 border border-blue-50/50">STINGS & INTROS</div>
                  <PlaySquare className="w-16 h-16 text-blue-400" />
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-1/2 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Logo Stings/Animation Services</h2>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  A terrific method to launch your video projects and make an impression on your viewers is by using logo stings. They enhance the professionalism of your work while also letting your viewers know who made the video.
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
