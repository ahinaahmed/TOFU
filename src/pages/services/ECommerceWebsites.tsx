import ServiceTemplate from '../../components/ServiceTemplate';

export default function ECommerceWebsites() {
  const customSection = (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">E-Commerce Capabilities</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Advanced features to power your digital commerce ecosystem.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Multi-Vendor Marketplace",
            "B2B & B2C Commerce",
            "Subscription-Based Commerce",
            "Wholesale Pricing",
            "Customer Loyalty Programs",
            "Gift Cards & Coupons",
            "Inventory & Warehouse Integration",
            "CRM & ERP Integration",
            "Sales & Revenue Analytics",
            "AI Product Recommendations"
          ].map((cap, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center">
              <span className="w-2 h-2 rounded-full bg-blue-600 mr-4"></span>
              <span className="font-medium text-gray-800">{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <ServiceTemplate
      badge="E-Commerce Websites"
      title="Build Powerful E-Commerce Experiences That Drive Sales and Business Growth"
      description="Success in e-commerce requires more than an online store. It demands exceptional user experiences, secure transactions, efficient operations, and scalable technology. TOFU develops modern e-commerce solutions that help businesses sell smarter, manage operations efficiently, and deliver outstanding customer experiences across every device."
      whyMattersTitle="Why E-Commerce Matters"
      whyMattersDesc="Today's customers expect fast, secure, and convenient online shopping experiences. A successful e-commerce platform should make it easy to discover products, complete purchases, and build lasting customer relationships.\n\nAt TOFU, we create e-commerce solutions that combine strategy, design, and technology to help businesses increase revenue and operate more efficiently."
      challenges={[
        "Low online sales",
        "Poor shopping experience",
        "Complicated checkout processes",
        "Slow website performance",
        "Weak product management",
        "Inventory challenges",
        "Limited payment options",
        "Low customer retention"
      ]}
      solutions={[
        { title: "Custom Online Stores", desc: "Fully customized online stores tailored to your products, customers, and business goals." },
        { title: "Product Catalog Management", desc: "Organize products with categories, filters, search functionality, variants, pricing, and inventory tracking." },
        { title: "Shopping Cart & Checkout", desc: "Create fast, secure, and user-friendly checkout experiences that reduce cart abandonment and improve conversions." },
        { title: "Payment Gateway Integration", desc: "Integrate trusted payment providers for secure and seamless online transactions." },
        { title: "Order Management System", desc: "Track orders, manage fulfillment, process returns, and improve customer communication from one centralized dashboard." },
        { title: "Customer Accounts", desc: "Allow customers to manage profiles, addresses, wishlists, order history, and account preferences." },
        { title: "Promotional & Marketing Features", desc: "Support discount codes, promotional campaigns, featured products, seasonal offers, and customer engagement initiatives." },
        { title: "Analytics & Performance Reporting", desc: "Monitor sales, customer behavior, conversion rates, inventory trends, and business performance through comprehensive dashboards." }
      ]}
      whatsIncluded={[
        "Business Discovery Workshop", "E-Commerce Strategy", "Store Architecture", "Custom UI/UX Design", "Responsive Development", "Product Management System", "Payment Integration", "Shipping Configuration", "Order Management", "Basic SEO Setup", "Security Implementation", "Launch Support"
      ]}
      benefits={[
        "Sell products 24/7",
        "Expand beyond local markets",
        "Improve customer experience",
        "Increase online revenue",
        "Simplify business operations",
        "Manage products efficiently",
        "Build customer loyalty",
        "Scale your business with confidence"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Retail Businesses", "Fashion Brands", "Electronics Stores", "Furniture & Home Décor", "Beauty & Cosmetics", "Food & Beverage Brands", "Healthcare Products", "Bookstores", "Manufacturers", "Wholesale Businesses", "Startups"
      ]}
      process={[
        { title: "Discovery & Business Analysis", desc: "Understand your products, customers, and business objectives." },
        { title: "Store Planning", desc: "Plan product structure, navigation, shopping experience, and customer journey." },
        { title: "UI/UX Design", desc: "Design a visually engaging online store optimized for conversions." },
        { title: "Development", desc: "Build a secure, scalable, and responsive e-commerce platform." },
        { title: "Payment & Shipping Integration", desc: "Connect payment gateways, shipping providers, and operational tools." },
        { title: "Testing & Quality Assurance", desc: "Validate performance, security, checkout flow, and user experience." },
        { title: "Launch & Growth", desc: "Deploy your online store and provide continuous optimization and support." }
      ]}
      whyChooseUs={[
        { title: "Customer-Centric Shopping Experience", desc: "We design online stores that make shopping simple, enjoyable, and trustworthy." },
        { title: "Scalable Commerce Platform", desc: "Our solutions grow with your products, customers, and business." },
        { title: "Secure Transactions", desc: "Every platform follows modern security standards to protect customers and business data." },
        { title: "Conversion-Focused Strategy", desc: "We optimize every stage of the customer journey to maximize sales opportunities." },
        { title: "Long-Term Partnership", desc: "From launch to ongoing optimization, TOFU remains your trusted digital commerce partner." }
      ]}
      faqs={[
        { q: "Can you build a custom e-commerce website?", a: "Yes. Every online store is designed and developed around your business model, products, and goals." },
        { q: "Can you integrate payment gateways?", a: "Absolutely. We integrate secure payment solutions suitable for your business and target market." },
        { q: "Can I manage products myself?", a: "Yes. Your website will include an easy-to-use content and product management system." },
        { q: "Will my online store work on mobile devices?", a: "Yes. Every e-commerce website is fully responsive and optimized for desktops, tablets, and smartphones." },
        { q: "Do you provide support after launch?", a: "Yes. We offer ongoing maintenance, security updates, monitoring, and continuous technical support." }
      ]}
      relatedServices={[
        "Website Development",
        "Business Websites",
        "Website Maintenance",
        "Google Business Solutions",
        "AI & Automation Solutions"
      ]}
      ctaTitle="Launch an Online Store Built for Growth"
      ctaDesc="Whether you're selling a handful of products or managing a large online catalog, TOFU builds secure, scalable, and high-performing e-commerce solutions that help your business attract customers, increase sales, and grow with confidence."
      customSection={customSection}
    />
  );
}
