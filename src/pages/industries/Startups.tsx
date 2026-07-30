import IndustryTemplate from '../../components/IndustryTemplate';

export default function Startups() {
  return (
    <IndustryTemplate
      badge="Startups & Emerging Businesses"
      title="Building the Digital Foundation for Tomorrow's Successful Businesses"
      description="Every successful company starts with a vision. TOFU partners with startups and emerging businesses to transform ideas into scalable digital products, strong brands, and sustainable business models through strategy, technology, and innovation."
      understandingTitle="Understanding Startups"
      understandingDesc="Launching a startup is exciting—but it also comes with uncertainty, limited resources, and constant change. Founders need more than a website or logo. They need strategic guidance, digital infrastructure, and scalable solutions that support every stage of growth.\n\nAt TOFU, we work as a long-term technology and business partner, helping startups validate ideas, launch products, attract customers, and prepare for sustainable scaling."
      challenges={[
        "No clear digital strategy",
        "Limited budget and resources",
        "Weak brand identity",
        "No online presence",
        "Difficulty validating business ideas",
        "Limited technical expertise",
        "Slow product development",
        "Challenges attracting investors or customers"
      ]}
      solutions={[
        { title: "Brand Identity Development", desc: "Create a memorable and professional brand with logo design, visual identity, messaging, and brand guidelines that inspire confidence from day one." },
        { title: "Startup Website", desc: "Launch a fast, modern, and scalable website that clearly communicates your value proposition, builds trust, and generates leads." },
        { title: "MVP Development", desc: "Validate your business idea quickly with a Minimum Viable Product (MVP) that focuses on essential features and real user feedback." },
        { title: "UI/UX Design", desc: "Design intuitive and engaging user experiences that make your product easy to use and enjoyable for customers." },
        { title: "Business Strategy & Consulting", desc: "Receive guidance on business planning, digital strategy, product positioning, and long-term growth." },
        { title: "AI & Automation", desc: "Leverage AI-powered tools and automation to streamline operations, improve productivity, and reduce repetitive work." },
        { title: "Marketing Assets", desc: "Prepare your business for launch with landing pages, pitch decks, company profiles, social media creatives, and promotional materials." },
        { title: "Business Process Setup", desc: "Establish scalable workflows, documentation, project management, and operational systems that support future growth." }
      ]}
      benefits={[
        "Launch faster with confidence",
        "Build a professional brand",
        "Validate ideas before major investment",
        "Create scalable digital products",
        "Improve operational efficiency",
        "Attract customers more effectively",
        "Prepare for investment opportunities",
        "Build a strong foundation for growth"
      ]}
      whyChooseUs={[
        { title: "Business-First Approach", desc: "We begin with your business goals—not just technology." },
        { title: "Startup-Friendly Strategy", desc: "Our solutions are designed to maximize value while supporting sustainable growth." },
        { title: "End-to-End Partnership", desc: "From idea validation to product launch and beyond, we support your startup at every stage." },
        { title: "Scalable Technology", desc: "We build solutions that can evolve as your business grows." },
        { title: "Long-Term Collaboration", desc: "Our relationship doesn't end after launch. We continue to support your growth through optimization, maintenance, and strategic guidance." }
      ]}
      process={[
        "Discovery & Vision Workshop", "Business & Market Analysis", "Strategy & Roadmap", "Brand & Product Design", "Development", "Testing & Validation", "Product Launch", "Growth Optimization", "Continuous Partnership"
      ]}
      faqs={[
        { q: "Can TOFU help validate my business idea?", a: "Yes. We help founders evaluate ideas, define product requirements, and develop MVPs that support market validation." },
        { q: "Do you build custom startup websites?", a: "Absolutely. Every startup website is designed around your business goals, target audience, and growth strategy." },
        { q: "Can you develop an MVP?", a: "Yes. We specialize in MVP development to help startups launch quickly, gather feedback, and iterate efficiently." },
        { q: "Do you provide branding and marketing support?", a: "Yes. We offer complete branding, marketing assets, company profiles, presentations, and launch materials." },
        { q: "Can TOFU become our long-term technology partner?", a: "Yes. We believe in building long-term partnerships and supporting startups through every stage of growth." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Branding & Creative Solutions",
        "Business Consulting & Growth",
        "AI & Automation Solutions",
        "Project Management Solutions"
      ]}
      ctaTitle="Turn Your Vision into a Scalable Business"
      ctaDesc="Whether you're building your first startup or preparing your next big innovation, TOFU provides the strategy, technology, and support to help you launch, grow, and succeed with confidence."
    />
  );
}
