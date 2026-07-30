import ServiceTemplate from '../../components/ServiceTemplate';
import { Search } from 'lucide-react';

export default function WebsiteRedesign() {
  const customSection = (
    <section className="py-24 bg-blue-50 border-y border-blue-100">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-6">
          <Search className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Request a Free Website Audit</h2>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">Discover where your website is underperforming and how to fix it.</p>
        
        <div className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-100 text-left">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Our Free Audit Includes:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Design & Branding Review",
              "Performance Analysis",
              "SEO Health Check",
              "Mobile Responsiveness Review",
              "Security Assessment",
              "User Experience Evaluation",
              "Accessibility Check",
              "Technical Recommendations",
              "Growth Opportunities",
              "Priority Improvement Roadmap"
            ].map((item, i) => (
              <div key={i} className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 shrink-0"></span>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button className="bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition shadow-md">
              Get Your Free Audit
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <ServiceTemplate
      badge="Website Redesign"
      title="Transform Outdated Websites into Modern Digital Experiences"
      description="Your website should evolve as your business grows. If your current website no longer reflects your brand, delivers poor user experiences, or struggles to generate results, it may be time for a redesign. TOFU helps businesses modernize their websites through strategic redesign, improved performance, enhanced usability, and future-ready technology."
      whyMattersTitle="Why Website Redesign Matters"
      whyMattersDesc="Technology, customer expectations, and business goals constantly evolve. A website built a few years ago may no longer meet today's standards for performance, security, accessibility, or user experience.\n\nA strategic redesign strengthens your online presence while improving customer engagement, lead generation, and long-term business growth."
      challenges={[
        "Your website looks outdated",
        "Pages load slowly",
        "It isn't mobile-friendly",
        "Visitors leave quickly",
        "You're not generating enough leads",
        "Content is difficult to manage",
        "Navigation is confusing",
        "Branding is inconsistent",
        "Security is outdated",
        "Your competitors have stronger websites"
      ]}
      solutions={[
        { title: "Complete Website Modernization", desc: "Refresh outdated websites with modern layouts, improved usability, and professional branding." },
        { title: "User Experience (UX) Improvement", desc: "Simplify navigation, improve user journeys, and create more intuitive digital experiences." },
        { title: "Visual Brand Refresh", desc: "Update typography, colors, imagery, and design systems while maintaining brand consistency." },
        { title: "Performance Optimization", desc: "Improve loading speed, responsiveness, Core Web Vitals, and overall website performance." },
        { title: "SEO-Friendly Restructuring", desc: "Reorganize content and technical architecture to improve search visibility without losing existing value." },
        { title: "Mobile Optimization", desc: "Ensure every page delivers an exceptional experience across smartphones, tablets, and desktops." },
        { title: "Accessibility Improvements", desc: "Make your website easier to use for a wider range of users while following accessibility best practices." },
        { title: "Content & Information Architecture", desc: "Restructure content so visitors can quickly find the information they need." }
      ]}
      whatsIncluded={[
        "Website Audit", "Business Discovery Session", "UX Review", "Performance Analysis", "SEO Review", "Information Architecture", "Custom UI Redesign", "Responsive Development", "Content Migration", "Testing & Quality Assurance", "Launch Support"
      ]}
      benefits={[
        "Modernize your digital presence",
        "Increase customer trust",
        "Improve user experience",
        "Generate more qualified leads",
        "Improve search visibility",
        "Increase website speed",
        "Strengthen your brand identity",
        "Prepare your website for future growth"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Small & Medium Businesses", "Corporate Organizations", "E-Commerce Businesses", "Educational Institutions", "Healthcare Providers", "Government Organizations", "NGOs", "Technology Companies", "Professional Service Firms", "Startups"
      ]}
      process={[
        { title: "Website Audit", desc: "Evaluate your current website's performance, usability, SEO, and technical health." },
        { title: "Business Discovery", desc: "Understand your business goals, customers, and future vision." },
        { title: "Strategy & Planning", desc: "Develop a modernization roadmap based on business priorities." },
        { title: "Redesign", desc: "Create a modern interface with improved branding and user experience." },
        { title: "Development", desc: "Rebuild your website using modern technologies and best practices." },
        { title: "Testing", desc: "Validate performance, responsiveness, security, and usability." },
        { title: "Launch & Optimization", desc: "Launch the redesigned website and monitor its performance for continuous improvement." }
      ]}
      capabilitiesTitle="Our Redesign Capabilities"
      capabilities={[
        "Website Modernization", "UX Optimization", "Conversion Optimization", "Performance Improvements", "Technical SEO", "Accessibility Enhancements", "Content Restructuring", "Mobile Optimization", "Security Improvements", "CMS Migration"
      ]}
      whyChooseUs={[
        { title: "Strategy Before Redesign", desc: "We identify business challenges before making design decisions." },
        { title: "Data-Driven Improvements", desc: "Every recommendation is based on usability, performance, and business objectives." },
        { title: "Minimal Business Disruption", desc: "We carefully manage the redesign process to reduce downtime and ensure a smooth transition." },
        { title: "Future-Ready Technology", desc: "Your redesigned website is built to support long-term growth and future enhancements." },
        { title: "Long-Term Partnership", desc: "We continue optimizing and maintaining your website after launch." }
      ]}
      faqs={[
        { q: "Can you redesign my website without changing my branding?", a: "Yes. We can preserve your existing brand identity while improving the website's usability and performance." },
        { q: "Will I lose my Google rankings?", a: "Our redesign process follows SEO best practices to preserve and strengthen your search visibility." },
        { q: "Can you migrate content from my old website?", a: "Absolutely. We carefully migrate and organize existing content while improving its structure." },
        { q: "Will my redesigned website be mobile-friendly?", a: "Yes. Every redesigned website is fully responsive and optimized for all devices." },
        { q: "Do you provide support after launch?", a: "Yes. We offer ongoing maintenance, monitoring, optimization, and technical support." }
      ]}
      relatedServices={[
        "Website Design",
        "Website Development",
        "Website Maintenance",
        "Business Websites",
        "Corporate Websites"
      ]}
      ctaTitle="Give Your Website the Upgrade Your Business Deserves"
      ctaDesc="An outdated website can hold your business back. Let TOFU redesign your digital presence with a modern, high-performing solution that strengthens your brand, improves customer experience, and supports long-term growth."
      customSection={customSection}
    />
  );
}
