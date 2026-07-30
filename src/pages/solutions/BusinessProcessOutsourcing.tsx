import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, BarChart3, Users, Globe } from 'lucide-react';

export default function BusinessProcessOutsourcing() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      phase: "Map",
      title: "Process Blueprinting",
      desc: "Conducting diagnostic workshops to document critical workflows, map SOP dependencies, and establish SLA baseline scores.",
      items: ["SOP Workflow Maps", "Metrics baseline scoring", "Friction point audits"]
    },
    {
      phase: "Staff",
      title: "Pod Assembly & Setup",
      desc: "Assembling a dedicated team of operational experts matched to your business needs, and running pilot test sessions.",
      items: ["Specialists matching", "SaaS tooling syncs", "Workflow dry-runs"]
    },
    {
      phase: "Execute",
      title: "SLA-Driven Execution",
      desc: "Deploying the pod into active day-to-day operations, managing tasks, logging tickets, and enforcing compliance rules.",
      items: ["99.9% SLA enforcement", "Real-time ticket logging", "Compliance checklist checks"]
    },
    {
      phase: "Optimize",
      title: "Governance & Reviews",
      desc: "Delivering Weekly and Monthly Operational Reviews (QBRs), evaluating KPI analytics, and implementing process automations.",
      items: ["KPI dashboard reviews", "Monthly QBR brief decks", "Bottleneck strip audits"]
    }
  ];

  const customBPO = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Globe className="w-3.5 h-3.5" />
            SLA Governance
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU BPO Delivery Engine
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Outsource non-core operations to a high-performing dedicated pod, ensuring quality execution under rigorous SLAs."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {stages.map((stage, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStage(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStage === idx 
                  ? 'bg-white shadow-xl border-indigo-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStage === idx ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{stage.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{stage.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                DELIVERY PROTOCOL
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {stages[activeStage].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {stages[activeStage].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {stages[activeStage].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/40">
                  <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 to-blue-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Outsourced Scale
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                Unlock high-velocity back-offices. We set up professional, metrics-driven operational units that scale with your business demands.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <BarChart3 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>99.9% SLA performance on multi-channel tasks</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <BarChart3 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Structured weekly KPI dashboards and updates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="BUSINESS PROCESS OUTSOURCING (BPO)"
      title="Outsource Operational Functions with SLA-Driven Reliability"
      description="Administrative bottlenecks distract from growth. Our BPO services deploy high-performance dedicated pods to manage non-core corporate functions—such as billing operations, database upkeep, and customer helpdesks—under strict SLA metrics."
      whyMattersTitle="Focus Internal Energy on Growth"
      whyMattersDesc="Scaling operational teams in-house requires massive overhead, training cycles, and management focus. Outsourcing back-office operations to a professional, metrics-driven BPO partner ensures high quality execution while containing fixed costs."
      challenges={[
        "Astronomical costs of recruiting in-house operations teams",
        "Inefficient back-office processing slowing down sales",
        "High error rates in administrative tracking and data files",
        "Lack of metrics tracking or accountability in operations",
        "Inability to scale back-office speed during spike seasons"
      ]}
      solutions={[
        {
          title: "Dedicated Administrative Pods",
          desc: "Deploying integrated operational teams to run routine business, ticketing, and file management tasks."
        },
        {
          title: "Invoice & Billing Outsourcing",
          desc: "Validating expense entries, formatting client invoices, and tracking collections pipelines cleanly."
        },
        {
          title: "Rigorous SLA Performance Tracking",
          desc: "Enforcing strict turnaround time targets, quality scorecards, and continuous performance reviews."
        },
        {
          title: "Custom Operational Workflows",
          desc: "Drafting Standard Operating Procedures (SOPs) to seamlessly integrate the BPO team with your leadership."
        },
        {
          title: "Automation-Enabled Operations",
          desc: "Identifying and implementing software automations to streamline file syncs and database updates."
        }
      ]}
      whatsIncluded={[
        "Dedicated Operational Pods",
        "SLA and KPI Agreements",
        "Detailed SOP Blueprints",
        "Weekly Quality Audits",
        "Custom Operational Dashboards",
        "Monthly Briefing Sessions"
      ]}
      benefits={[
        "Up to 50% lower operational back-office overhead",
        "Consistent execution guided by strict turnaround SLAs",
        "Seamless scale-up capabilities for spike seasons",
        "Deep insights through weekly KPI performance dashboards"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Growing Mid-Market Enterprises",
        "SMEs seeking to containerize operations",
        "E-commerce brands with huge logistics loops",
        "SaaS companies with heavy account-care loads",
        "Distributed global companies needing remote pods"
      ]}
      process={[
        {
          title: "1. Diagnostic Workshop",
          desc: "We analyze your administrative workload, map process dependencies, and define SLA targets."
        },
        {
          title: "2. SOP Documentation",
          desc: "Draft clear, step-by-step documentation for all workflows, ensuring zero room for execution error."
        },
        {
          title: "3. Pod Deployment",
          desc: "Train and deploy your dedicated support pod, setup software permissions, and run pilot mock tasks."
        },
        {
          title: "4. KPI Governance",
          desc: "Launch live operations under strict QA oversight, tracking response times and entry accuracy."
        }
      ]}
      whyChooseUs={[
        {
          title: "Metrics-Driven Governance",
          desc: "We don't just provide staff—we manage execution under strict service level agreements, backed by dashboards."
        },
        {
          title: "Scale-Ready Architectures",
          desc: "Our pods are modularly designed, allowing you to scale up specialists without complex overhead."
        }
      ]}
      faqs={[
        {
          q: "How do you ensure task quality?",
          a: "Every pod includes a dedicated Quality Assurance lead who audits task files and entry accuracy daily."
        },
        {
          q: "What is your typical team onboarding timeline?",
          a: "Depending on workflow complexity, we can document SOPs, train, and deploy an operational pod within 2 to 3 weeks."
        }
      ]}
      relatedServices={[
        "Back Office Operations",
        "Administrative Support",
        "Customer Support Services"
      ]}
      ctaTitle="Delegate Complex Back-Office Tasks with Confidence"
      ctaDesc="Contain costs and accelerate delivery speed. Partner with TOFU to deploy an elite, SLA-driven BPO pod today."
      customSection={customBPO}
    />
  );
}
