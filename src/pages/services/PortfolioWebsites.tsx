import ServiceTemplate from '../../components/ServiceTemplate';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PortfolioWebsites() {
  const customSection = (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Featured Case Studies Format</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We present your work not just visually, but strategically, demonstrating the business impact of your projects.</p>
        </div>
        <div className="bg-white p-8 md:p-12 rounded-[24px] border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Each case study includes:</h3>
              <ul className="space-y-3">
                {[
                  "Business Overview",
                  "Client Challenge",
                  "Our Strategy",
                  "Design Process",
                  "Development Approach"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <ArrowRight className="w-4 h-4 text-blue-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 opacity-0 hidden md:block">...</h3>
              <ul className="space-y-3">
                {[
                  "Technologies & Solutions",
                  "Results & Business Impact",
                  "Client Testimonial",
                  "Project Gallery",
                  "Related Services"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <ArrowRight className="w-4 h-4 text-blue-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <ServiceTemplate
      badge="Portfolio Websites"
      title="Showcase Your Work. Build Credibility. Win More Opportunities."
      description="Your portfolio is more than a collection of projects—it's your professional identity. TOFU designs and develops modern portfolio websites that highlight your expertise, demonstrate your capabilities, and help you attract clients, employers, investors, and business opportunities with confidence."
      whyMattersTitle="Why Portfolio Websites Matter"
      whyMattersDesc="People don't just buy services—they buy confidence.\n\nA professional portfolio website allows potential clients and partners to see your experience, understand your capabilities, and trust your expertise before they ever contact you.\n\nAt TOFU, we create portfolio websites that tell your story, showcase your achievements, and position you as a trusted professional in your industry."
      challenges={[
        "No professional online portfolio",
        "Scattered work across multiple platforms",
        "Weak personal branding",
        "Poor project presentation",
        "Outdated portfolio design",
        "Limited credibility",
        "Difficult content management",
        "Missed business opportunities"
      ]}
      solutions={[
        { title: "Personal Portfolio Websites", desc: "Professional websites that highlight your experience, skills, achievements, and personal brand." },
        { title: "Creative Portfolio Websites", desc: "Showcase design, photography, illustration, video, animation, and creative projects through visually engaging experiences." },
        { title: "Agency Portfolio Websites", desc: "Present your services, completed projects, case studies, and client success stories in a structured and professional way." },
        { title: "Architecture & Interior Design Portfolios", desc: "Display projects with galleries, floor plans, project details, and high-quality visuals that inspire confidence." },
        { title: "Developer & Technology Portfolios", desc: "Highlight software projects, applications, technical expertise, certifications, and professional experience." },
        { title: "Consultant & Professional Profiles", desc: "Build credibility by presenting your expertise, services, industry experience, and client success stories." },
        { title: "Project Showcase Platform", desc: "Organize completed projects with categories, filters, industries, technologies, and detailed project descriptions." },
        { title: "Testimonials & Client Success Stories", desc: "Strengthen trust with authentic testimonials, reviews, and measurable project outcomes." }
      ]}
      whatsIncluded={[
        "Discovery Session", "Portfolio Strategy", "Information Architecture", "Custom UI/UX Design", "Responsive Development", "Project Gallery", "Case Study Layouts", "Contact & Inquiry Forms", "CMS Integration", "Basic SEO Setup", "Performance Optimization", "Launch Support"
      ]}
      benefits={[
        "Build credibility",
        "Strengthen your personal or company brand",
        "Showcase your expertise professionally",
        "Attract more clients and opportunities",
        "Increase trust with potential customers",
        "Organize projects effectively",
        "Improve online visibility",
        "Support long-term professional growth"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Designers", "Developers", "Architects", "Engineers", "Marketing Agencies", "Creative Studios", "Consultants", "Photographers", "Videographers", "Artists", "Startups", "Professional Service Providers"
      ]}
      process={[
        { title: "Discovery & Planning", desc: "Understand your goals, audience, and professional identity." },
        { title: "Content Strategy", desc: "Organize projects, achievements, testimonials, and supporting content." },
        { title: "Design", desc: "Create a visually engaging portfolio aligned with your personal or company brand." },
        { title: "Development", desc: "Build a responsive, fast, and secure website with intuitive navigation." },
        { title: "Testing", desc: "Ensure performance, responsiveness, accessibility, and usability." },
        { title: "Launch", desc: "Deploy your website with SEO fundamentals and optimization." },
        { title: "Ongoing Support", desc: "Provide updates, enhancements, and technical maintenance as your portfolio grows." }
      ]}
      whyChooseUs={[
        { title: "Story-Driven Presentation", desc: "We don't just display projects—we help communicate the value and impact behind your work." },
        { title: "Professional Branding", desc: "Every portfolio is designed to strengthen your identity and market positioning." },
        { title: "User-Centered Experience", desc: "Visitors can easily explore your projects, services, and achievements through intuitive navigation." },
        { title: "Built for Growth", desc: "Your portfolio can expand as your experience, services, and business evolve." },
        { title: "Long-Term Partnership", desc: "We continue supporting your digital presence through updates, maintenance, and future enhancements." }
      ]}
      faqs={[
        { q: "Can you build portfolio websites for individuals?", a: "Yes. We create portfolio websites for freelancers, professionals, creatives, consultants, and entrepreneurs." },
        { q: "Can I showcase unlimited projects?", a: "Yes. Your portfolio can be structured to accommodate future projects as your experience grows." },
        { q: "Can I update projects myself?", a: "Absolutely. We provide CMS solutions that make it easy to add, edit, or remove portfolio items." },
        { q: "Will my portfolio work on mobile devices?", a: "Yes. Every portfolio website is fully responsive and optimized for all screen sizes." },
        { q: "Can you redesign my existing portfolio?", a: "Yes. We modernize outdated portfolios with improved branding, usability, and presentation." }
      ]}
      relatedServices={[
        "Website Design",
        "Branding & Creative Solutions",
        "Business Websites",
        "Website Development",
        "Website Maintenance"
      ]}
      ctaTitle="Turn Your Work into Your Strongest Marketing Asset"
      ctaDesc="A great portfolio doesn't just showcase what you've done—it opens doors to what comes next. Partner with TOFU to create a portfolio website that builds trust, demonstrates expertise, and helps you win more opportunities."
      customSection={customSection}
    />
  );
}
