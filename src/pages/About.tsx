import { Target, Lightbulb, Shield, Users, Trophy, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    { icon: Lightbulb, title: "Innovation", desc: "We continuously explore better ideas, smarter technologies, and modern solutions." },
    { icon: Shield, title: "Integrity", desc: "We build trust through honesty, transparency, and ethical business practices." },
    { icon: Trophy, title: "Excellence", desc: "We pursue quality in every project, every solution, and every client relationship." },
    { icon: Users, title: "Collaboration", desc: "We believe the best results come from working together as trusted partners." },
    { icon: Target, title: "Customer Success", desc: "Our success is measured by the success and growth of our clients." },
    { icon: TrendingUp, title: "Continuous Improvement", desc: "We never stop learning, improving, and adapting to new challenges." },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="font-sans text-slate-800 bg-white"
    >
      {/* Hero Section */}
      <section className="bg-[#0B132B] py-24 text-center relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-400 font-extrabold uppercase tracking-widest text-xs mb-3"
          >
            About TOFU
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight"
          >
            Business Growth, Digital Transformation & Technology Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-blue-200/80 leading-relaxed font-light"
          >
            TOFU is a business growth and digital solutions company dedicated to helping organizations build stronger brands, smarter systems, and scalable digital experiences. By combining business strategy, technology, design, AI, automation, and consulting, we deliver practical solutions that drive measurable business growth and long-term success.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-8 tracking-tight"
          >
            Our Story
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="prose prose-lg text-slate-600 leading-relaxed font-light space-y-6"
          >
            <p className="text-justify">
              Every successful business begins with an idea—but turning that idea into sustainable growth requires the right strategy, technology, and execution. TOFU was founded with a simple belief: businesses deserve a trusted partner that understands both business challenges and digital opportunities.
            </p>
            <p className="text-justify">
              Instead of offering isolated services, we provide integrated solutions that help organizations build stronger foundations, embrace innovation, and grow with confidence. Today, TOFU continues to support businesses by delivering practical, scalable, and future-ready digital solutions designed for long-term success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-3xl shadow-[0_15px_40px_-20px_rgba(0,0,0,0.03)] border border-[#E8EEF8]"
            >
              <h3 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-blue-600" /> Our Mission
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm font-light text-justify">
                Our mission is to empower businesses with innovative digital solutions, strategic consulting, and modern technologies that improve efficiency, strengthen brands, and create sustainable growth.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-3xl shadow-[0_15px_40px_-20px_rgba(0,0,0,0.03)] border border-[#E8EEF8]"
            >
              <h3 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                <Lightbulb className="w-6 h-6 text-blue-600" /> Our Vision
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm font-light text-justify">
                Our vision is to become a globally trusted business growth and digital solutions company, recognized for transforming ideas into impactful digital experiences and helping organizations thrive through innovation, technology, and long-term partnerships.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Our Core Values</h2>
            <p className="text-slate-500 font-light">
              The principles that guide everything we do.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                className="bg-slate-50 p-8 rounded-[24px] border border-[#E8EEF8] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)] transition-all duration-300 flex flex-col items-start text-left"
              >
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-3">{v.title}</h3>
                <p className="text-slate-500 leading-relaxed font-light text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why TOFU Exists */}
      <section className="py-24 bg-[#0B132B] text-white relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-8 tracking-tight">Why TOFU Exists</h2>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 font-light">
            We believe technology should simplify business, not complicate it. TOFU exists to bridge the gap between business strategy and digital execution, enabling organizations to innovate, adapt, and grow in an ever-changing world.
          </p>
          <div className="inline-block border border-blue-500/20 rounded-[24px] p-8 bg-blue-900/40 backdrop-blur-sm">
            <p className="text-xl md:text-2xl font-bold tracking-tight text-blue-200">
              Helping Businesses Grow Smarter Through Strategy, Technology & Innovation.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
