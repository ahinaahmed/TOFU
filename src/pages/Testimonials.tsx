import { Star, Quote, ArrowRight, Video, Play, MessageSquare, Briefcase, ThumbsUp, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Client Testimonials</span>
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
            CLIENT TESTIMONIALS
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight"
          >
            Trusted by Businesses. Proven Through Results.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10"
          >
            The strongest measure of our success is the success of our clients. Discover what businesses say about working with TOFU and how our solutions have helped them achieve meaningful results.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <Link to="/contact" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/25">
              Start Your Project
            </Link>
            <Link to="/contact" className="bg-white border border-gray-300 text-gray-900 font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition shadow-sm hover:shadow-md">
              Contact Our Team
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Client Success Stories</h2>
          </div>

          <div className="space-y-12">
            {[
              {
                industry: "Restaurant Business",
                service: "Website & Google Business Optimization",
                challenge: "Needed a modern website and better Google visibility.",
                solution: "Website + Google Business Optimization.",
                result: "Improved online visibility and generated more customer inquiries.",
                quote: "TOFU helped us completely revamp our online presence. Our table reservations have increased significantly since the new website launched."
              },
              {
                industry: "Retail & E-commerce",
                service: "E-Commerce Website Development",
                challenge: "Struggling with an outdated online store and low conversion rates.",
                solution: "Custom built e-commerce platform with improved UX.",
                result: "40% increase in online sales within the first three months.",
                quote: "The team understood exactly what we needed. The new platform is fast, secure, and incredibly easy for our customers to use."
              },
              {
                industry: "Professional Services",
                service: "Corporate Branding & Web Presence",
                challenge: "Lacked a cohesive brand identity to attract enterprise clients.",
                solution: "Complete brand redesign and corporate website development.",
                result: "Successfully positioned the brand as a premium service provider.",
                quote: "Their strategic approach helped us improve both our digital presence and customer engagement. Highly recommended for any serious business."
              }
            ].map((story, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300 hover:border-blue-100 p-8 lg:p-12 border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-6 text-sm font-bold text-gray-500 uppercase tracking-wider">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                    <span>{story.industry}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">{story.service}</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-2"></span>Challenge</h4>
                      <p className="text-gray-600">{story.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></span>Solution</h4>
                      <p className="text-gray-600">{story.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>Result</h4>
                      <p className="text-gray-600">{story.result}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative">
                  <Quote className="w-12 h-12 text-blue-100 absolute top-4 left-4" />
                  <div className="relative z-10 pt-4">
                    <div className="flex text-yellow-400 mb-4">
                      {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                    </div>
                    <p className="text-lg text-gray-700 italic leading-relaxed mb-6">
                      "{story.quote}"
                    </p>
                    <p className="font-bold text-gray-900">— Business Owner</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Written Testimonials Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">What Our Clients Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "TOFU delivered exactly what our business needed. The process was smooth, communication was excellent, and the final result exceeded our expectations."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— Business Owner</div>
            </div>
            
            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "Their strategic approach helped us improve both our digital presence and customer engagement. They didn't just build a website, they built a business tool."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— Startup Founder</div>
            </div>

            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "Professional, transparent, and reliable from start to finish. We appreciated their honest advice and commitment to our long-term goals."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— Company Director</div>
            </div>

            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "Working with TOFU on our design and UI/UX transformation was an absolute game changer. Their attention to detail and precision is unmatched."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— VP of Product, AeroSpace</div>
            </div>

            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "We wanted a modern, fast, and scalable platform. TOFU delivered exactly that, exceeding all our expectations and driving incredible ROI."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— COO, Lumina</div>
            </div>

            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "A truly professional and brilliant team. The custom dashboard they built for us is fast, secure, and has improved our daily operations massively."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— Director of IT, FinTech Sol</div>
            </div>

            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "Outstanding communication and a very proactive approach. They caught potential issues before they became problems and delivered ahead of schedule."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— Marketing Head, Veloce</div>
            </div>

            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300">
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-4 flex-grow leading-relaxed text-[13px]">
                "The corporate support package has been a lifesaver. TOFU manages our infrastructure effortlessly, allowing us to focus on our core business operations."
              </p>
              <div className="font-bold text-gray-900 border-t border-gray-50 pt-3 text-xs">— CEO, Nexus Group</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Clients Trust TOFU */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Clients Trust TOFU</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Business-First Thinking", desc: "We understand business before recommending technology.", icon: Briefcase },
              { title: "Transparent Communication", desc: "Clear expectations from day one.", icon: MessageSquare },
              { title: "Long-Term Partnership", desc: "Support beyond project completion.", icon: ThumbsUp },
              { title: "Reliable Delivery", desc: "Quality, performance, and professionalism.", icon: CheckCircle }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Become Our Next Success Story?</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Let's discuss your goals and build solutions that create measurable business growth. Every review reflects our commitment to delivering practical solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded hover:bg-gray-100 transition shadow-lg inline-flex items-center">
              Get Free Consultation <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded border border-blue-500 hover:bg-blue-800 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
