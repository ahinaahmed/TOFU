import ServiceTemplate from '../../components/ServiceTemplate';

export default function WebsiteMaintenance() {
  return (
    <ServiceTemplate
      badge="Website Maintenance"
      title="Keep Your Website Secure, Optimized, and Ready for Growth"
      description="Launching a website is only the beginning. To remain secure, reliable, and high-performing, your website requires continuous monitoring, maintenance, and optimization. TOFU provides proactive website maintenance services that help businesses protect their digital assets, improve performance, minimize downtime, and ensure a seamless experience for every visitor."
      whyMattersTitle="Why Website Maintenance Matters"
      whyMattersDesc="Technology evolves continuously. Security threats increase, browsers update, search engines change their algorithms, and customer expectations continue to grow.\n\nWithout regular maintenance, websites can become vulnerable, slower, outdated, and less effective.\n\nTOFU ensures your website stays secure, optimized, and prepared for future growth."
      challenges={[
        "Website downtime",
        "Security vulnerabilities",
        "Slow loading speeds",
        "Broken pages and links",
        "Outdated plugins or software",
        "Backup failures",
        "Technical issues after updates",
        "Poor website performance",
        "SEO performance decline",
        "Lack of technical support"
      ]}
      solutions={[
        { title: "Security Monitoring", desc: "Continuously monitor your website for security threats, malware, vulnerabilities, and suspicious activities." },
        { title: "Software & CMS Updates", desc: "Keep your CMS, plugins, themes, frameworks, and dependencies updated with the latest stable releases." },
        { title: "Website Backups", desc: "Perform scheduled backups to protect your website and enable quick recovery if needed." },
        { title: "Performance Optimization", desc: "Optimize website speed, caching, images, databases, and overall system performance." },
        { title: "Technical Support", desc: "Receive professional assistance whenever technical issues arise." },
        { title: "Content Updates", desc: "Keep your website accurate and up to date with content changes, new pages, images, and business information." },
        { title: "SEO Health Monitoring", desc: "Monitor technical SEO, indexing, broken links, metadata, and website health to support long-term visibility." },
        { title: "Website Monitoring", desc: "Track uptime, performance, errors, and website availability around the clock." }
      ]}
      whatsIncluded={[
        "Website Health Check", "Security Monitoring", "Regular Updates", "Scheduled Backups", "Performance Optimization", "Technical Support", "Bug Fixes", "Content Updates", "SEO Health Review", "Monthly Maintenance Report", "Priority Support (Based on Plan)"
      ]}
      benefits={[
        "Improve website security",
        "Reduce downtime",
        "Increase loading speed",
        "Extend website lifespan",
        "Protect business data",
        "Improve customer experience",
        "Maintain search engine performance",
        "Reduce unexpected technical issues"
      ]}
      pricingPlans={[
        { title: "Essential Care", desc: "Ideal for small business websites that require regular updates, backups, and basic technical support." },
        { title: "Business Care", desc: "Designed for growing businesses that need performance optimization, monitoring, and ongoing improvements." },
        { title: "Enterprise Care", desc: "Comprehensive maintenance, priority support, advanced monitoring, security management, and strategic optimization for mission-critical websites." }
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Business Websites", "Corporate Websites", "E-Commerce Websites", "Educational Institutions", "Healthcare Providers", "Government Organizations", "NGOs", "Agencies", "Startups", "Enterprise Platforms"
      ]}
      process={[
        { title: "Website Audit", desc: "Evaluate your website's current health, security, and performance." },
        { title: "Maintenance Plan", desc: "Recommend the most suitable maintenance strategy based on your business needs." },
        { title: "Continuous Monitoring", desc: "Monitor uptime, performance, security, and system health." },
        { title: "Regular Updates", desc: "Apply updates, patches, bug fixes, and improvements." },
        { title: "Optimization", desc: "Improve speed, database performance, technical SEO, and user experience." },
        { title: "Reporting", desc: "Provide transparent reports detailing completed work, recommendations, and website performance." }
      ]}
      whyChooseUs={[
        { title: "Proactive Maintenance", desc: "We identify and resolve issues before they impact your business." },
        { title: "Security-First Approach", desc: "Your website is protected using modern security best practices and continuous monitoring." },
        { title: "Performance Optimization", desc: "We continuously improve speed, reliability, and user experience." },
        { title: "Dedicated Technical Support", desc: "Our team is available to assist whenever technical issues arise." },
        { title: "Long-Term Digital Partnership", desc: "We become an extension of your team, ensuring your website continues to support your business goals." }
      ]}
      faqs={[
        { q: "How often should my website be maintained?", a: "Websites should be monitored continuously and updated regularly to ensure security, performance, and compatibility." },
        { q: "Do you maintain websites you didn't build?", a: "Yes. We provide maintenance services for both TOFU-built websites and existing third-party websites after an initial assessment." },
        { q: "What happens if my website goes down?", a: "Our monitoring systems help detect issues quickly, allowing us to investigate and restore services as efficiently as possible." },
        { q: "Will maintenance affect my website's availability?", a: "Most maintenance tasks are performed with minimal disruption, and major updates are scheduled to reduce business impact." },
        { q: "Can I upgrade my maintenance plan later?", a: "Absolutely. As your business grows, you can upgrade to a maintenance plan that better supports your evolving needs." }
      ]}
      relatedServices={[
        "Website Development",
        "Website Redesign",
        "Custom Web Applications",
        "Business Websites",
        "Corporate Websites"
      ]}
      ctaTitle="Protect Your Website. Support Your Business. Stay Ready for What's Next."
      ctaDesc="Your website is a valuable business asset. With TOFU's proactive maintenance services, you can focus on growing your business while we keep your website secure, optimized, and performing at its best."
    />
  );
}
