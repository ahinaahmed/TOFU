import React from 'react';
import { 
  Paintbrush, 
  Code2, 
  Building2, 
  Briefcase, 
  ShoppingBag, 
  FileText, 
  Image, 
  Cpu, 
  RefreshCw, 
  ShieldCheck 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function WebsiteSolutions() {
  return (
    <ServiceTemplate
      badge="Website Solutions"
      title="Build High-Performance Websites That Drive Business Growth"
      description="Your website is more than a digital presence—it's your brand's first impression, your most powerful marketing asset, and a critical driver of business growth. At TOFU, we design and develop strategic, high-performance websites that help businesses attract customers, build credibility, generate leads, and scale with confidence."
      whyMattersTitle="Why Your Website Matters"
      whyMattersDesc="In today's digital world, your website is often the first interaction people have with your business. A professionally built website creates trust, strengthens your brand, improves customer experience, and turns visitors into loyal customers.\n\nAt TOFU, we don't just build websites—we create digital experiences that align with your business strategy and support long-term growth."
      solutionsTitle="Our Website Solutions"
      solutions={[
        { title: "Website Design", desc: "Create visually engaging, user-focused interfaces that strengthen your brand and deliver exceptional user experiences.", link: "/services/website-design", icon: Paintbrush, color: "text-pink-600 bg-pink-50 border-pink-100" },
        { title: "Website Development", desc: "Transform designs into fast, secure, and scalable websites using modern technologies and industry best practices.", link: "/services/website-development", icon: Code2, color: "text-blue-600 bg-blue-50 border-blue-100" },
        { title: "Business Websites", desc: "Professional websites designed to showcase your company, services, and expertise while generating qualified business inquiries.", link: "/services/business-websites", icon: Building2, color: "text-indigo-600 bg-indigo-50 border-indigo-100" },
        { title: "Corporate Websites", desc: "Enterprise-grade websites that reflect professionalism, strengthen corporate identity, and support business growth.", link: "/services/corporate-websites", icon: Briefcase, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
        { title: "E-Commerce Websites", desc: "Secure and scalable online stores designed to provide outstanding shopping experiences and increase online sales.", link: "/services/e-commerce-websites", icon: ShoppingBag, color: "text-amber-600 bg-amber-50 border-amber-100" },
        { title: "Landing Pages", desc: "High-converting landing pages optimized for marketing campaigns, lead generation, and product launches.", link: "/services/landing-pages", icon: FileText, color: "text-cyan-600 bg-cyan-50 border-cyan-100" },
        { title: "Portfolio Websites", desc: "Modern portfolio websites that effectively showcase your work, projects, achievements, and expertise.", link: "/services/portfolio-websites", icon: Image, color: "text-purple-600 bg-purple-50 border-purple-100" },
        { title: "Custom Web Applications", desc: "Tailor-made web platforms built to streamline operations, improve productivity, and solve unique business challenges.", link: "/services/custom-web-applications", icon: Cpu, color: "text-rose-600 bg-rose-50 border-rose-100" },
        { title: "Website Redesign", desc: "Transform outdated websites into modern, high-performing digital experiences that better represent your brand.", link: "/services/website-redesign", icon: RefreshCw, color: "text-sky-600 bg-sky-50 border-sky-100" },
        { title: "Website Maintenance", desc: "Keep your website secure, updated, optimized, and running smoothly through continuous monitoring and technical support.", link: "/services/website-maintenance", icon: ShieldCheck, color: "text-teal-600 bg-teal-50 border-teal-100" }
      ]}
      targetAudienceTitle="Industries We Support"
      targetAudience={[
        "Education", "Healthcare", "Restaurant & Hospitality", "Retail & E-Commerce", "Real Estate", "Finance", "Construction", "Manufacturing", "Government", "NGOs", "Startups"
      ]}
      process={[
        { title: "Discovery & Consultation", desc: "Understanding your business, objectives, audience, and requirements." },
        { title: "Research & Planning", desc: "Defining website structure, user journeys, and project roadmap." },
        { title: "UI/UX Design", desc: "Designing intuitive interfaces that align with your brand and business goals." },
        { title: "Development", desc: "Building secure, responsive, and scalable websites using modern technologies." },
        { title: "Testing & Quality Assurance", desc: "Ensuring compatibility, performance, security, and usability across devices and browsers." },
        { title: "Launch & Deployment", desc: "Deploying your website with careful testing and performance optimization." },
        { title: "Ongoing Maintenance", desc: "Providing updates, monitoring, security improvements, and long-term technical support." }
      ]}
      whyChooseUs={[
        { title: "Strategy Before Design", desc: "Every project begins with understanding your business objectives before writing a single line of code." },
        { title: "Business-Focused User Experience", desc: "We create websites that are intuitive, engaging, and designed to support real business outcomes." },
        { title: "Performance & Speed", desc: "Every website is optimized for fast loading, smooth performance, and an excellent user experience." },
        { title: "Security by Design", desc: "Security is built into every solution through modern development standards and best practices." },
        { title: "SEO-Ready Foundation", desc: "Clean architecture, structured content, and technical optimization help prepare your website for long-term search visibility." },
        { title: "Scalable Architecture", desc: "As your business evolves, your website can expand with new features, integrations, and functionality." }
      ]}
      faqs={[
        { q: "How long does a website project take?", a: "Project timelines vary depending on complexity and requirements. After the discovery phase, we provide a clear project schedule and delivery timeline." },
        { q: "Do you build fully custom websites?", a: "Yes. Every website is tailored to your business objectives, branding, and functional requirements." },
        { q: "Will my website work on mobile devices?", a: "Absolutely. Every website we build is fully responsive and optimized for desktops, tablets, and smartphones." },
        { q: "Can you redesign my existing website?", a: "Yes. We modernize outdated websites with improved design, performance, functionality, and user experience." },
        { q: "Do you provide maintenance after launch?", a: "Yes. We offer ongoing maintenance, technical support, security updates, backups, and performance monitoring." }
      ]}
      relatedServices={[
        "Branding & Creative Solutions",
        "Google Business Solutions",
        "AI & Automation Solutions",
        "Business Consulting & Growth",
        "UI/UX Design Solutions"
      ]}
      ctaTitle="Build a Website That Moves Your Business Forward"
      ctaDesc="Whether you need a business website, enterprise platform, e-commerce solution, or custom web application, TOFU is ready to help you create a powerful digital foundation for long-term success."
    />
  );
}
