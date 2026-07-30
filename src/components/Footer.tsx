import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Facebook, Linkedin, Youtube, Pin as Pinterest, Dribbble, 
  Phone, Mail, MapPin, ArrowUp 
} from 'lucide-react';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <motion.footer 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={footerSectionVariants}
      className="bg-[#0B132B] text-slate-300 py-20 pt-24 border-t border-slate-800/60 relative"
      id="app-footer"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          <div className="space-y-6 lg:col-span-2">
            <Link to="/" className="block">
              <img 
                src="https://i.ibb.co.com/20Nwkk0R/Chat-GPT-Image-Jul-30-2026-12-29-10-PM.png" 
                alt="TOFU Logo" 
                referrerPolicy="no-referrer"
                className="h-28 md:h-36 w-auto object-contain transform origin-left"
              />
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm pr-6">
              TOFU is a Business Growth, Digital Transformation & Technology Solutions Company. We bridge the gap between business strategy and digital execution, enabling organizations to innovate, adapt, and grow.
            </p>
            <ul className="space-y-4 text-sm mt-8">
              <li className="flex items-center space-x-3 group cursor-pointer w-fit">
                <div className="w-9 h-9 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center transition-colors group-hover:bg-blue-900/30 group-hover:border-blue-500/30">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <a href="mailto:hellowearetofu@gmail.com" className="hover:text-white transition-colors text-slate-400 font-medium">hellowearetofu@gmail.com</a>
              </li>
              <li className="flex items-center space-x-3 group cursor-pointer w-fit">
                <div className="w-9 h-9 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center transition-colors group-hover:bg-blue-900/30 group-hover:border-blue-500/30 shrink-0">
                  <Phone className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex flex-col space-y-1">
                  <a href="tel:+8801338699948" className="hover:text-white transition-colors text-slate-400 font-medium">+880 1338-699948</a>
                  <a href="tel:+244948479645" className="hover:text-white transition-colors text-slate-400 font-medium">+244 948 479 645</a>
                </div>
              </li>
              <li className="flex items-start space-x-3 group w-fit">
                <div className="w-9 h-9 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-slate-400 font-medium mt-1">234, Mahi Manjil, Kasiani,<br/>Gopalgonj, Bangladesh</span>
              </li>
            </ul>
            <div className="pt-4">
              <div className="flex items-center space-x-3">
                {[
                  { icon: Facebook, href: "#" },
                  { icon: Linkedin, href: "#" },
                  { icon: Youtube, href: "#" },
                  { icon: Pinterest, href: "#" },
                  { icon: Dribbble, href: "#" }
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <motion.a 
                      key={idx}
                      href={social.href} 
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-slate-800/40 hover:bg-blue-950 hover:border hover:border-blue-500/30 text-slate-400 hover:text-blue-400 rounded-full flex items-center justify-center transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 fill-current" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 pb-2 inline-block relative after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-blue-500">Company</h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "About TOFU", to: "/about" },
                { label: "Why Choose TOFU", to: "/why-choose-tofu" },
                { label: "Our Process", to: "/our-process" },
                { label: "Industries", to: "/industries" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Testimonials", to: "/testimonials" },
                { label: "FAQ", to: "/faq" },
                { label: "Contact Us", to: "/contact" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.to} 
                    className="group flex items-center text-slate-400 hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1.5"
                  >
                    <span className="relative py-0.5">
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-bold text-white uppercase tracking-widest mt-8 mb-6 pb-2 inline-block relative after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-blue-500">Legal</h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Privacy Policy", to: "/privacy-policy" },
                { label: "Terms & Conditions", to: "/terms-and-conditions" },
                { label: "Refund Policy", to: "/refund-policy" },
                { label: "Delivery Policy", to: "/delivery-policy" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.to} 
                    className="group flex items-center text-slate-400 hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1.5"
                  >
                    <span className="relative py-0.5">
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 pb-2 inline-block relative after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-blue-500">Solutions</h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Website Solutions", to: "/services/website-solutions" },
                { label: "Branding & Creative", to: "/services/branding-solutions" },
                { label: "Google Business", to: "/solutions/google-business" },
                { label: "Business Consulting", to: "/solutions/business-consulting" },
                { label: "AI & Automation", to: "/solutions/ai-automation" },
                { label: "UI/UX Design", to: "/solutions/ui-ux" },
                { label: "Project Management", to: "/solutions/project-management" },
                { label: "Corporate Support", to: "/solutions/corporate-support" },
                { label: "International Support", to: "/solutions/international-support" },
                { label: "Specialized Solutions", to: "/solutions/specialized" },
                { label: "Service Packages", to: "/solutions/packages" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.to} 
                    className="group flex items-center text-slate-400 hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1.5"
                  >
                    <span className="relative py-0.5">
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 pb-2 inline-block relative after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-blue-500">Resources</h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Insights", to: "/insights" },
                { label: "Case Studies", to: "/case-studies" },
                { label: "Guides", to: "/guides" },
                { label: "Templates", to: "/templates" },
                { label: "Company Profile", to: "/company-profile" },
                { label: "FAQs", to: "/faq" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.to} 
                    className="group flex items-center text-slate-400 hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1.5"
                  >
                    <span className="relative py-0.5">
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
      
      <div className="border-t border-slate-800/80 pt-8 mt-8">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500 gap-4">
          <p>Copyright © 2026 TOFU. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-300 transition-colors">Terms</Link>
            <Link to="/sitemap" className="hover:text-slate-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>

      {/* Floating Back To Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ scale: 1.1, backgroundColor: '#2563EB', boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-blue-600/90 hover:bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm border border-blue-400/20 transition-all"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.footer>
  );
}
