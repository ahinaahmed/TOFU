import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function OperationalConsulting() {
  return (
    <ServiceTemplate
      badge={"OPERATIONAL CONSULTING"}
      title={"Build Smarter Operations That Drive Business Performance"}
      description={`Strong operations are the backbone of every successful organization. As businesses grow, managing people, processes, technology, and resources becomes increasingly complex. Without efficient operations, even the best business strategies can fall short.\n\nAt TOFU, we help organizations optimize their operational structure, improve internal workflows, strengthen collaboration, and build scalable systems that support sustainable business growth.`}
      whyMattersTitle={"Why Operational Consulting Matters"}
      whyMattersDesc={`Business success depends on how efficiently your organization operates.\n\nOperational consulting helps businesses:\n\n* Improve organizational efficiency\n* Optimize internal workflows\n* Strengthen team collaboration\n* Improve resource utilization\n* Reduce operational costs\n* Support business scalability\n* Increase productivity\n* Improve overall business performance\n\nBetter operations create stronger businesses.`}
      challenges={["Inefficient daily operations", "Poor communication between teams", "Undefined business processes", "Slow decision-making", "Operational bottlenecks", "Lack of accountability", "Resource management issues", "Difficulty managing business growth", "Inconsistent operational standards", "Poor workflow visibility"]}
      solutionsTitle={"Our Operational Consulting Services"}
      solutions={[
        { title: "Operational Assessment", desc: "Evaluate your organization's current operational structure, processes, and performance." },
        { title: "Organizational Structure Review", desc: "Review roles, responsibilities, reporting structures, and team alignment to improve organizational effectiveness." },
        { title: "Workflow Optimization", desc: "Design streamlined workflows that improve productivity and reduce unnecessary complexity." },
        { title: "Resource Management", desc: "Improve the allocation and utilization of people, technology, time, and operational resources." },
        { title: "Operational Policy Development", desc: "Help establish operational guidelines, SOPs, governance frameworks, and best practices." },
        { title: "Cross-Team Collaboration", desc: "Improve communication, coordination, and collaboration across departments." },
        { title: "Performance Management", desc: "Develop operational KPIs, reporting frameworks, and performance monitoring systems." },
        { title: "Scalability Planning", desc: "Prepare your operations to support future business growth without compromising efficiency." }
      ]}
      benefits={["Improve operational efficiency", "Increase productivity", "Strengthen internal collaboration", "Reduce operational waste", "Improve decision-making", "Build scalable business systems", "Enhance organizational performance", "Support long-term business growth"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Growing Businesses", "Corporate Organizations", "Manufacturing Companies", "Healthcare Providers", "Educational Institutions", "Retail Businesses", "Construction Companies", "Logistics Companies", "NGOs", "Government Organizations", "Professional Service Firms"]}
      process={[
        { title: "1. Discovery", desc: "Understand your organization's operational goals, structure, and current challenges." },
        { title: "2. Operational Assessment", desc: "Analyze workflows, team structures, resource utilization, and operational performance." },
        { title: "3. Solution Design", desc: "Develop customized operational improvements, governance recommendations, and process enhancements." },
        { title: "4. Implementation Planning", desc: "Create a practical roadmap for introducing improvements with minimal disruption to daily operations." },
        { title: "5. Performance Optimization", desc: "Monitor operational performance, review KPIs, and continuously refine business operations." }
      ]}
      whyChooseUs={[
        { title: "Business-Driven Operations", desc: "We design operational improvements that support your strategic business objectives." },
        { title: "Practical Solutions", desc: "Our recommendations are realistic, measurable, and tailored to your organization's needs." },
        { title: "Technology-Enabled Operations", desc: "Where appropriate, we integrate digital tools, automation, and business systems to improve efficiency." },
        { title: "Scalable Operational Frameworks", desc: "Our solutions prepare your organization for sustainable growth and future expansion." },
        { title: "Long-Term Strategic Partner", desc: "We continue supporting operational excellence through ongoing consulting and continuous improvement." }
      ]}
      faqs={[
        { q: "What is Operational Consulting?", a: "Operational Consulting focuses on improving the way a business operates by optimizing processes, organizational structure, resource utilization, and overall business performance." },
        { q: "Is this different from Process Improvement?", a: "Yes. Process Improvement focuses on optimizing individual workflows and processes. Operational Consulting takes a broader view by improving the entire operational structure, including teams, governance, resources, and performance management." },
        { q: "Can Operational Consulting help reduce costs?", a: "Yes. Improving operational efficiency often reduces unnecessary costs, eliminates waste, and increases productivity." },
        { q: "Do you help implement operational improvements?", a: "Yes. TOFU can assist with implementation through project management, automation, technology integration, documentation, and ongoing advisory support." },
        { q: "Is this service suitable for small businesses?", a: "Absolutely. Businesses of all sizes can benefit from stronger operations and more efficient systems." }
      ]}
      relatedServices={["Process Improvement & Optimization", "Digital Transformation Consulting", "Business Performance Review", "Project Management Solutions", "Business Strategy Consulting"]}
      ctaTitle={"Strong Operations Build Strong Businesses"}
      ctaDesc={"Operational excellence doesn't happen by accident—it comes from smart systems, efficient processes, and continuous improvement. Partner with TOFU to build an organization that's ready to perform, adapt, and grow."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Operational Excellence Model</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Evaluate</h3>
                <p className="text-sm text-gray-600">Organization Structure<br/>Current Operations<br/>Resource Utilization<br/>Performance Metrics</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Design</h3>
                <p className="text-sm text-gray-600">Optimized Workflows<br/>Governance Framework<br/>Team Responsibilities<br/>Standard Operating Procedures (SOPs)</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Implement</h3>
                <p className="text-sm text-gray-600">Process Improvements<br/>Technology Integration<br/>Team Enablement<br/>Performance Tracking</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
                <h3 className="font-bold text-gray-900 mb-2">Manage</h3>
                <p className="text-sm text-gray-600">KPI Monitoring<br/>Operational Reviews<br/>Continuous Improvement<br/>Risk Management</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
                <h3 className="font-bold text-gray-900 mb-2">Excel</h3>
                <p className="text-sm text-gray-600">Scalable Operations<br/>Business Agility<br/>Sustainable Growth<br/>Long-Term Operational Excellence</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
