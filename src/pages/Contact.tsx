import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out! Our team at TOFU will get back to you shortly.");
  };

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
            Contact With TOFU
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-blue-200/80 max-w-3xl mx-auto font-light"
          >
            Let's build something remarkable together. Get in touch with our team of specialists.
          </motion.p>
        </div>
      </div>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Side: Elegant Card Panel */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="bg-[#0B132B] text-white p-10 md:p-12 rounded-3xl shadow-xl relative overflow-hidden group">
                <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-blue-500/10 blur-[60px] rounded-full pointer-events-none"></div>
                
                <p className="text-blue-400 font-extrabold uppercase tracking-widest text-xs mb-3">GET IN TOUCH</p>
                <h3 className="text-2xl md:text-3xl font-extrabold mb-6 tracking-tight text-white">Let's Discuss Your Growth Goals</h3>
                <p className="text-slate-300 font-light leading-relaxed mb-10 text-sm">
                  Whether you have an idea for a custom software solution, are looking to overhaul your brand, or want to scale conversions, our consulting team at TOFU is ready to guide your strategy.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 border border-white/10 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Call Us</div>
                      <div className="font-bold text-white text-sm">+880 1338-699948<br/>+244 948 479 645</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 border border-white/10 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Us</div>
                      <div className="font-bold text-white text-sm">hellowearetofu@gmail.com</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 border border-white/10 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Visit Us</div>
                      <div className="font-bold text-white text-sm">234, Mahi Manjil, Kasiani,<br/>Gopalgonj, Bangladesh</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side: High-fidelity contact form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 w-full"
            >
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] border border-[#E8EEF8]">
                <div className="text-center mb-10">
                  <p className="text-blue-600 font-extrabold uppercase tracking-widest text-xs mb-3">LEAVE A MESSAGE</p>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Get In Touch Now</h2>
                  <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition duration-200" 
                        required 
                      />
                    </div>
                    <div>
                      <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition duration-200" 
                        required 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <input 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition duration-200" 
                        required 
                      />
                    </div>
                    <div>
                      <input 
                        type="text" 
                        placeholder="Subject" 
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition duration-200" 
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <textarea 
                      placeholder="Your Message..." 
                      rows={4} 
                      className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm font-medium transition duration-200 resize-none" 
                      required
                    ></textarea>
                  </div>
                  
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <button 
                      type="submit" 
                      className="w-full py-4 bg-blue-600 text-white font-extrabold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/10 uppercase tracking-widest text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </motion.div>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-extrabold uppercase tracking-widest text-xs mb-3">GLOBAL PRESENCE</p>
            <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Our Contact <span className="text-blue-600">Details</span></h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-lg mx-auto">
            {[
              {
                region: "Headquarters",
                address: "234, Mahi Manjil, Kasiani, Gopalgonj, Bangladesh",
                phone: "+880 1338-699948, +244 948 479 645",
                email: "hellowearetofu@gmail.com"
              }
            ].map((loc, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.04)"
                }}
                className="bg-slate-50 p-8 rounded-[24px] border border-[#E8EEF8] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)] transition-all duration-300 text-center"
              >
                <h3 className="text-xl font-extrabold text-slate-900 mb-6">{loc.region}</h3>
                <div className="space-y-4 text-slate-500 font-light text-sm">
                  <div className="flex justify-center items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" /> 
                    <span className="text-justify md:text-center leading-relaxed">{loc.address}</span>
                  </div>
                  <div className="flex justify-center items-center gap-2.5">
                    <Phone className="w-5 h-5 text-blue-600 shrink-0" /> 
                    <span>{loc.phone}</span>
                  </div>
                  <div className="flex justify-center items-center gap-2.5">
                    <Mail className="w-5 h-5 text-blue-600 shrink-0" /> 
                    <a href={`mailto:${loc.email}`} className="hover:text-blue-600 transition duration-200">{loc.email}</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
