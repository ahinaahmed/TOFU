import IndustryTemplate from '../../components/IndustryTemplate';

export default function Retail() {
  return (
    <IndustryTemplate
      badge="Retail & E-Commerce Industry"
      title="Smart Digital Solutions for Modern Retail & Online Commerce"
      description="Whether you operate a retail store, an online shop, or a growing e-commerce brand, TOFU helps you build seamless digital experiences that increase sales, improve customer satisfaction, streamline operations, and support sustainable business growth."
      understandingTitle="Understanding the Retail & E-Commerce Industry"
      understandingDesc="Today's customers expect fast, convenient, and personalized shopping experiences across every digital channel. Businesses need more than just an online store—they need an integrated digital ecosystem that connects products, inventory, customers, payments, and marketing.\n\nAt TOFU, we design scalable retail and e-commerce solutions that help businesses increase revenue, strengthen customer loyalty, and operate more efficiently."
      challenges={[
        "Low online sales",
        "Poor website performance",
        "Complicated shopping experiences",
        "Inventory management issues",
        "Weak online branding",
        "Limited payment options",
        "Low customer retention",
        "Poor search engine visibility"
      ]}
      solutions={[
        { title: "E-Commerce Websites", desc: "Professional online stores built for performance, security, and conversions." },
        { title: "Product Catalog Management", desc: "Organize and present your products with intuitive navigation, filtering, categories, and search functionality." },
        { title: "Shopping Cart & Secure Checkout", desc: "Fast, secure, and user-friendly checkout experiences designed to reduce cart abandonment." },
        { title: "Payment Gateway Integration", desc: "Integrate trusted payment solutions for smooth and secure online transactions." },
        { title: "Inventory Management", desc: "Monitor stock levels, manage products, and simplify inventory tracking through centralized systems." },
        { title: "Customer Account Portal", desc: "Enable customers to manage orders, addresses, wishlists, and purchase history from a personalized dashboard." },
        { title: "Branding & Creative Assets", desc: "Build a memorable retail brand with professional logos, product graphics, packaging, banners, and promotional materials." },
        { title: "Google Business Optimization", desc: "Improve your local presence so nearby customers can easily discover your physical store through Google Search and Maps." }
      ]}
      benefits={[
        "Increase online sales",
        "Improve customer experience",
        "Strengthen brand recognition",
        "Reduce operational complexity",
        "Simplify inventory management",
        "Improve website performance",
        "Increase customer loyalty",
        "Support long-term business growth"
      ]}
      whyChooseUs={[
        { title: "Conversion-Focused Design", desc: "Every online store is designed to encourage purchases and improve customer engagement." },
        { title: "Scalable Commerce Solutions", desc: "Our solutions grow with your business, products, and customer base." },
        { title: "Secure Shopping Experience", desc: "Security, reliability, and performance are integrated into every solution." },
        { title: "Business-Driven Strategy", desc: "We align technology with your business goals to maximize return on investment." },
        { title: "Long-Term Partnership", desc: "We continue supporting your business through maintenance, optimization, and future enhancements." }
      ]}
      process={[
        "Business Discovery", "Market & Customer Analysis", "Store Planning", "UI/UX Design", "Development", "Payment & Inventory Integration", "Testing & Quality Assurance", "Launch", "Continuous Support"
      ]}
      faqs={[
        { q: "Can you build custom e-commerce websites?", a: "Yes. We develop fully customized online stores tailored to your products, customers, and business objectives." },
        { q: "Which payment gateways can you integrate?", a: "We integrate secure payment gateways based on your country, business model, and customer requirements." },
        { q: "Can you connect inventory systems?", a: "Yes. We can integrate inventory management systems to simplify stock tracking and product management." },
        { q: "Will my online store work on mobile devices?", a: "Absolutely. Every e-commerce solution we build is fully responsive and optimized for all devices." },
        { q: "Do you provide ongoing maintenance?", a: "Yes. We offer security updates, performance monitoring, feature enhancements, and technical support." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Branding & Creative Solutions",
        "Google Business Solutions",
        "AI & Automation Solutions",
        "Business Consulting & Growth"
      ]}
      ctaTitle="Build a Smarter Retail Business with TOFU"
      ctaDesc="From physical retail stores to fast-growing e-commerce brands, TOFU helps businesses create modern shopping experiences that increase sales, strengthen customer relationships, and drive sustainable growth."
    />
  );
}
