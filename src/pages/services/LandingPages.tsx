import ServiceTemplate from '../../components/ServiceTemplate';

export default function LandingPages() {
  const customSection = (
    <section className="py-24 bg-blue-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Conversion Optimization Services</h2>
          <p className="text-blue-200 max-w-2xl mx-auto">We offer comprehensive conversion rate optimization to maximize your campaign ROI.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "Conversion Rate Optimization (CRO)",
            "A/B Testing Strategy",
            "Heatmap Analysis",
            "User Session Recording Analysis",
            "Funnel Optimization",
            "Form Optimization",
            "CTA Performance Analysis",
            "Lead Quality Optimization",
            "Marketing Analytics Dashboard",
            "Continuous Conversion Improvement"
          ].map((cap, i) => (
            <div key={i} className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <span className="block text-blue-300 font-semibold mb-2">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-medium text-white">{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <ServiceTemplate
      badge="Landing Pages"
      title="High-Converting Landing Pages Designed to Turn Visitors into Customers"
      description="A successful landing page isn't just visually appealing—it's strategically designed to guide visitors toward a single goal. Whether you're generating leads, promoting a service, launching a product, or running a marketing campaign, TOFU creates conversion-focused landing pages that maximize engagement and deliver measurable business results."
      whyMattersTitle="Why Landing Pages Matter"
      whyMattersDesc="Sending visitors to a generic website often reduces conversion rates. A dedicated landing page removes distractions, delivers a focused message, and encourages users to take a specific action.\n\nAt TOFU, we design landing pages that combine persuasive messaging, exceptional user experience, and strategic conversion optimization to help your marketing campaigns perform better."
      challenges={[
        "Low campaign conversion rates",
        "High advertising costs",
        "Poor lead quality",
        "High bounce rates",
        "Confusing user journeys",
        "Weak call-to-action placement",
        "Slow page speed",
        "Unclear value proposition"
      ]}
      solutions={[
        { title: "Lead Generation Landing Pages", desc: "Capture qualified leads through strategically designed forms, compelling messaging, and clear calls to action." },
        { title: "Product Launch Landing Pages", desc: "Introduce new products or services with focused pages designed to generate awareness and early conversions." },
        { title: "Service Landing Pages", desc: "Highlight a specific service with persuasive content that encourages visitors to request consultations or quotations." },
        { title: "Event Registration Pages", desc: "Promote webinars, conferences, workshops, seminars, and business events while simplifying online registration." },
        { title: "Advertising Campaign Pages", desc: "Dedicated pages optimized for Google Ads, Meta Ads, LinkedIn Ads, and other digital marketing campaigns." },
        { title: "Sales Funnel Landing Pages", desc: "Support every stage of the customer journey with landing pages designed to educate, engage, and convert." },
        { title: "Thank You Pages", desc: "Reinforce trust after form submissions while guiding users toward the next step in their journey." },
        { title: "A/B Testing Ready Pages", desc: "Landing pages structured for testing headlines, layouts, calls-to-action, and other elements to improve campaign performance over time." }
      ]}
      whatsIncluded={[
        "Campaign Discovery Session", "Conversion Strategy", "Landing Page Wireframe", "Custom UI/UX Design", "Responsive Development", "Lead Capture Forms", "Analytics Integration", "Conversion Tracking Setup", "Performance Optimization", "Basic SEO Setup", "Quality Assurance", "Launch Support"
      ]}
      benefits={[
        "Increase lead generation",
        "Improve advertising ROI",
        "Reduce bounce rates",
        "Increase conversion rates",
        "Deliver focused marketing messages",
        "Improve customer engagement",
        "Support product launches",
        "Measure campaign performance effectively"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Google Ads Campaigns", "Meta (Facebook & Instagram) Ads", "LinkedIn Campaigns", "Product Launches", "Business Promotions", "Event Registrations", "Service-Based Businesses", "SaaS Companies", "Startups", "Marketing Agencies"
      ]}
      process={[
        { title: "Campaign Discovery", desc: "Understand your business goals, audience, and campaign objectives." },
        { title: "Conversion Strategy", desc: "Plan messaging, content hierarchy, and user flow to maximize conversions." },
        { title: "Design", desc: "Create visually engaging layouts that support a single, clear objective." },
        { title: "Development", desc: "Build fast, responsive, and optimized landing pages." },
        { title: "Analytics & Tracking", desc: "Implement conversion tracking, analytics, and performance monitoring tools." },
        { title: "Testing", desc: "Validate responsiveness, speed, usability, and conversion elements." },
        { title: "Launch & Optimization", desc: "Deploy the landing page and continuously improve performance based on real user data." }
      ]}
      whyChooseUs={[
        { title: "Conversion-First Thinking", desc: "Every landing page is built with one objective—to maximize results." },
        { title: "Campaign-Focused Design", desc: "We align every design decision with your marketing goals." },
        { title: "Performance Optimization", desc: "Fast loading speeds and responsive experiences improve both user satisfaction and conversion rates." },
        { title: "Data-Driven Improvements", desc: "We help businesses measure, analyze, and optimize campaign performance over time." },
        { title: "Long-Term Partnership", desc: "Beyond launch, we support continuous improvements that help your campaigns perform better." }
      ]}
      faqs={[
        { q: "What is the difference between a landing page and a website?", a: "A website contains multiple pages and serves various purposes, while a landing page focuses on a single campaign or objective to maximize conversions." },
        { q: "Can you create landing pages for paid advertising campaigns?", a: "Yes. We design landing pages specifically optimized for Google Ads, Meta Ads, LinkedIn campaigns, and other digital marketing initiatives." },
        { q: "Can you integrate lead forms with CRM systems?", a: "Absolutely. We can connect lead forms with CRM platforms, email marketing tools, and other business systems." },
        { q: "Will my landing page work on mobile devices?", a: "Yes. Every landing page is fully responsive and optimized for all screen sizes." },
        { q: "Can you improve my existing landing page?", a: "Yes. We can redesign and optimize existing landing pages to improve user experience and conversion performance." }
      ]}
      relatedServices={[
        "Website Design",
        "Website Development",
        "Business Websites",
        "Google Business Solutions",
        "AI & Automation Solutions"
      ]}
      ctaTitle="Launch Landing Pages That Deliver Real Results"
      ctaDesc="Whether you're promoting a new service, generating qualified leads, or launching a marketing campaign, TOFU creates landing pages that help your business attract attention, increase conversions, and achieve measurable growth."
      customSection={customSection}
    />
  );
}
