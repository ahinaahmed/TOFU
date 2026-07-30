import { Link } from 'react-router-dom';
import { Mail, Phone, Facebook, Linkedin, Youtube, Pin as Pinterest, Dribbble, AlignJustify, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="w-full sticky top-0 z-50 bg-[#FEFFFF] border-b border-slate-200 py-3 shadow-sm">
      {/* Main Navigation Bar */}
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between relative"
        >
          <Link to="/" className="text-2xl font-bold text-blue-800 flex items-center shrink-0" onClick={() => { setIsMenuOpen(false); setOpenDropdown(null); }}>
            {/* Logo Image */}
            <img 
              src="https://i.ibb.co.com/nq4kwc4p/Chat-GPT-Image-Jul-30-2026-12-26-23-PM.png" 
              alt="TOFU Logo" 
              referrerPolicy="no-referrer"
              className="h-16 lg:h-20 w-auto object-contain"
            />
          </Link>

          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-blue-600 transition duration-200 rounded-lg hover:bg-slate-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <AlignJustify className="w-6 h-6" />
          </button>

          <div className={`lg:flex items-center lg:space-x-8 ${isMenuOpen ? 'absolute top-full left-0 right-0 bg-white p-6 flex-col items-start space-y-4 lg:space-y-0 shadow-2xl border border-slate-100 rounded-2xl mt-4 max-h-[80vh] overflow-y-auto z-50' : 'hidden'}`}>
            <Link 
              to="/" 
              className="relative font-bold text-slate-800 hover:text-blue-600 transition duration-300 block lg:inline-block w-full lg:w-auto py-2 group" 
              onClick={() => { setIsMenuOpen(false); setOpenDropdown(null); }}
            >
              <span>Home</span>
              <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full ease-out"></span>
            </Link>
            
            {/* Company Dropdown */}
            <div className="relative w-full lg:w-auto">
              <button 
                className="flex items-center font-bold text-slate-800 hover:text-blue-600 transition duration-300 w-full lg:w-auto justify-between lg:justify-start py-2 group relative"
                onClick={() => setOpenDropdown(openDropdown === 'company' ? null : 'company')}
              >
                <span>Company</span>
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-300 ${openDropdown === 'company' ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full ease-out"></span>
              </button>
              
              {openDropdown === 'company' && (
                <div 
                  className="lg:absolute left-0 mt-2 lg:w-56 bg-white lg:rounded-xl lg:shadow-2xl lg:border border-slate-100 p-2 z-50 flex flex-col gap-1 w-full"
                  onClick={() => { setOpenDropdown(null); setIsMenuOpen(false); }}
                >
                  <Link to="/about" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">About TOFU</Link>
                  <Link to="/why-choose-tofu" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Why Choose TOFU</Link>
                  <Link to="/our-process" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Our Process</Link>
                  <Link to="/industries" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Industries</Link>
                  <Link to="/portfolio" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Portfolio</Link>
                  <Link to="/testimonials" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Testimonials</Link>
                  <Link to="/faq" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">FAQ</Link>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div className="relative w-full lg:w-auto">
              <button 
                className="flex items-center font-bold text-slate-800 hover:text-blue-600 transition duration-300 w-full lg:w-auto justify-between lg:justify-start py-2 group relative"
                onClick={() => setOpenDropdown(openDropdown === 'solutions' ? null : 'solutions')}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-300 ${openDropdown === 'solutions' ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full ease-out"></span>
              </button>
              
              {openDropdown === 'solutions' && (
                <div 
                  className="lg:absolute left-1/2 lg:-translate-x-1/2 mt-2 lg:w-[640px] bg-white lg:rounded-2xl lg:shadow-2xl lg:border border-slate-100 p-6 z-50 w-full grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-2"
                  onClick={() => { setOpenDropdown(null); setIsMenuOpen(false); }}
                >
                  <Link to="/services/website-solutions" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Website Solutions</Link>
                  <Link to="/services/branding-solutions" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Branding & Creative</Link>
                  <Link to="/solutions/google-business" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Google Business</Link>
                  <Link to="/solutions/business-consulting" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Business Consulting</Link>
                  <Link to="/solutions/ai-automation" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">AI & Automation</Link>
                  <Link to="/solutions/ui-ux" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">UI/UX Design</Link>
                  <Link to="/solutions/project-management" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Project Management</Link>
                  <Link to="/solutions/corporate-support" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Corporate Support</Link>
                  <Link to="/solutions/international-support" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">International Support</Link>
                  <Link to="/solutions/specialized" className="block p-2.5 rounded-xl hover:bg-blue-50/50 text-slate-700 hover:text-blue-700 transition font-bold text-sm">Specialized Solutions</Link>
                  <Link to="/solutions/packages" className="col-span-full block p-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 text-center transition font-bold text-sm mt-2">View Service Packages</Link>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative w-full lg:w-auto">
              <button 
                className="flex items-center font-bold text-slate-800 hover:text-blue-600 transition duration-300 w-full lg:w-auto justify-between lg:justify-start py-2 group relative"
                onClick={() => setOpenDropdown(openDropdown === 'resources' ? null : 'resources')}
              >
                <span>Resources</span>
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-300 ${openDropdown === 'resources' ? 'rotate-180' : ''}`} />
                <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full ease-out"></span>
              </button>
              
              {openDropdown === 'resources' && (
                <div 
                  className="lg:absolute left-0 mt-2 lg:w-56 bg-white lg:rounded-xl lg:shadow-2xl lg:border border-slate-100 p-2 z-50 flex flex-col gap-1 w-full"
                  onClick={() => { setOpenDropdown(null); setIsMenuOpen(false); }}
                >
                  <Link to="/insights" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Insights</Link>
                  <Link to="/case-studies" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Case Studies</Link>
                  <Link to="/guides" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Guides</Link>
                  <Link to="/templates" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Templates</Link>
                  <Link to="/company-profile" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">Company Profile</Link>
                  <Link to="/faq" className="block p-2.5 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition font-semibold text-sm">FAQs</Link>
                </div>
              )}
            </div>

            <Link 
              to="/contact" 
              className="relative font-bold text-slate-800 hover:text-blue-600 transition duration-300 block lg:inline-block w-full lg:w-auto py-2 group" 
              onClick={() => { setIsMenuOpen(false); setOpenDropdown(null); }}
            >
              <span>Contact</span>
              <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full ease-out"></span>
            </Link>
          </div>

          {/* Elegant Pulsing Navbar CTA Button */}
          <motion.div
            animate={{
              scale: [1, 1.02, 1],
              boxShadow: [
                "0 0 0 0px rgba(37, 99, 235, 0)",
                "0 0 0 6px rgba(37, 99, 235, 0.12)",
                "0 0 0 0px rgba(37, 99, 235, 0)"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 6,
              ease: "easeInOut"
            }}
            className="hidden lg:block shrink-0"
          >
            <Link 
              to="/contact" 
              className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-all duration-300 shadow-md shadow-blue-600/10 hover:shadow-blue-600/20 block"
            >
              Get Free Consultation
            </Link>
          </motion.div>
        </motion.nav>
      </div>
    </header>
  );
}
