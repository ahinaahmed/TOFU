import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle, Globe, PenTool, MapPin, Briefcase, Bot, Layout, ArrowRight, ArrowLeft,
  Target, Layers, MessageCircle, TrendingUp, Headphones, Handshake, Star, Quote,
  GraduationCap, HeartPulse, Utensils, ShoppingBag, Home as HomeIcon, DollarSign, HardHat, Hotel, ChevronDown, ChevronUp, Mail, Phone
} from 'lucide-react';


export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized position relative to center (-1 to 1)
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      title: "Apex Analytics Platform",
      category: "Web Development",
      tags: ["React", "Data Visualization", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      desc: "A custom real-time financial tracking dashboard for a global fintech disruptor."
    },
    {
      title: "Vanguard Brand Identity",
      category: "Branding",
      tags: ["Strategy", "Creative Direction", "Logo Design"],
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      desc: "Complete rebranding and core product styling for an enterprise supply chain leader."
    },
    {
      title: "Novus Automation Hub",
      category: "AI & Automation",
      tags: ["Python", "OpenAI API", "Workflow Automation"],
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
      desc: "AI-driven customer operations engine saving 150+ operational hours per week."
    }
  ];

  const testimonials = [
    { 
      name: "Sarah Jenkins", 
      role: "CEO",
      company: "TechFlow", 
      text: "TOFU completely transformed our digital presence. Their strategic approach and flawless execution helped us double our online conversions in just 3 months.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
      logo: "TechFlow"
    },
    { 
      name: "Michael Chang", 
      role: "Founder",
      company: "GrowthStack", 
      text: "The team at TOFU is exceptional. They don't just build websites; they build comprehensive growth engines. Highly recommended for any ambitious startup.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
      logo: "GrowthStack"
    },
    { 
      name: "Elena Rodriguez", 
      role: "Marketing Director",
      company: "Nexus", 
      text: "Transparent communication, on-time delivery, and stunning design work. TOFU is by far the best digital agency we have ever worked with.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80",
      logo: "Nexus"
    },
    {
      name: "David Kross",
      role: "VP of Product",
      company: "AeroSpace",
      text: "Working with TOFU on our design and UI/UX transformation was an absolute game changer. Their attention to detail and precision is unmatched.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
      logo: "AeroSpace"
    },
    {
      name: "Sophia Lee",
      role: "COO",
      company: "Lumina",
      text: "We wanted a modern, fast, and scalable platform. TOFU delivered exactly that, exceeding all our expectations and driving incredible ROI.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&h=120&q=80",
      logo: "Lumina"
    },
    {
      name: "James Carter",
      role: "Director of IT",
      company: "FinTech Sol",
      text: "A truly professional and brilliant team. The custom dashboard they built for us is fast, secure, and has improved our daily operations massively.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&h=120&q=80",
      logo: "FinTech Sol"
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  const faqs = [
    { q: "How long does a website project take?", a: "The timeline varies depending on the complexity of the project, but typically ranges from 4 to 8 weeks." },
    { q: "Do you provide ongoing support?", a: "Yes, we offer ongoing maintenance and support packages to ensure your digital solutions remain up-to-date and secure." },
    { q: "Can you redesign an existing website?", a: "Absolutely. We can revamp your existing website to improve its design, performance, and overall user experience." },
    { q: "Do you develop custom software?", a: "Yes, our team is equipped to build custom software solutions tailored specifically to your unique business requirements." },
    { q: "How do I get started?", a: "Simply reach out to us via our contact form or book a discovery call. We'll discuss your goals and propose a tailored strategy." },
    { q: "Do you work with international clients?", a: "Yes, we partner with businesses globally to deliver top-notch digital solutions regardless of your location." },
  ];

  // Enterprise Solution card animations
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const whyTofuContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const whyTofuCardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: { type: "spring", stiffness: 300, damping: 22 }
    }
  };

  return (
    <div className="font-sans text-gray-900 overflow-x-hidden">
      {/* 2. Hero Section */}
      <section 
        className="pt-4 pb-24 lg:pt-8 lg:pb-36 relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co.com/Y7NcP9Kp/Chat-GPT-Image-Jul-30-2026-03-10-10-PM.png')" }}
      >
        {/* Subtle light overlay to ensure text remains legible */}
        <div className="absolute inset-0 bg-white/70 pointer-events-none z-0"></div>

        {/* Breathing ambient blue gradients */}
        <motion.div 
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-400/10 to-indigo-300/5 blur-[120px] rounded-full pointer-events-none"
        ></motion.div>
        <motion.div 
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/20 blur-[100px] rounded-full pointer-events-none"
        ></motion.div>
        
        {/* Minimal dotted grid pattern */}
        <div className="absolute top-12 left-12 w-32 h-32 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none"></div>
        <div className="absolute bottom-12 right-1/2 w-24 h-24 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none hidden lg:block"></div>

        {/* Thin circular line graphics & light geometric decorations */}
        <div className="absolute top-[10%] right-[40%] w-72 h-72 border border-slate-200/50 rounded-full pointer-events-none hidden lg:block"></div>
        <div className="absolute top-[8%] right-[42%] w-[320px] h-[320px] border border-dashed border-slate-200/40 rounded-full pointer-events-none hidden lg:block"></div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Side: Copywriting & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Large bold headline (Fade Up, Y:40 -> 0, Duration 0.8s) */}
              <motion.h1 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-4"
              >
                Solving Business Problems Through <br />
                <span className="text-blue-600">Strategy, Technology & Innovation</span>
              </motion.h1>

              {/* Sub-tagline H2 */}
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mb-8"
              >
                Digital Transformation & Technology Solutions
              </motion.h2>

              {/* Description (Fade Up, Delay 0.35s) */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg text-slate-600 mb-10 leading-relaxed max-w-2xl font-light"
              >
                TOFU is more than a digital agency—we are a business growth and digital solutions partner committed to helping organizations succeed in an increasingly digital world. We work with startups, SMEs, and enterprises to solve business challenges through strategy, technology, design, automation, and innovation.
              </motion.p>

              {/* Two CTA Buttons (Staggered load, Delay 0.45s, hover and press springs) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto"
              >
                <Link to="/contact" className="shrink-0 flex w-full sm:w-auto group">
                  <motion.div 
                    initial="initial"
                    whileHover="hover"
                    whileTap={{ scale: 0.97 }}
                    variants={{
                      initial: { y: 0, backgroundColor: "#2563eb", boxShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.1), 0 4px 6px -2px rgba(37, 99, 235, 0.05)" },
                      hover: { y: -2, backgroundColor: "#1d4ed8", boxShadow: "0 20px 25px -5px rgba(37, 99, 235, 0.25), 0 8px 10px -6px rgba(37, 99, 235, 0.25)" }
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="text-white text-center px-8 py-4 rounded-xl font-bold tracking-wide text-base w-full flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Get Free Consultation</span>
                    <motion.span
                      variants={{
                        initial: { x: 0 },
                        hover: { x: 4 }
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    >
                      <ArrowRight className="w-5 h-5 shrink-0" />
                    </motion.span>
                  </motion.div>
                </Link>

                <motion.a 
                  href="#services" 
                  initial="initial"
                  whileHover="hover"
                  whileTap={{ scale: 0.97 }}
                  variants={{
                    initial: { borderColor: "#e2e8f0", backgroundColor: "#ffffff" },
                    hover: { borderColor: "#2563eb", backgroundColor: "#f0f6ff" }
                  }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border text-slate-800 text-center px-8 py-4 rounded-xl font-bold shadow-sm tracking-wide text-base shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Solutions</span>
                  <motion.span
                    variants={{
                      initial: { x: 0 },
                      hover: { x: 4 }
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <ArrowRight className="w-5 h-5 text-blue-600 shrink-0" />
                  </motion.span>
                </motion.a>
              </motion.div>

              {/* Three Feature Badges / Trust Indicators (Staggered load) */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8 text-sm font-semibold text-slate-700">
                {[
                  { text: "Strategic Approach", delay: 0.55 },
                  { text: "Enterprise-Grade Tech", delay: 0.65 },
                  { text: "Measurable Growth", delay: 0.75 },
                ].map((badge, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: badge.delay, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-2.5 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-100 hover:bg-white transition-all duration-300"
                  >
                    <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{badge.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Side: Asymmetric Curved Image (Scale/Opacity Load + Cursor Parallax) & Continuous Floating Stats Cards */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-lg lg:max-w-none">
                {/* Visual Accent behind the image */}
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] rounded-tr-[8rem] rounded-bl-[8rem] blur-xl opacity-10 pointer-events-none"></div>

                {/* Premium Asymmetric Organic Curved Image Container (Scale 0.96 -> 1, Opacity 0 -> 1, Duration 1s) */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: mousePosition.x * 4,
                    y: mousePosition.y * 4
                  }}
                  transition={{ 
                    opacity: { duration: 1, ease: "easeOut" },
                    scale: { duration: 1, ease: "easeOut" },
                    x: { type: "spring", stiffness: 80, damping: 20 },
                    y: { type: "spring", stiffness: 80, damping: 20 }
                  }}
                  className="relative bg-slate-100 rounded-[2rem] rounded-tr-[7rem] rounded-bl-[7rem] overflow-hidden aspect-[4/3] shadow-2xl border border-slate-100/50 group"
                >
                  <img 
                    src="https://i.ibb.co.com/NMm78Y0/Chat-GPT-Image-Jul-30-2026-12-37-21-PM.png" 
                    alt="Enterprise Business Collaboration and Strategy Room" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
                </motion.div>

                {/* Overlapping small visual geometric element */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center shadow-lg pointer-events-none hidden sm:flex">
                  <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping"></div>
                </div>

                {/* Spaced Floating Glassmorphism Statistics Cards overlapping bottom of image (Moves opposingly to mouse for deep 3D effect!) */}
                <motion.div 
                  style={{ 
                    x: mousePosition.x * -8, 
                    y: mousePosition.y * -8 
                  }}
                  transition={{ type: "spring", stiffness: 80, damping: 22 }}
                  className="grid grid-cols-2 gap-4 -mt-16 sm:-mt-24 lg:-mt-28 relative z-20 px-4 sm:px-8 w-full"
                >
                  {[
                    { label: "120+", desc: "Projects Completed", icon: Briefcase, color: "text-blue-600 bg-blue-50/50 border-blue-100/50" },
                    { label: "98%", desc: "Client Satisfaction", icon: CheckCircle, color: "text-blue-600 bg-blue-50/50 border-blue-100/50" },
                    { label: "15+", desc: "Industries Served", icon: Globe, color: "text-blue-600 bg-blue-50/50 border-blue-100/50" },
                    { label: "24/7", desc: "Support Available", icon: Headphones, color: "text-blue-600 bg-blue-50/50 border-blue-100/50" },
                  ].map((stat, i) => {
                    const Icon = stat.icon;
                    const floatDelay = i * 0.4;
                    return (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: floatDelay
                        }}
                        whileHover={{ 
                          scale: 1.04, 
                          borderColor: "rgba(37, 99, 235, 0.4)",
                          boxShadow: "0 25px 30px -5px rgba(37, 99, 235, 0.12), 0 10px 15px -3px rgba(37, 99, 235, 0.05)"
                        }}
                        className="bg-white/90 backdrop-blur-lg border border-slate-200/60 p-4 rounded-[24px] shadow-lg transition-all duration-300 flex items-center gap-3 group cursor-default"
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 ${stat.color}`}>
                          <Icon className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-none mb-0.5">{stat.label}</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">{stat.desc}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Services Overview with Premium Abstract Geometry Background */}
      <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Soft blue ambient gradient glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-transparent to-blue-50/20 pointer-events-none"></div>
        
        {/* Fine premium dot grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-70 pointer-events-none"></div>

        {/* Minimal thin geometrical decorations */}
        <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] border border-blue-100/40 rounded-full pointer-events-none hidden lg:block"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] border border-dashed border-blue-100/30 rounded-full pointer-events-none hidden lg:block"></div>
        <div className="absolute top-[15%] right-[10%] w-12 h-12 bg-blue-100/20 rounded-[24px] rotate-12 pointer-events-none"></div>
        <div className="absolute bottom-[25%] left-[8%] w-16 h-16 bg-indigo-50/30 border border-indigo-100/50 rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
            >
              OUR SOLUTIONS
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Comprehensive Enterprise Solutions
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              From strategy and branding to complex web applications, AI, automation, and global business consulting—TOFU delivers end-to-end solutions to accelerate your growth.
            </motion.p>
          </div>

          {/* Premium Enterprise Solution Cards Layout with Scroll-Stagger Trigger */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Globe, title: "Website Solutions", path: "/services/website-solutions", desc: "Modern websites and web applications designed to strengthen your online presence, improve customer experience, and drive measurable business growth." },
              { icon: PenTool, title: "Branding & Creative", path: "/services/branding-solutions", desc: "Build a memorable brand that communicates trust, professionalism, and long-term value through strategic design and visual identity." },
              { icon: MapPin, title: "Google Business", path: "/solutions/google-business", desc: "Increase your visibility on Google Search and Maps while building trust with potential customers through optimized local business presence." },
              { icon: Briefcase, title: "Business Consulting", path: "/solutions/business-consulting", desc: "Strategic consulting services that help organizations improve operations, identify opportunities, and achieve sustainable business growth." },
              { icon: Bot, title: "AI & Automation", path: "/solutions/ai-automation", desc: "Intelligent automation solutions that reduce manual work, improve efficiency, and accelerate digital transformation." },
              { icon: Layout, title: "UI/UX Design", path: "/solutions/ui-ux", desc: "Human-centered digital experiences that combine usability, aesthetics, and business objectives." },
              { icon: Target, title: "Project Management", path: "/solutions/project-management", desc: "Structured project planning and management systems that improve collaboration, visibility, and delivery success." },
              { icon: Layers, title: "Corporate Support", path: "/solutions/corporate-support", desc: "Professional corporate materials and operational support that strengthen communication and business efficiency." },
              { icon: Handshake, title: "International Support", path: "/solutions/international-support", desc: "Helping businesses expand globally through strategic support, communication, and international collaboration." },
              { icon: HardHat, title: "Specialized Solutions", path: "/solutions/specialized", desc: "Tailored technology solutions built to address unique business challenges across industries, including CRM and custom software." },
              { icon: ShoppingBag, title: "Service Packages", path: "/solutions/packages", desc: "Flexible service bundles tailored for startups, growing businesses, and enterprise organizations." },
            ].map((s, i) => (
              <motion.div 
                key={i} 
                variants={cardVariants}
                whileHover="hover"
                className="bg-white/95 backdrop-blur-md border border-slate-100 hover:border-blue-500/30 p-8 rounded-[24px] shadow-sm hover:shadow-2xl flex flex-col items-start text-left relative overflow-hidden group/card transition-shadow duration-500 min-h-[350px]"
              >
                {/* Subtle blue gradient hover background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover/card:from-blue-50/30 group-hover/card:to-indigo-50/20 transition-all duration-500 -z-10" />

                {/* 20px rounded icon container with soft white background and subtle gradient */}
                <div className="w-16 h-16 bg-white rounded-[20px] shadow-sm group-hover/card:shadow-md flex items-center justify-center mb-8 shrink-0 border border-slate-100/80 bg-gradient-to-br from-white to-slate-50/40 transition-all duration-300 relative">
                  {/* Subtle inner blue glow */}
                  <div className="absolute inset-0 bg-blue-500/0 group-hover/card:bg-blue-500/10 rounded-[20px] transition-all duration-500 blur-md -z-10" />
                  
                  {/* Icon rotation and scale on card hover */}
                  <motion.div
                    variants={{
                      hover: { rotate: 5, scale: 1.1 }
                    }}
                    transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  >
                    <s.icon className="w-8 h-8 text-blue-600 transition-colors" />
                  </motion.div>
                </div>

                {/* Larger Premium Title */}
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3 tracking-tight group-hover/card:text-blue-700 transition-colors duration-300">
                  {s.title}
                </h3>

                {/* Professional Description */}
                <p className="text-slate-600 leading-relaxed text-sm font-light mb-8 flex-grow">
                  {s.desc}
                </p>

                {/* Pill-shaped Learn More with interactive sliding arrow and left-to-right underline effect */}
                <Link 
                  to={s.path} 
                  className="inline-flex items-center gap-2 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 text-blue-600 hover:text-blue-700 text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 mt-auto group/btn shadow-xs hover:shadow-md relative overflow-hidden"
                >
                  <span className="relative">
                    Learn More
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover/btn:w-full"></span>
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. CTA Banner */}
      <section className="bg-blue-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Let's discuss your goals and discover the right digital strategy to help your business grow with confidence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-4 rounded font-bold hover:bg-gray-50 transition w-full sm:w-auto">
              Get Free Consultation
            </Link>
            <Link to="/contact" className="bg-blue-800 border border-blue-700 text-white px-8 py-4 rounded font-bold hover:bg-blue-700 transition w-full sm:w-auto">
              Book Discovery Call
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why TOFU */}
      <section id="why-tofu" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
            >
              WHY TOFU
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Why Businesses Choose TOFU
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              We don't just deliver digital services—we build long-term partnerships focused on measurable business growth, innovation, and lasting success.
            </motion.p>
          </div>

          <motion.div 
            variants={whyTofuContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Target, title: "Business-First Approach", desc: "Every solution begins with your business goals, ensuring technology delivers measurable value." },
              { icon: Layers, title: "End-to-End Solutions", desc: "From strategy to execution, we provide everything your business needs under one trusted partner." },
              { icon: MessageCircle, title: "Transparent Communication", desc: "Stay informed throughout every stage with clear updates, honest timelines, and complete transparency." },
              { icon: TrendingUp, title: "Scalable Technology", desc: "Build future-ready digital solutions that grow alongside your business." },
              { icon: Headphones, title: "Dedicated Support", desc: "Our team remains committed even after project delivery, ensuring ongoing success and continuous improvement." },
              { icon: Handshake, title: "Long-Term Partnership", desc: "We focus on building lasting relationships that support your business as it evolves and expands." },
            ].map((f, i) => (
              <motion.div 
                key={i} 
                variants={whyTofuCardVariants}
                whileHover="hover"
                className="border border-[#E8EEF8] hover:border-blue-600 p-10 rounded-[20px] shadow-[0_12px_40px_-15px_rgba(0,0,0,0.03),_0_2px_4px_-1px_rgba(0,0,0,0.01)] hover:shadow-[0_30px_60px_-15px_rgba(37,99,235,0.12),_0_10px_30px_-10px_rgba(37,99,235,0.04)] flex flex-col items-start text-left relative overflow-hidden group/card min-h-[460px] cursor-pointer transition-[border-color,box-shadow] duration-300 ease-out z-10"
              >
                <Link to="/why-choose-us" className="flex flex-col flex-grow w-full h-full items-start">
                  {/* Base soft white background with subtle light blue gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F8FAFF] -z-20" />
                  
                  {/* Elegant fade-in solid light blue background on hover */}
                  <div className="absolute inset-0 bg-[#F3F7FF] opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 -z-10" />

                  {/* 20px rounded icon container with soft white background and subtle gradient */}
                  <div className="w-20 h-20 bg-white rounded-[20px] shadow-sm group-hover/card:shadow-md flex items-center justify-center mb-8 shrink-0 border border-[#E8EEF8] bg-gradient-to-br from-white to-[#F4F8FF]/50 transition-all duration-300 relative">
                    <div className="absolute inset-0 bg-blue-500/0 group-hover/card:bg-blue-500/5 rounded-[20px] transition-all duration-500 blur-md -z-10" />
                    
                    {/* Icon rotation and scale on card hover */}
                    <motion.div
                      variants={{
                        hover: { rotate: 5, scale: 1.1 }
                      }}
                      transition={{ type: "spring", stiffness: 350, damping: 15 }}
                    >
                      <f.icon className="w-9 h-9 text-blue-600" />
                    </motion.div>
                  </div>

                  {/* Larger Premium Title */}
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-4 tracking-tight group-hover/card:text-blue-700 transition-colors duration-300 leading-snug">
                    {f.title}
                  </h3>

                  {/* Professional Description */}
                  <p className="text-slate-600 leading-relaxed text-[15px] font-normal mb-8 flex-grow">
                    {f.desc}
                  </p>

                  {/* Pill-shaped Learn More with interactive sliding arrow and left-to-right underline effect */}
                  <div 
                    className="inline-flex items-center gap-2 bg-slate-50 border border-slate-100 text-blue-600 text-sm font-bold px-5 py-2.5 rounded-full mt-auto relative overflow-hidden transition-all duration-300 group-hover/card:bg-blue-50 group-hover/card:border-blue-200 group-hover/card:text-blue-700"
                  >
                    <span className="relative">
                      Learn More
                      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover/card:w-full"></span>
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/card:translate-x-1.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Featured Portfolio */}
      <section id="portfolio" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F8FAFF]/40 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl text-left">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
              >
                SUCCESS STORIES
              </motion.p>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
              >
                Our Recent Projects
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-slate-600 font-light leading-relaxed"
              >
                Explore some of our recent work and discover how we've helped businesses achieve their digital goals through strategy, creativity, and technology.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="shrink-0 hidden md:block"
            >
              <Link to="/portfolio" className="inline-flex items-center gap-2 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 text-blue-600 hover:text-blue-700 text-sm font-bold px-6 py-3 rounded-full transition-all duration-300 shadow-xs hover:shadow-md group">
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          <motion.div 
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((proj, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 45 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
                  }
                }}
                whileHover="hover"
                className="group/card bg-white border border-[#E8EEF8] rounded-[24px] overflow-hidden shadow-[0_15px_40px_-18px_rgba(0,0,0,0.04)] hover:shadow-[0_30px_70px_-15px_rgba(37,99,235,0.15)] hover:border-blue-600/30 transition-all duration-500 flex flex-col justify-between h-[520px] relative cursor-pointer"
              >
                <Link to="/portfolio" className="flex flex-col h-full">
                  {/* Image Container with Zoom & Gradient Overlay */}
                  <div className="w-full h-64 overflow-hidden relative bg-slate-100 shrink-0">
                    <motion.img 
                      src={proj.image} 
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      variants={{
                        hover: { scale: 1.08 }
                      }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Dark gradient overlay that brightens slightly on card hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-90 group-hover/card:opacity-95 transition-opacity duration-300" />

                    {/* Category Badge absolute styled overlay */}
                    <div className="absolute top-5 left-5 z-20">
                      <span className="bg-blue-600/90 text-white font-extrabold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-blue-400/20 backdrop-blur-xs">
                        {proj.category}
                      </span>
                    </div>

                    {/* Overlay dynamic text */}
                    <div className="absolute bottom-5 left-6 right-6 z-20">
                      <p className="text-slate-200 text-xs font-medium tracking-wide uppercase">Featured Project</p>
                    </div>
                  </div>

                  {/* Info Panel & Tags */}
                  <div className="p-8 flex flex-col flex-grow text-left justify-between">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-extrabold text-slate-900 group-hover/card:text-blue-700 transition-colors duration-300 leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed font-light line-clamp-2">
                        {proj.desc}
                      </p>
                    </div>

                    <div className="space-y-6 mt-4">
                      {/* Service tags */}
                      <div className="flex flex-wrap gap-2">
                        {proj.tags.map((tag, i) => (
                          <span key={i} className="text-xs bg-slate-50 border border-slate-100 text-slate-600 font-bold px-3 py-1 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Pill style call-to-action */}
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-sm font-bold group-hover/card:text-blue-700 transition-colors duration-300">
                        <span>View Case Study</span>
                        <motion.span
                          variants={{
                            hover: { x: 4 }
                          }}
                          transition={{ type: "spring", stiffness: 350, damping: 15 }}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 md:hidden text-center">
            <Link to="/portfolio" className="inline-flex items-center font-bold text-blue-600 hover:text-blue-800 transition">
              View All Projects <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section id="testimonials" className="py-24 bg-[#0A0E1A] text-white relative overflow-hidden">
        {/* Soft radial blue gradient backdrop glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-bl from-blue-600/10 to-transparent blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-500 font-extrabold uppercase tracking-widest mb-3 text-sm"
            >
              CLIENT PARTNERSHIPS
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-white"
            >
              What Our Clients Say
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-400 font-light leading-relaxed"
            >
              Hear directly from businesses that have partnered with TOFU and experienced measurable growth through our digital solutions.
            </motion.p>
          </div>

          {/* Premium Testimonials Sliding Carousel Container */}
          <div 
            className="relative overflow-hidden w-full py-8 px-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Nav Arrows absolute elements */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden md:block">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-12 h-12 bg-white/5 border border-white/10 hover:border-blue-500/30 text-white rounded-full flex items-center justify-center backdrop-blur-md shadow-lg"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 hidden md:block">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIndex((prev) => (prev + 1) % testimonials.length)}
                className="w-12 h-12 bg-white/5 border border-white/10 hover:border-blue-500/30 text-white rounded-full flex items-center justify-center backdrop-blur-md shadow-lg"
                aria-label="Next slide"
              >
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Testimonials container */}
            <div className="max-w-xl mx-auto overflow-hidden">
              {/* Mobile Stacked View */}
              <div className="flex md:hidden flex-col gap-6">
                {testimonials.map((t, idx) => (
                  <div 
                    key={idx} 
                    className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[20px] p-5 text-left relative overflow-hidden shadow-lg"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent -z-10" />
                    
                    <div className="flex items-center gap-4 mb-4">
                      <img 
                        src={t.avatar} 
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border-2 border-blue-500/30"
                      />
                      <div>
                        <h4 className="font-extrabold text-white text-sm tracking-tight">{t.name}</h4>
                        <p className="text-xs text-slate-400 font-medium">{t.role}, <span className="text-blue-400">{t.company}</span></p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                      ))}
                    </div>

                    <div className="relative">
                      <Quote className="absolute -top-3 -left-2 w-6 h-6 text-blue-500/10 rotate-180 -z-10 pointer-events-none" />
                      <p className="text-slate-200 text-xs font-light leading-relaxed italic relative z-10">
                        "{t.text}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Carousel View */}
              <motion.div 
                className="hidden md:flex transition-transform duration-500 ease-out"
                style={{ width: `${testimonials.length * 100}%` }}
                animate={{ x: `-${activeIndex * (100 / testimonials.length)}%` }}
              >
                {testimonials.map((t, idx) => (
                  <div 
                    key={idx} 
                    style={{ width: `${100 / testimonials.length}%` }}
                    className="px-4 shrink-0 transition-all duration-500"
                  >
                    <motion.div 
                      animate={{ 
                        scale: activeIndex === idx ? 1.02 : 0.98,
                        opacity: activeIndex === idx ? 1 : 0.65
                      }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full mx-auto bg-white/[0.03] backdrop-blur-xl border rounded-[20px] p-6 md:p-8 text-left relative overflow-hidden transition-[box-shadow,border-color] duration-500 group/card ${
                        activeIndex === idx 
                          ? 'border-blue-500/40 shadow-[0_15px_40px_-10px_rgba(37,99,235,0.20),_0_0_20px_rgba(37,99,235,0.03)]' 
                          : 'border-white/10'
                      }`}
                    >
                      {/* Glass gradient lighting overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent -z-10" />

                      {/* Header profile & stars */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-4">
                          <img 
                            src={t.avatar} 
                            alt={t.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/30"
                          />
                          <div>
                            <h4 className="font-extrabold text-white text-base tracking-tight">{t.name}</h4>
                            <p className="text-xs text-slate-400 font-medium">{t.role}, <span className="text-blue-400">{t.company}</span></p>
                          </div>
                        </div>

                        {/* 5-Star Rating & Quote Decoration */}
                        <div className="flex flex-col items-start sm:items-end gap-1">
                          <div className="flex items-center gap-1">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                            ))}
                          </div>
                          {/* Company stylized indicator */}
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t.logo}</span>
                        </div>
                      </div>

                      {/* Text content with giant quote mark graphic */}
                      <div className="relative">
                        <Quote className="absolute -top-4 -left-2 w-8 h-8 text-blue-500/10 rotate-180 -z-10 pointer-events-none" />
                        <p className="text-slate-200 text-sm md:text-base font-light leading-relaxed italic relative z-10">
                          "{t.text}"
                        </p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Slider Dots indicators */}
            <div className="hidden md:flex justify-center items-center gap-2.5 mt-10">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'w-8 bg-blue-500' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          
          <div className="text-center mt-6">
            <Link to="/testimonials" className="inline-flex items-center text-white font-bold hover:text-blue-400 transition">
              Read More Reviews <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Industries */}
      <section id="industries" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Subtle dot pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-75 pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
            >
              INDUSTRIES WE SERVE
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Digital Solutions Tailored for Every Industry
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-slate-600 font-light leading-relaxed"
            >
              Every industry faces unique challenges. Our solutions are designed to meet those challenges with strategies that deliver measurable business results.
            </motion.p>
          </div>

          <motion.div 
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            {[
              { icon: GraduationCap, title: "Education", path: "/industries/education" },
              { icon: HeartPulse, title: "Healthcare", path: "/industries/healthcare" },
              { icon: Utensils, title: "Restaurant", path: "/industries/restaurant-hospitality" },
              { icon: ShoppingBag, title: "Retail", path: "/industries/retail-e-commerce" },
              { icon: HomeIcon, title: "Real Estate", path: "/industries/real-estate" },
              { icon: DollarSign, title: "Finance", path: "/industries/finance-professional-services" },
              { icon: HardHat, title: "Construction", path: "/industries/construction-engineering" },
              { icon: Hotel, title: "Hospitality", path: "/industries/restaurant-hospitality" },
            ].map((ind, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                  }
                }}
                whileHover="hover"
                className="bg-white border border-[#E8EEF8] hover:border-blue-600 p-8 rounded-[24px] text-center shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_-12px_rgba(37,99,235,0.12)] hover:-translate-y-2 group cursor-pointer block transition-all duration-300 relative overflow-hidden"
              >
                <Link to={ind.path} className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-slate-50 border border-slate-100/50 rounded-full flex items-center justify-center mb-5 group-hover:bg-blue-50 group-hover:border-blue-100 transition duration-300">
                    <motion.div
                      variants={{
                        hover: { scale: 1.2, rotate: 6 }
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <ind.icon className="w-7 h-7 text-slate-600 group-hover:text-blue-600 transition duration-300" />
                    </motion.div>
                  </div>
                  <h3 className="font-extrabold text-slate-800 text-lg group-hover:text-blue-600 transition-colors duration-300">{ind.title}</h3>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link to="/industries" className="inline-flex items-center font-bold text-blue-600 hover:text-blue-800 transition">
              Explore Industries <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-3xl relative z-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
            >
              FAQ
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
            >
              Frequently Asked Questions
            </motion.h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className={`border rounded-[24px] overflow-hidden transition-all duration-300 ${
                    isOpen 
                      ? 'border-blue-600 bg-[#F4F8FF]' 
                      : 'border-slate-200 hover:border-blue-500/60 bg-white hover:bg-[#F9FCFF]'
                  }`}
                >
                  <button 
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left transition bg-transparent"
                  >
                    <span className={`font-extrabold text-lg transition-colors duration-300 ${isOpen ? 'text-blue-700' : 'text-slate-900'}`}>{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex-shrink-0 ml-4"
                    >
                      <ChevronDown className={`w-5 h-5 transition-colors duration-300 ${isOpen ? 'text-blue-600' : 'text-slate-400'}`} />
                    </motion.div>
                  </button>

                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: isOpen ? 'auto' : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-600 leading-relaxed text-[15px] font-normal border-t border-blue-100/40 bg-transparent">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Contact Section */}
      <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] bg-blue-100/30 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left information panel slide-in */}
            <motion.div 
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:w-5/12 text-left"
            >
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                Let's Build Something <br />
                <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Extraordinary</span> Together
              </h2>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed font-light">
                Tell us about your business, your challenges, or your next big idea. Our team will get back to you within 24 hours with the best possible solution.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0 border border-slate-100 group-hover:scale-110 transition duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-lg mb-1">Email Us</h4>
                    <a href="mailto:hellowearetofu@gmail.com" className="text-slate-600 hover:text-blue-600 transition">hellowearetofu@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0 border border-slate-100 group-hover:scale-110 transition duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-lg mb-1">Call Us</h4>
                    <a href="tel:+8801234567890" className="text-slate-600 hover:text-blue-600 transition">+880 1338-699948, +244 948 479 645</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0 border border-slate-100 group-hover:scale-110 transition duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-lg mb-1">Visit Us</h4>
                    <p className="text-slate-600">Dhaka, Bangladesh</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Form Glass panel slide-in */}
            <motion.div 
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:w-7/12"
            >
              <form className="bg-white/90 backdrop-blur-md p-8 md:p-10 rounded-[24px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-white/20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Floating Label: Full Name */}
                  <div className="relative">
                    <input 
                      type="text" 
                      id="fullName"
                      placeholder=" "
                      className="peer w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-xs text-slate-900 placeholder-transparent text-sm" 
                    />
                    <label 
                      htmlFor="fullName"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm transition-all duration-300 pointer-events-none origin-left bg-white px-1.5 rounded-md
                      peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 peer-focus:font-semibold
                      peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400 peer-focus:scale-95 top-0 -translate-y-1/2 text-xs text-slate-500"
                    >
                      Full Name
                    </label>
                  </div>

                  {/* Floating Label: Company Name */}
                  <div className="relative">
                    <input 
                      type="text" 
                      id="companyName"
                      placeholder=" "
                      className="peer w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-xs text-slate-900 placeholder-transparent text-sm" 
                    />
                    <label 
                      htmlFor="companyName"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm transition-all duration-300 pointer-events-none origin-left bg-white px-1.5 rounded-md
                      peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 peer-focus:font-semibold
                      peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400 peer-focus:scale-95 top-0 -translate-y-1/2 text-xs text-slate-500"
                    >
                      Company Name
                    </label>
                  </div>

                  {/* Floating Label: Email */}
                  <div className="relative">
                    <input 
                      type="email" 
                      id="emailAddress"
                      placeholder=" "
                      className="peer w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-xs text-slate-900 placeholder-transparent text-sm" 
                    />
                    <label 
                      htmlFor="emailAddress"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm transition-all duration-300 pointer-events-none origin-left bg-white px-1.5 rounded-md
                      peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 peer-focus:font-semibold
                      peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400 peer-focus:scale-95 top-0 -translate-y-1/2 text-xs text-slate-500"
                    >
                      Email Address
                    </label>
                  </div>

                  {/* Floating Label: Phone */}
                  <div className="relative">
                    <input 
                      type="tel" 
                      id="phoneNumber"
                      placeholder=" "
                      className="peer w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-xs text-slate-900 placeholder-transparent text-sm" 
                    />
                    <label 
                      htmlFor="phoneNumber"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm transition-all duration-300 pointer-events-none origin-left bg-white px-1.5 rounded-md
                      peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 peer-focus:font-semibold
                      peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400 peer-focus:scale-95 top-0 -translate-y-1/2 text-xs text-slate-500"
                    >
                      Phone Number
                    </label>
                  </div>
                </div>

                <div className="mb-6 relative">
                  <select 
                    id="service"
                    className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-xs text-slate-900 text-sm appearance-none cursor-pointer"
                  >
                    <option>Website Development</option>
                    <option>Branding & Identity</option>
                    <option>Google Business Solutions</option>
                    <option>Business Consulting</option>
                    <option>AI & Automation</option>
                    <option>UI/UX Design</option>
                    <option>Other</option>
                  </select>
                  <label className="absolute left-4 top-0 -translate-y-1/2 text-xs text-blue-600 font-semibold bg-white px-1.5 rounded-md pointer-events-none">
                    Service Required
                  </label>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>

                <div className="mb-8 relative">
                  <textarea 
                    id="projectMessage"
                    placeholder=" " 
                    rows={4} 
                    className="peer w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-xs text-slate-900 placeholder-transparent text-sm resize-none"
                  />
                  <label 
                    htmlFor="projectMessage"
                    className="absolute left-4 top-6 text-slate-400 text-sm transition-all duration-300 pointer-events-none origin-left bg-white px-1.5 rounded-md
                    peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 peer-focus:font-semibold
                    peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400 peer-focus:scale-95 top-0 -translate-y-1/2 text-xs text-slate-500"
                  >
                    Tell us about your project...
                  </label>
                </div>

                <motion.button 
                  type="submit" 
                  whileHover={{ scale: 1.03, y: -2, boxShadow: "0 20px 25px -5px rgba(37, 99, 235, 0.25)" }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl transition duration-300 shadow-md hover:shadow-lg hover:bg-blue-700 cursor-pointer"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
