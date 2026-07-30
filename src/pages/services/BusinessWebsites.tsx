import ServiceTemplate from '../../components/ServiceTemplate';

export default function BusinessWebsites() {
  return (
    <ServiceTemplate
      badge="Business Websites"
      title="Professional Websites to Grow Your Small or Medium Business"
      description="A strong digital presence is crucial for business growth. We build modern, lead-generating business websites that showcase your services, build credibility, and convert visitors into customers."
      whyMattersTitle="Why a Professional Business Website Matters"
      whyMattersDesc="For many SMEs, a website acts as a 24/7 digital storefront and sales representative. It needs to clearly communicate what you do, who you serve, and why you are the best choice. A professional website establishes trust and authority in your local market or industry."
      challenges={[
        "Lack of online visibility",
        "Not enough qualified leads",
        "Outdated design reflecting poorly on the brand",
        "Difficulty updating content",
        "Poor mobile experience"
      ]}
      solutions={[
        { title: "Custom Business Design", desc: "Tailored layouts that reflect your unique brand identity." },
        { title: "Service Showcase", desc: "Clear and persuasive presentation of your core offerings." },
        { title: "Lead Generation Forms", desc: "Strategically placed contact and inquiry forms to capture prospects." },
        { title: "Local SEO Setup", desc: "Foundation for ranking in your local area for relevant searches." }
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Small & Medium Enterprises (SMEs)",
        "Local Service Providers",
        "Consulting Agencies",
        "B2B Service Companies",
        "Professional Practices"
      ]}
      process={[
        { title: "Discovery", desc: "Understanding your business and target audience." },
        { title: "Design", desc: "Creating a professional and conversion-focused layout." },
        { title: "Development", desc: "Building the site with modern, fast technologies." },
        { title: "Launch", desc: "Going live and ensuring everything works perfectly." }
      ]}
      whyChooseUs={[
        { title: "Business-First Approach", desc: "We focus on generating leads and driving real business outcomes." },
        { title: "Easy to Manage", desc: "We empower you with simple tools to update your own content." }
      ]}
      faqs={[
        { q: "How much does a business website cost?", a: "Costs vary based on features and complexity. We offer customized quotes after our initial consultation." },
        { q: "Can I update the website myself?", a: "Yes, we integrate easy-to-use content management systems (CMS) so you can make updates without coding." }
      ]}
      relatedServices={[
        "Website Design",
        "Website Maintenance",
        "Google Business Solutions"
      ]}
      ctaTitle="Grow Your Business Online"
      ctaDesc="Let's build a digital presence that works as hard as you do to attract and convert customers."
    />
  );
}
