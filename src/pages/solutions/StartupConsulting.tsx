import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function StartupConsulting() {
  return (
    <ServiceTemplate
      badge={"STARTUP CONSULTING"}
      title={"Turn Your Business Idea into a Scalable and Sustainable Company"}
      description={`Starting a business is exciting—but building a successful company requires careful planning, smart decision-making, and a clear strategy. At TOFU, we help entrepreneurs and startups validate ideas, develop business models, plan market entry, and create a strong foundation for sustainable growth.\n\nWhether you're at the idea stage or preparing to scale, our startup consulting services provide practical guidance every step of the way.`}
      whyMattersTitle={"Why Startup Consulting Matters"}
      whyMattersDesc={`Many startups fail not because of poor ideas, but because of poor planning and execution.\n\nProfessional startup consulting helps you:\n\n* Validate your business idea\n* Reduce business risks\n* Build a sustainable business model\n* Understand your target market\n* Develop a go-to-market strategy\n* Allocate resources effectively\n* Prepare for growth\n* Make confident business decisions\n\nA strong foundation increases the chances of long-term success.`}
      challenges={["Unclear business ideas", "Weak business models", "Limited market research", "Poor financial planning", "Customer acquisition challenges", "Lack of growth strategy", "Resource constraints", "Difficulty launching successfully"]}
      solutionsTitle={"Our Startup Consulting Services"}
      solutions={[
        { title: "Business Idea Validation", desc: "Evaluate your business concept, identify market opportunities, and assess long-term viability." },
        { title: "Business Model Development", desc: "Design a sustainable business model that supports growth, profitability, and scalability." },
        { title: "Market Research", desc: "Analyze your target audience, competitors, and industry trends to support informed decision-making." },
        { title: "Go-to-Market Strategy", desc: "Develop a structured launch plan covering positioning, customer acquisition, pricing, and marketing." },
        { title: "Business Planning", desc: "Create a comprehensive business plan with goals, operational strategies, and execution milestones." },
        { title: "Branding & Positioning", desc: "Define your startup's identity, value proposition, and market positioning." },
        { title: "Digital Strategy", desc: "Identify the right digital tools, technologies, and online channels to support business growth." },
        { title: "Growth Roadmap", desc: "Develop a phased roadmap for launching, growing, and scaling your startup." }
      ]}
      benefits={["Validate your business idea", "Reduce startup risks", "Build a strong business foundation", "Improve strategic decision-making", "Understand your market", "Launch with confidence", "Prepare for future growth", "Save time and resources"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["First-Time Entrepreneurs", "Startup Founders", "Small Business Owners", "Freelancers Building Agencies", "Technology Startups", "E-commerce Businesses", "Service-Based Businesses", "Social Enterprises", "Family Businesses", "Innovation-Driven Companies"]}
      process={[
        { title: "1. Discovery", desc: "Understand your business idea, goals, and long-term vision." },
        { title: "2. Validation", desc: "Assess market demand, competition, and business feasibility." },
        { title: "3. Strategy Development", desc: "Create your business model, launch strategy, and growth roadmap." },
        { title: "4. Launch Planning", desc: "Prepare the operational, branding, marketing, and technology requirements needed for launch." },
        { title: "5. Growth Support", desc: "Continue supporting your startup through early-stage growth, optimization, and expansion planning." }
      ]}
      whyChooseUs={[
        { title: "Founder-Focused Consulting", desc: "We understand the challenges entrepreneurs face and provide practical guidance tailored to startups." },
        { title: "Business + Technology Expertise", desc: "We combine strategic consulting with website development, branding, automation, AI, and digital solutions." },
        { title: "Practical Execution", desc: "We don't just create plans—we help you prepare for real-world implementation." },
        { title: "Long-Term Partnership", desc: "Our goal is to become a trusted advisor as your startup evolves into a growing business." },
        { title: "Scalable Thinking", desc: "Every recommendation is designed with future growth and scalability in mind." }
      ]}
      faqs={[
        { q: "I only have an idea. Can TOFU help?", a: "Yes. Many founders begin with only an idea. We help validate concepts, develop strategies, and build a roadmap for launching successfully." },
        { q: "Can you help me write a business plan?", a: "Yes. We help create structured business plans tailored to your business goals and target market." },
        { q: "Do you also build websites and branding?", a: "Absolutely. TOFU can support your startup with branding, website development, UI/UX design, automation, Google Business solutions, and other digital services." },
        { q: "Is Startup Consulting only for technology companies?", a: "No. We work with startups across many industries, including retail, healthcare, education, hospitality, professional services, and more." },
        { q: "Can TOFU continue supporting us after launch?", a: "Yes. We offer ongoing consulting and digital services to help startups grow beyond the launch stage." }
      ]}
      relatedServices={["Business Strategy Consulting", "Business Development", "Business Planning", "Growth Strategy", "Digital Transformation Consulting"]}
      ctaTitle={"Build Your Startup with Confidence"}
      ctaDesc={"Every successful company starts with a strong foundation. Let TOFU help you validate your idea, develop a clear strategy, and build a startup that's ready for long-term growth."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Startup Journey</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Idea</h3>
                <p className="text-sm text-gray-600">Business Concept<br/>Problem Identification<br/>Market Opportunity</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Validate</h3>
                <p className="text-sm text-gray-600">Market Research<br/>Competitor Analysis<br/>Customer Validation</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Build</h3>
                <p className="text-sm text-gray-600">Business Model<br/>Branding<br/>Website<br/>Technology Stack</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Launch</h3>
                <p className="text-sm text-gray-600">Go-to-Market Strategy<br/>Customer Acquisition<br/>Marketing Campaigns</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Grow</h3>
                <p className="text-sm text-gray-600">Business Development<br/>Process Optimization<br/>Performance Monitoring<br/>Scaling Strategy</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
