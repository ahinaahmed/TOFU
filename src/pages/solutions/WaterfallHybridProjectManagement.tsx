import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, Sliders, Milestone, Layers } from 'lucide-react';

export default function WaterfallHybridProjectManagement() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Initiate",
      title: "Charter & Boundaries",
      desc: "Draft official project charters, identify primary stakeholders, map out core objectives, and define initial boundary criteria.",
      items: ["Project Charter", "Stakeholder Mapping", "Initial Boundary Definition"]
    },
    {
      phase: "Plan",
      title: "Integrated Planning",
      desc: "Create highly detailed Gantt charts, establish cost baselines, map out critical path dependencies, and register risks.",
      items: ["Gantt Chart & Timelines", "Budget Cost Baseline", "Critical Path Mapping", "Risk Register"]
    },
    {
      phase: "Execute",
      title: "Mobilize & Ship",
      desc: "Assemble delivery resources, oversee task implementation, run quality reviews, and coordinate multiple external vendors.",
      items: ["Resource Assembly", "Task Execution Oversight", "Quality Standards Gate", "Vendor SOW Management"]
    },
    {
      phase: "Monitor",
      title: "Governance & Tracking",
      desc: "Track milestones, audit performance using Earned Value Management (EVM), and host regular steering committee updates.",
      items: ["Milestone Validation", "EVM Performance Tracking", "Steering Committee Reports"]
    },
    {
      phase: "Close",
      title: "Closure & Transition",
      desc: "Execute delivery handover checklists, compile post-implementation reviews, archive files, and document lessons learned.",
      items: ["Deliverables Handover", "Post-Implementation Review", "Lessons Learned Archival"]
    }
  ];

  const deliverables = [
    "Project Charter",
    "Business Case Documentation",
    "Detailed WBS Map",
    "Project Gantt Baseline",
    "Budget Allocation baseline",
    "Risk & Mitigation Register",
    "Quality Management Plan",
    "RACI Matrix Setup",
    "Procurement & SOW details",
    "Weekly Performance Reports",
    "Formal Phase-Gate Signoffs",
    "Lessons Learned Document"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <Sliders className="w-4 h-4 text-indigo-600" />
            Flexible Execution Governance
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Project Delivery Methodology Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "The right methodology is the one that delivers. Whether Waterfall, Agile, or Hybrid, we focus on execution discipline."
          </p>
        </div>

        {/* Interactive Method Steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStep === idx 
                  ? 'bg-white shadow-xl border-indigo-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStep === idx ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{step.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{step.title}</h4>
              <p className="text-xs text-gray-500 line-clamp-2">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Focus Breakdown & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                Methodology Operating Pillar
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                Phase {activeStep + 1}: {steps[activeStep].phase} — {steps[activeStep].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {steps[activeStep].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {steps[activeStep].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/40">
                  <Milestone className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-900 to-slate-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Methodology Deliverables
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                We deliver robust, complete frameworks that help organizations retain full transparency over scope, budget, and phase-gate approvals.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-indigo-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span className="font-medium truncate" title={item}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="WATERFALL & HYBRID PROJECT MANAGEMENT"
      title="Execute Structured Projects with Waterfall and Flexible Hybrid Models"
      description="While Agile is perfect for evolving requirements, projects with fixed constraints, compliance mandates, and sequential phases require a different level of control. Unclear dependencies, weak phase-gate governance, and poorly defined milestones lead to delays, quality issues, and scope creep. At TOFU, we support structured Waterfall and flexible Hybrid models that combine Waterfall's predictability with Agile's flexibility to deliver projects successfully."
      whyMattersTitle="Why Project Methodology Matters"
      whyMattersDesc="The right project methodology matches the complexity and requirements of the work. Implementing professional Waterfall and Hybrid models helps organizations define project scope clearly, maintain budget discipline, manage vendor commitments, ensure regulatory compliance, track milestones, and control dependencies. Structured execution drives successful business delivery."
      challenges={[
        "Inflexible project plans",
        "Weak phase-gate reviews",
        "Poor dependency management",
        "Inconsistent vendor delivery",
        "Compliance and audit failures",
        "Frequent schedule delays",
        "Budget overruns",
        "Scope creep",
        "Weak stakeholder communication",
        "Low quality outcomes"
      ]}
      solutions={[
        {
          title: "Structured Waterfall Delivery",
          desc: "Manage projects through defined phases: initiation, planning, execution, monitoring, and closing."
        },
        {
          title: "Hybrid Methodology Setup",
          desc: "Combine Waterfall's structural predictability for planning and budgets with Agile's execution flexibility."
        },
        {
          title: "Phase-Gate Governance",
          desc: "Establish clear review checkpoints to secure formal stakeholder approval before moving to next project phases."
        },
        {
          title: "Critical Path Scheduling",
          desc: "Identify and track critical task sequences to prevent delays and optimize delivery schedules."
        },
        {
          title: "Vendor Contract Integration",
          desc: "Align vendor timelines, SOWs, and milestones with the integrated master project schedule."
        },
        {
          title: "Scope & Change Control",
          desc: "Implement structured change control processes to evaluate, approve, and document adjustments to project scope."
        },
        {
          title: "Integrated Performance Tracking",
          desc: "Track actual performance against approved scope, schedule, and cost baselines using Earned Value Management (EVM)."
        },
        {
          title: "Formal Project Closure",
          desc: "Coordinate deliverable handover, post-implementation reviews, file archival, and lessons learned documentation."
        }
      ]}
      whatsIncluded={[
        "Project Charter",
        "Detailed WBS Map",
        "Project Gantt Baseline",
        "Budget Allocation baseline",
        "Risk Mitigation Register",
        "Quality Management Plan",
        "RACI Matrix Setup",
        "Procurement & SOW details",
        "Weekly Performance Reports",
        "Formal Phase-Gate Signoffs",
        "Lessons Learned Document"
      ]}
      benefits={[
        "Ultimate scope & budget predictability",
        "Robust phase-gate governance & accountability",
        "Optimized cross-team & vendor coordination",
        "High quality deliverables & compliance standards",
        "Clear and structured project closure transition"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Compliance & Regulatory Projects",
        "Hardware & Physical Deliveries",
        "Infrastructure Initiatives",
        "Large Enterprise ERP Rollouts",
        "Procurement & Construction Projects",
        "Government Agency Initiatives",
        "Third-Party Vendor Integrations",
        "Complex Business Restructuring",
        "Fixed-Budget Projects",
        "Traditional PMO Frameworks"
      ]}
      process={[
        {
          title: "1. Initiation & Scoping",
          desc: "Establish the project charter, outline business objectives, and define boundary constraints."
        },
        {
          title: "2. Detailed Planning",
          desc: "Develop integrated Gantt charts, cost baselines, critical paths, and resource plans."
        },
        {
          title: "3. Phase-Gate Execution",
          desc: "Execute project phases with structured quality reviews and formal sign-offs."
        },
        {
          title: "4. Monitoring & Earned Value",
          desc: "Monitor progress using Earned Value Management (EVM) and reporting standards."
        },
        {
          title: "5. Transition & Closure",
          desc: "Complete final handovers, run post-implementation reviews, and document lessons learned."
        }
      ]}
      whyChooseUs={[
        {
          title: "Methodological Versatility",
          desc: "We match the framework to the project requirements—not the other way around."
        },
        {
          title: "Disciplined Phase Governance",
          desc: "Our project managers enforce rigorous quality gates to ensure each phase meets standards."
        },
        {
          title: "Vendor Management Expertise",
          desc: "We align external suppliers and SOW commitments with your master project timeline."
        },
        {
          title: "Accurate Performance Tracking",
          desc: "We use Earned Value metrics to give stakeholders highly transparent schedule and cost tracking."
        },
        {
          title: "Robust Transition Planning",
          desc: "We ensure operations, documentation, and knowledge are handed over completely at project closure."
        }
      ]}
      faqs={[
        {
          q: "What is a Hybrid project methodology?",
          a: "A Hybrid methodology combines Waterfall's structured planning and budget predictability with Agile's iterative execution style."
        },
        {
          q: "When is Waterfall better than Agile?",
          a: "Waterfall is ideal for projects with fixed requirements, regulatory compliance, physical constraints, and clear dependencies."
        },
        {
          q: "How do you handle scope change in Waterfall?",
          a: "Through a formal change control process that evaluates schedule, cost, and risk impacts before approval."
        },
        {
          q: "Can you collaborate with our existing vendors?",
          a: "Yes. We integrate external vendors, SOWs, and milestones into a single integrated master schedule."
        },
        {
          q: "What reporting do you provide?",
          a: "We deliver weekly status reports, milestone logs, EVM cost tracking, and phase-gate reviews."
        }
      ]}
      relatedServices={[
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Agile Project Management", link: "/solutions/project-management/agile-project-management" },
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Risk & Quality Management", link: "/solutions/project-management/risk-quality-management" },
        { title: "Business Consulting", link: "/solutions/business-consulting" }
      ]}
      ctaTitle="Execute Your Most Complex Projects with Total Discipline"
      ctaDesc="Predictable outcomes require structured execution and disciplined methodology. Partner with TOFU to plan, govern, and deliver your critical Waterfall and Hybrid initiatives successfully."
      customSection={customFramework}
    />
  );
}
