import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function ProcessAutomation() {
  return (
    <ServiceTemplate
      badge="PROCESS AUTOMATION"
      title="Eliminate Manual Work with Intelligent Process Automation"
      description="Free your team from repetitive, time-consuming tasks. TOFU designs and implements automated workflows that connect your applications, streamline data transfer, and significantly improve operational efficiency."
      whyMattersTitle="Why Process Automation Matters"
      whyMattersDesc="Manual data entry, repetitive reporting, and fragmented software systems cost businesses thousands of hours every year. Process automation eliminates these bottlenecks, ensuring data flows seamlessly and operations run flawlessly around the clock."
      challenges={[
        "Employees spending hours on manual data entry across multiple systems",
        "High error rates and inconsistencies due to manual processing",
        "Delayed responses to leads, customers, or internal requests",
        "Lack of integration between CRM, accounting, and marketing tools",
        "Inability to scale operations without hiring more administrative staff"
      ]}
      solutions={[
        { title: "Cross-Platform Integration", desc: "Connect disparate software systems (CRM, ERP, Email, Accounting) so they share data automatically." },
        { title: "Data Entry Automation", desc: "Eliminate manual typing by automatically parsing emails, forms, and documents into your databases." },
        { title: "Marketing & Sales Automation", desc: "Automate lead capturing, follow-up emails, pipeline management, and customer onboarding." },
        { title: "Financial Operations Automation", desc: "Streamline invoice generation, receipt processing, expense tracking, and payment reminders." },
        { title: "Custom Scripting & API Connections", desc: "Develop tailored automation scripts for complex, specialized business requirements." }
      ]}
      benefits={[
        "Recover hundreds of hours of lost employee productivity",
        "Virtually eliminate human error in data processing",
        "Respond to customers and leads instantly, 24/7",
        "Create a single source of truth across all business software",
        "Reduce operational costs and administrative overhead",
        "Scale your business operations rapidly and efficiently"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "E-Commerce Businesses",
        "Marketing & Sales Agencies",
        "Accounting & Finance Firms",
        "Real Estate Agencies",
        "Customer Support Teams",
        "Logistics & Supply Chain"
      ]}
      process={[
        { title: "1. Workflow Mapping", desc: "We document your exact manual processes, step-by-step, to identify automation opportunities." },
        { title: "2. Tool Selection", desc: "We select the right automation platforms (Zapier, Make, custom APIs) based on your stack." },
        { title: "3. Automation Build", desc: "Our engineers build, connect, and configure the automated workflows." },
        { title: "4. Testing & Validation", desc: "We rigorously test edge cases to ensure data moves securely and accurately." },
        { title: "5. Deployment & Monitoring", desc: "We launch the automation and monitor its performance to ensure absolute reliability." }
      ]}
      whyChooseUs={[
        { title: "Deep API Expertise", desc: "We understand complex software integrations and RESTful APIs, enabling advanced automations." },
        { title: "Focus on Reliability", desc: "We build robust error-handling into our automations so they don't break when data changes." },
        { title: "Platform Agnostic", desc: "Whether it's Zapier, Make, n8n, or custom Node.js scripts, we use the best tool for the job." },
        { title: "Security First", desc: "We ensure secure data transfer and compliance with privacy regulations during all integrations." },
        { title: "Clear Documentation", desc: "We provide clear documentation of your automated workflows so you always know how your systems connect." }
      ]}
      faqs={[
        { q: "What tools do you use for automation?", a: "Depending on your needs, we use iPaaS platforms like Zapier or Make, RPA tools, or build custom API integrations." },
        { q: "Will automation break if a software updates?", a: "While API changes can happen, we build robust error handling and offer maintenance plans to quickly adapt to software updates." },
        { q: "Can you automate legacy, on-premise systems?", a: "Yes, though it often requires custom scripting or Robotic Process Automation (RPA) rather than standard cloud integrations." },
        { q: "Is my data secure during automation?", a: "Absolutely. We utilize encrypted API connections and follow best practices for secure data handling." }
      ]}
      relatedServices={["Workflow Optimization", "AI Implementation", "Process Improvement & Optimization", "Business Consulting"]}
      ctaTitle="Stop Doing Busywork. Start Automating."
      ctaDesc="Reclaim your time and accelerate your operations. Let TOFU build the intelligent automations that run your business in the background."
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">The Automation Impact</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              <div className="p-8 bg-red-50">
                <h3 className="font-bold text-red-700 text-xl mb-4">Without Automation</h3>
                <ul className="space-y-3 text-red-900/80">
                  <li>• Manual data entry across 4 different platforms</li>
                  <li>• 12-hour average delay in lead follow-ups</li>
                  <li>• High rate of copy-paste errors</li>
                  <li>• Employees stressed by repetitive admin work</li>
                </ul>
              </div>
              <div className="p-8 bg-green-50">
                <h3 className="font-bold text-green-700 text-xl mb-4">With TOFU Automation</h3>
                <ul className="space-y-3 text-green-900/80">
                  <li>• Data syncs instantly across all systems</li>
                  <li>• Leads receive personalized responses in 5 seconds</li>
                  <li>• 100% data accuracy and consistency</li>
                  <li>• Teams focused on strategy, sales, and growth</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
