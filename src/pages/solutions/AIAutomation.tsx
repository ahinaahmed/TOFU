import React from 'react';
import { 
  Lightbulb, 
  Cog, 
  Workflow, 
  Cpu, 
  Bot 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function AIAutomation() {
  return (
    <ServiceTemplate
      badge="AI & AUTOMATION SOLUTIONS"
      title="Intelligent AI & Automation Solutions to Future-Proof Your Business"
      description="Streamline operations, reduce manual work, and make smarter decisions with TOFU's enterprise-grade AI and automation solutions. We help organizations integrate advanced technologies that drive growth, efficiency, and transformation."
      whyMattersTitle="Why AI & Automation Matter for Business Transformation"
      whyMattersDesc="In today's fast-paced digital economy, relying on manual, repetitive processes holds businesses back. Artificial Intelligence and workflow automation are no longer just concepts—they are essential tools for gaining a competitive edge, reducing costs, and empowering teams to focus on strategic growth."
      challenges={[
        "High operational costs from repetitive manual tasks",
        "Inefficient workflows that delay decision-making",
        "Difficulty managing and analyzing large volumes of data",
        "Inconsistent customer experiences and delayed response times",
        "Complex legacy systems that don't talk to each other"
      ]}
      solutions={[
        { title: "AI Strategy & Consulting", desc: "Develop a clear roadmap for adopting AI technologies that align with your business goals and operational needs.", link: "/solutions/ai-automation/ai-strategy", icon: Lightbulb, color: "text-blue-600 bg-blue-50 border-blue-100" },
        { title: "Process Automation", desc: "Automate repetitive, time-consuming tasks to reduce human error, save time, and increase overall productivity.", link: "/solutions/ai-automation/process-automation", icon: Cog, color: "text-amber-600 bg-amber-50 border-amber-100" },
        { title: "Workflow Optimization", desc: "Analyze and redesign business workflows to eliminate bottlenecks and improve cross-departmental collaboration.", link: "/solutions/ai-automation/workflow-optimization", icon: Workflow, color: "text-indigo-600 bg-indigo-50 border-indigo-100" },
        { title: "AI Implementation", desc: "Integrate intelligent AI models, tools, and platforms directly into your existing business systems.", link: "/solutions/ai-automation/ai-implementation", icon: Cpu, color: "text-purple-600 bg-purple-50 border-purple-100" },
        { title: "Chatbots & Customer Service AI", desc: "Deploy intelligent virtual assistants that provide 24/7 customer support, lead qualification, and automated responses.", link: "/solutions/ai-automation/chatbots-customer-service", icon: Bot, color: "text-cyan-600 bg-cyan-50 border-cyan-100" }
      ]}
      benefits={[
        "Significantly reduce manual workload and human error",
        "Accelerate decision-making with data-driven insights",
        "Lower operational costs and improve resource allocation",
        "Enhance customer experiences with instant, intelligent responses",
        "Scale business operations seamlessly without adding overhead",
        "Future-proof your business against industry disruptions"
      ]}
      targetAudienceTitle="Industries That Benefit Most"
      targetAudience={[
        "E-Commerce & Retail",
        "Healthcare & Telemedicine",
        "Finance & Accounting",
        "Manufacturing & Logistics",
        "Customer Support Centers",
        "Real Estate & Property Management",
        "Startups & Tech Companies",
        "Corporate Enterprises"
      ]}
      process={[
        { title: "1. Discovery & Audit", desc: "We analyze your current operations, identify bottlenecks, and determine where AI and automation can deliver the most impact." },
        { title: "2. Strategy & Solution Design", desc: "We develop a customized implementation roadmap, selecting the right tools, models, and platforms for your specific needs." },
        { title: "3. Development & Integration", desc: "Our team seamlessly integrates AI and automation solutions into your existing systems without disrupting your business." },
        { title: "4. Testing & Optimization", desc: "We rigorously test workflows, train AI models, and optimize processes to ensure accuracy and efficiency." },
        { title: "5. Training & Support", desc: "We empower your team with the knowledge to use these new tools and provide ongoing maintenance and upgrades." }
      ]}
      whyChooseUs={[
        { title: "Business-First AI", desc: "We don't just implement technology for the sake of it—we focus on solutions that drive real ROI and solve specific business challenges." },
        { title: "Seamless Integration", desc: "Our solutions are designed to work smoothly with your existing software stack, databases, and operational workflows." },
        { title: "Scalable Architecture", desc: "We build AI and automation foundations that grow with your business, supporting increased volumes and complexity." },
        { title: "Data Privacy & Security", desc: "We prioritize the security of your business data, ensuring compliance and safe AI deployment." },
        { title: "End-to-End Partnership", desc: "From strategy to implementation and continuous optimization, we are your long-term technology partners." }
      ]}
      faqs={[
        { q: "Is AI only for large corporate enterprises?", a: "Not at all. AI and automation tools are increasingly accessible and can provide massive time and cost savings for small and medium-sized businesses." },
        { q: "Will automation replace my employees?", a: "No. Automation is designed to handle repetitive, low-value tasks, freeing up your team to focus on strategic, creative, and high-value work." },
        { q: "How long does it take to implement an AI solution?", a: "Simple workflow automations can be deployed in days, while custom AI integrations or chatbots may take several weeks depending on complexity." },
        { q: "Do I need technical expertise to manage this?", a: "No. We build user-friendly solutions and provide comprehensive training so your team can easily manage and benefit from the new systems." },
        { q: "Can you automate workflows between different software programs?", a: "Yes. We specialize in cross-platform integrations, connecting tools like your CRM, email, accounting software, and databases to create unified workflows." }
      ]}
      relatedServices={["Business Consulting", "Digital Transformation Consulting", "Process Improvement & Optimization", "Website Development", "Google Business Solutions"]}
      ctaTitle="Transform Your Business with AI & Automation"
      ctaDesc="Stop wasting time on manual tasks. Partner with TOFU to implement intelligent automation and AI solutions that drive efficiency, innovation, and scalable growth."
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU AI Transformation Framework</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Identify</h3>
                <p className="text-sm text-gray-600">Audit Workflows<br/>Map Data Sources<br/>Spot Inefficiencies</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Design</h3>
                <p className="text-sm text-gray-600">Select AI Models<br/>Plan Integrations<br/>Architect Workflows</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Deploy</h3>
                <p className="text-sm text-gray-600">Build Automations<br/>Train Models<br/>System Integration</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Scale</h3>
                <p className="text-sm text-gray-600">Monitor Performance<br/>Refine AI Logic<br/>Expand Capabilities</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
