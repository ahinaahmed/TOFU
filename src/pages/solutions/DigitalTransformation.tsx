import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function DigitalTransformation() {
  return (
    <ServiceTemplate
      badge={"DIGITAL TRANSFORMATION CONSULTING"}
      title={"Transform Your Business with Smart Digital Solutions"}
      description={`Technology is changing the way businesses operate, compete, and grow. Organizations that embrace digital transformation can improve efficiency, enhance customer experiences, and unlock new opportunities for innovation.\n\nAt TOFU, we help businesses identify the right technologies, optimize processes, and implement practical digital strategies that support long-term business growth. Our approach focuses on solving real business challenges—not adopting technology for the sake of technology.`}
      whyMattersTitle={"Why Digital Transformation Matters"}
      whyMattersDesc={`Digital transformation is more than adopting new software.\n\nIt helps organizations:\n\n* Improve operational efficiency\n* Automate repetitive tasks\n* Enhance customer experiences\n* Reduce manual work\n* Increase productivity\n* Improve decision-making with data\n* Strengthen business agility\n* Prepare for future growth\n\nBusinesses that embrace digital transformation are better equipped to adapt to changing markets and customer expectations.`}
      challenges={["Manual business processes", "Outdated systems", "Inefficient workflows", "Disconnected business tools", "Limited automation", "Poor collaboration", "Slow decision-making", "Difficulty scaling operations"]}
      solutionsTitle={"Our Digital Transformation Services"}
      solutions={[
        { title: "Digital Readiness Assessment", desc: "Evaluate your current technology, workflows, and digital maturity to identify improvement opportunities." },
        { title: "Business Process Digitization", desc: "Transform paper-based or manual workflows into efficient digital processes." },
        { title: "Workflow Automation", desc: "Identify repetitive tasks and implement automation strategies to improve productivity and reduce operational effort." },
        { title: "Technology Strategy", desc: "Recommend digital tools, platforms, and systems aligned with your business goals and operational requirements." },
        { title: "System Integration Planning", desc: "Develop strategies to connect different business systems and improve data flow across your organization." },
        { title: "Customer Experience Transformation", desc: "Improve how customers interact with your business through modern digital experiences, self-service capabilities, and streamlined communication." },
        { title: "Data & Reporting Strategy", desc: "Help businesses organize information, improve reporting, and support data-driven decision-making." },
        { title: "Change Management Support", desc: "Guide teams through digital transformation by supporting planning, communication, and adoption strategies." }
      ]}
      benefits={["Increase operational efficiency", "Reduce manual work", "Improve productivity", "Enhance customer experience", "Support business scalability", "Improve collaboration", "Make better data-driven decisions", "Prepare your business for the future"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Growing Businesses", "Corporate Organizations", "Manufacturers", "Educational Institutions", "Healthcare Providers", "Retail Businesses", "Financial Service Firms", "Logistics Companies", "NGOs", "Government Organizations", "Professional Service Firms"]}
      process={[
        { title: "1. Business Discovery", desc: "Understand your business objectives, workflows, challenges, and current technology landscape." },
        { title: "2. Digital Assessment", desc: "Evaluate systems, processes, and opportunities for modernization and automation." },
        { title: "3. Transformation Strategy", desc: "Develop a customized roadmap with prioritized initiatives and technology recommendations." },
        { title: "4. Implementation Planning", desc: "Create a structured implementation plan that minimizes disruption and supports successful adoption." },
        { title: "5. Continuous Optimization", desc: "Review results, measure progress, and refine digital initiatives to maximize long-term business value." }
      ]}
      whyChooseUs={[
        { title: "Business-Driven Transformation", desc: "Technology should solve business problems. Every recommendation starts with your business goals—not the latest trends." },
        { title: "Practical Solutions", desc: "We recommend technologies that are realistic, scalable, and aligned with your organization's needs and resources." },
        { title: "End-to-End Expertise", desc: "Beyond consulting, TOFU can support implementation through website development, automation, AI solutions, UI/UX design, branding, and business systems." },
        { title: "Future-Ready Thinking", desc: "Our strategies help businesses adapt to changing customer expectations, emerging technologies, and evolving market conditions." },
        { title: "Long-Term Partnership", desc: "Digital transformation is an ongoing journey, and we work alongside you as your business continues to grow." }
      ]}
      faqs={[
        { q: "What is digital transformation?", a: "Digital transformation is the process of using technology to improve business operations, customer experiences, and organizational performance. It often involves process improvements, automation, and adopting modern digital tools." },
        { q: "Is this service only for large companies?", a: "No. Businesses of all sizes can benefit from digital transformation. We tailor our recommendations to match your organization's goals, resources, and stage of growth." },
        { q: "Will TOFU implement the recommended solutions?", a: "Yes. Depending on your project, we can assist with implementation through our technology, design, automation, and development services." },
        { q: "Do I need to replace all of my existing systems?", a: "Not necessarily. In many cases, improving or integrating your existing systems is more effective than replacing everything." },
        { q: "How long does digital transformation take?", a: "Every organization is different. We develop phased roadmaps that prioritize the highest-impact improvements while supporting long-term transformation." }
      ]}
      relatedServices={["Business Strategy Consulting", "Process Improvement & Optimization", "Business Planning", "AI & Automation Solutions", "Project Management Solutions"]}
      ctaTitle={"Future-Proof Your Business Through Digital Transformation"}
      ctaDesc={"The future belongs to organizations that adapt, innovate, and evolve. Partner with TOFU to modernize your operations, streamline workflows, and build a smarter, more resilient business powered by practical digital solutions."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Digital Transformation Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Assess</h3>
                <p className="text-sm text-gray-600">Digital Maturity<br/>Current Systems<br/>Business Challenges</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Plan</h3>
                <p className="text-sm text-gray-600">Technology Strategy<br/>Process Redesign<br/>Automation Opportunities</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Implement</h3>
                <p className="text-sm text-gray-600">Website & Digital Platforms<br/>Business Systems<br/>AI & Automation<br/>Workflow Integration</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
                <p className="text-sm text-gray-600">Performance Monitoring<br/>Data Analytics<br/>Continuous Improvement</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Scale</h3>
                <p className="text-sm text-gray-600">Business Expansion<br/>Operational Excellence<br/>Innovation Roadmap<br/>Long-Term Digital Growth</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
