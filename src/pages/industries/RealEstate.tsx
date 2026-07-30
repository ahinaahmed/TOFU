import IndustryTemplate from '../../components/IndustryTemplate';

export default function RealEstate() {
  return (
    <IndustryTemplate
      badge="Real Estate Industry"
      title="Digital Solutions for Modern Real Estate Businesses"
      description="Empower your real estate business with modern digital solutions designed to attract buyers, generate qualified leads, showcase properties, and simplify sales operations. TOFU helps real estate agencies, developers, and property consultants build stronger digital experiences that drive business growth."
      understandingTitle="Understanding the Real Estate Industry"
      understandingDesc="Today's property buyers begin their journey online. They expect to explore properties, compare listings, schedule visits, and communicate with agents quickly and easily. To stay competitive, real estate businesses need more than a basic website—they need an integrated digital platform that supports marketing, lead generation, and customer engagement.\n\nAt TOFU, we help real estate businesses modernize their digital presence with scalable technology solutions that strengthen brands, improve operational efficiency, and generate measurable business results."
      challenges={[
        "Outdated property websites",
        "Poor lead generation",
        "Difficult property management",
        "Weak online branding",
        "Limited customer engagement",
        "Manual inquiry management",
        "Low visibility on search engines",
        "Inefficient sales processes"
      ]}
      solutions={[
        { title: "Real Estate Websites", desc: "Professional websites that showcase your company, projects, and property listings while generating high-quality inquiries." },
        { title: "Property Listing Platform", desc: "Display residential, commercial, and rental properties with advanced search, filters, maps, galleries, and detailed property information." },
        { title: "Property Management System", desc: "Manage properties, agents, inquiries, documents, and customer interactions from one centralized platform." },
        { title: "Lead Management System", desc: "Capture, organize, and follow up with potential buyers through a structured lead management workflow." },
        { title: "Appointment & Property Visit Booking", desc: "Allow buyers to schedule property visits and consultations online, improving convenience and reducing manual coordination." },
        { title: "CRM Integration", desc: "Manage customer relationships, communication history, and sales opportunities more efficiently through CRM integration." },
        { title: "Branding & Marketing Assets", desc: "Strengthen your market presence with professional branding, brochures, project profiles, social media assets, and promotional materials." },
        { title: "Google Business Optimization", desc: "Improve local visibility on Google Search and Google Maps so buyers and investors can easily discover your business." }
      ]}
      benefits={[
        "Generate more qualified property inquiries",
        "Showcase projects professionally",
        "Improve customer experience",
        "Simplify lead management",
        "Strengthen brand credibility",
        "Increase online visibility",
        "Support business expansion",
        "Build long-term customer relationships"
      ]}
      whyChooseUs={[
        { title: "Lead-Focused Strategy", desc: "Every solution is designed to help generate, manage, and convert high-quality property leads." },
        { title: "Professional Property Presentation", desc: "We create visually engaging digital experiences that highlight the value of every property and project." },
        { title: "Scalable Technology", desc: "Our solutions are designed to grow with your portfolio, team, and business operations." },
        { title: "Business-Driven Approach", desc: "Technology is aligned with your sales, marketing, and business objectives." },
        { title: "Long-Term Partnership", desc: "We provide continuous maintenance, optimization, and technical support beyond project delivery." }
      ]}
      process={[
        "Business Discovery", "Property & Market Analysis", "Solution Planning", "UI/UX Design", "Development", "CRM & System Integration", "Testing & Optimization", "Deployment", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for real estate companies?", a: "Yes. We develop professional websites for agencies, developers, brokers, and property consultants." },
        { q: "Can you create property listing systems?", a: "Yes. We build custom property listing platforms with advanced search, filters, galleries, and inquiry forms." },
        { q: "Do you integrate CRM systems?", a: "Absolutely. We can integrate CRM solutions to simplify lead and customer management." },
        { q: "Can buyers schedule property visits online?", a: "Yes. We can develop online booking and appointment systems for property viewings and consultations." },
        { q: "Do you provide ongoing support?", a: "Yes. We offer maintenance, updates, monitoring, and continuous technical support." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Branding & Creative Solutions",
        "Google Business Solutions",
        "Business Consulting & Growth",
        "AI & Automation Solutions"
      ]}
      ctaTitle="Build a Stronger Digital Presence for Your Real Estate Business"
      ctaDesc="Whether you're a property developer, real estate agency, or independent consultant, TOFU is ready to help you attract more buyers, generate better leads, and grow your business with confidence."
    />
  );
}
