import React from 'react';
import { 
  Sparkles, 
  Palette, 
  PenTool, 
  Megaphone, 
  Share2, 
  BookOpen, 
  Presentation, 
  Printer 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function BrandingSolutions() {
  return (
    <ServiceTemplate
      badge={"BRANDING & CREATIVE SOLUTIONS"}
      title={"Build a Brand That Inspires Trust, Creates Recognition, and Drives Business Growth"}
      description={"A strong brand is more than a logo—it's the foundation of how customers perceive, trust, and remember your business. At TOFU, we combine strategy, creativity, and business insight to develop impactful brand identities and professional marketing assets that help organizations stand out, communicate clearly, and grow with confidence.\n\nWhether you're launching a new business, refreshing an existing brand, or expanding into new markets, our branding and creative solutions are designed to support your long-term success."}
      whyMattersTitle={"Why Branding Matters"}
      whyMattersDesc={"Your brand is often the first impression people have of your business. It influences trust, credibility, customer loyalty, and purchasing decisions.\n\nA consistent, professional, and memorable brand helps businesses differentiate themselves in competitive markets while creating stronger emotional connections with customers.\n\nAt TOFU, we don't just create beautiful designs—we build strategic brand experiences."}
      challenges={["Inconsistent brand identity","Outdated visual design","Weak market positioning","Unprofessional marketing materials","Poor brand recognition","Inconsistent messaging","Low customer trust","Lack of design consistency across platforms"]}
      solutionsTitle={"Our Branding & Creative Solutions"}
      solutions={[
        {"title":"Logo Design","desc":"Create distinctive and memorable logos that represent your brand with clarity, professionalism, and purpose.","link":"/services/logo-design", icon: Sparkles, color: "text-amber-600 bg-amber-50 border-amber-100"},
        {"title":"Brand Identity Design","desc":"Develop complete brand systems including typography, color palettes, brand guidelines, iconography, and visual standards.","link":"/services/brand-identity", icon: Palette, color: "text-purple-600 bg-purple-50 border-purple-100"},
        {"title":"Graphic Design","desc":"Professional creative assets for both digital and print communication that strengthen your business image.","link":"/services/graphic-design", icon: PenTool, color: "text-pink-600 bg-pink-50 border-pink-100"},
        {"title":"Marketing Materials","desc":"Design brochures, flyers, business cards, banners, catalogs, company profiles, and promotional materials that communicate your value effectively.","link":"/services/marketing-materials", icon: Megaphone, color: "text-blue-600 bg-blue-50 border-blue-100"},
        {"title":"Social Media Design","desc":"Create engaging and consistent social media visuals that increase brand awareness and audience engagement.","link":"/services/social-media-design", icon: Share2, color: "text-cyan-600 bg-cyan-50 border-cyan-100"},
        {"title":"Company Profile Design","desc":"Professionally designed company profiles and corporate documents that build credibility with clients, investors, and partners.","link":"/services/company-profile-design", icon: BookOpen, color: "text-indigo-600 bg-indigo-50 border-indigo-100"},
        {"title":"Presentation Design","desc":"Create impactful business presentations, investor decks, sales presentations, and corporate reports that communicate ideas with confidence.","link":"/services/presentation-design", icon: Presentation, color: "text-orange-600 bg-orange-50 border-orange-100"},
        {"title":"Print & Corporate Collateral","desc":"Design branded stationery, packaging, event materials, signage, and other corporate assets that ensure consistency across every customer touchpoint.","link":"/services/print-corporate-collateral", icon: Printer, color: "text-teal-600 bg-teal-50 border-teal-100"}
      ]}
      benefits={["Build a memorable brand identity","Increase customer trust","Strengthen market positioning","Improve brand consistency","Enhance marketing effectiveness","Differentiate from competitors","Support long-term business growth","Create a professional business image"]}
      targetAudienceTitle={"Industries We Serve"}
      targetAudience={["Education","Healthcare","Restaurant & Hospitality","Retail & E-Commerce","Real Estate","Finance","Construction","Manufacturing","Government","NGOs","Startups"]}
      process={[{"title":"1. Brand Discovery","desc":"Understand your business, audience, values, and long-term vision."},{"title":"2. Research & Strategy","desc":"Analyze competitors, market trends, and positioning opportunities."},{"title":"3. Concept Development","desc":"Generate creative concepts aligned with your business objectives."},{"title":"4. Design & Refinement","desc":"Develop professional visual assets through collaborative feedback and iteration."},{"title":"5. Delivery","desc":"Provide production-ready files, brand guidelines, and supporting assets."},{"title":"6. Ongoing Brand Support","desc":"Continue supporting your brand as your business evolves."}]}
      whyChooseUs={[{"title":"Strategy Before Creativity","desc":"Every design decision supports a business objective."},{"title":"Consistent Brand Experience","desc":"We create cohesive identities across digital and physical touchpoints."},{"title":"Business-Focused Design","desc":"Our work is designed to build trust, recognition, and measurable business value."},{"title":"Scalable Brand Systems","desc":"We develop branding that grows with your business."},{"title":"Long-Term Creative Partnership","desc":"We support your brand beyond the initial project through ongoing creative services."}]}
      faqs={[{"q":"Do you only design logos?","a":"No. We provide complete branding solutions, including brand identity, marketing materials, presentations, company profiles, and ongoing creative support."},{"q":"Can you redesign our existing brand?","a":"Yes. We help businesses modernize and strengthen their visual identity while preserving their core values."},{"q":"Will I receive editable files?","a":"Yes. Final deliverables can include production-ready and editable files, depending on the project scope."},{"q":"Do you design for both print and digital use?","a":"Absolutely. Every asset is prepared for its intended platform to ensure quality and consistency."},{"q":"Can TOFU become our long-term creative partner?","a":"Yes. Many businesses work with us as their ongoing creative and branding partner."}]}
      relatedServices={["Website Solutions","Google Business Solutions","Business Consulting & Growth","AI & Automation Solutions","Corporate Support Services"]}
      ctaTitle={"Build a Brand That People Remember"}
      ctaDesc={"A powerful brand creates trust, communicates value, and supports long-term business success. Partner with TOFU to develop a strategic brand identity and creative assets that help your business stand out, connect with customers, and grow with confidence."}
    />
  );
}
