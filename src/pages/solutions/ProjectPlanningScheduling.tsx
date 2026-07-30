import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, ChevronRight, FileText } from 'lucide-react';

export default function ProjectPlanningScheduling() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Discover",
      title: "Discovery Phase",
      desc: "Understand high-level business objectives, stakeholder expectations, project requirements, and operational constraints.",
      items: ["Business Objectives", "Stakeholder Expectations", "Project Requirements"]
    },
    {
      phase: "Define",
      title: "Scope Formulation",
      desc: "Document and finalize core deliverables, define clear boundaries of work, define success metrics, and list constraints.",
      items: ["Scope & Boundaries", "Key Deliverables", "Success Criteria", "Constraints Mapping"]
    },
    {
      phase: "Plan",
      title: "Detailed Blueprint",
      desc: "Build out the work breakdown structure, Gantt charts, milestone roadmaps, resource allocation, and key dependencies.",
      items: ["Work Breakdown (WBS)", "Milestones & Timelines", "Resource Plan", "Dependencies Map"]
    },
    {
      phase: "Validate",
      title: "Review & Optimize",
      desc: "Review draft schedules with leadership, assess risks and single points of failure, optimize resources, and secure approvals.",
      items: ["Stakeholder Review", "Risk Assessment", "Plan Optimization", "Approved Baselines"]
    },
    {
      phase: "Execute",
      title: "Execution Kickoff",
      desc: "Conduct official kickoff sessions, transition plan into active tracking tool, set up dashboards, and establish control logs.",
      items: ["Project Kickoff", "Delivery Readiness", "Dashboard Setup", "Continuous Monitoring"]
    }
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
            The Foundation of Success
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Project Planning Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Projects don't fail because teams work hard—they fail because they start without a clear plan."
          </p>
        </div>

        {/* Dynamic Framework Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-12">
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
              <h4 className="font-bold text-gray-900 text-sm mb-2">{step.title}</h4>
              <p className="text-xs text-gray-500 line-clamp-2">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Phase Action Details */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                Active Phase Focus
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                Phase {activeStep + 1}: {steps[activeStep].phase} — {steps[activeStep].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {steps[activeStep].desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {steps[activeStep].items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-5 bg-indigo-50/50 p-6 rounded-[24px] border border-indigo-100/60">
              <h4 className="font-bold text-indigo-950 text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                Planning Deliverables Produced
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Project Charter",
                  "Business Case Review",
                  "Scope Statement",
                  "Work Breakdown Structure",
                  "Project Schedule (Gantt)",
                  "Milestone Roadmap",
                  "Resource Plan",
                  "RACI Matrix Plan",
                  "Risk Register",
                  "Assumption Log",
                  "Communication Plan",
                  "Executive Dashboard"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></span>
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
      badge="PROJECT PLANNING & SCHEDULING"
      title="Plan Every Project with Clarity, Confidence, and Control"
      description="Successful projects begin with a solid plan. Without a clear roadmap, organizations often face missed deadlines, budget overruns, resource conflicts, and unnecessary risks. At TOFU, we create comprehensive project plans that define scope, timelines, milestones, resources, dependencies, and deliverables."
      whyMattersTitle="Why Project Planning Matters"
      whyMattersDesc="A well-planned project is easier to manage and more likely to succeed. Professional project planning helps organizations define project scope clearly, establish realistic timelines, allocate resources effectively, reduce project risks, improve stakeholder alignment, control project costs, increase delivery confidence, and improve execution efficiency. Planning today prevents problems tomorrow."
      challenges={[
        "Unclear project scope",
        "Unrealistic deadlines",
        "Poor resource allocation",
        "Undefined responsibilities",
        "Weak milestone planning",
        "Missing dependencies",
        "Frequent project delays",
        "Scope creep",
        "Budget uncertainty",
        "Limited project visibility"
      ]}
      solutions={[
        {
          title: "Project Scope Definition",
          desc: "Clearly define project objectives, deliverables, boundaries, assumptions, constraints, and success criteria."
        },
        {
          title: "Work Breakdown Structure (WBS)",
          desc: "Break large projects into manageable tasks, work packages, and deliverables for better execution."
        },
        {
          title: "Project Scheduling",
          desc: "Develop realistic project schedules with milestones, dependencies, deadlines, and critical paths."
        },
        {
          title: "Milestone Planning",
          desc: "Identify key project checkpoints that help monitor progress and ensure timely delivery."
        },
        {
          title: "Resource Planning",
          desc: "Allocate people, budgets, tools, and equipment efficiently across the project lifecycle."
        },
        {
          title: "Dependency Management",
          desc: "Identify relationships between tasks to prevent bottlenecks and maintain smooth execution."
        },
        {
          title: "Project Baseline Development",
          desc: "Establish approved scope, schedule, and cost baselines to measure project performance throughout execution."
        },
        {
          title: "Schedule Optimization",
          desc: "Review and optimize project timelines to improve efficiency while balancing risk, quality, and available resources."
        }
      ]}
      whatsIncluded={[
        "Project Charter",
        "Scope Statement",
        "Work Breakdown Structure (WBS)",
        "Project Schedule",
        "Milestone Plan",
        "Resource Allocation Plan",
        "Dependency Map",
        "Risk Register",
        "Communication Plan",
        "Executive Project Summary"
      ]}
      benefits={[
        "Better project visibility & tracking",
        "Improved team coordination & clear responsibilities",
        "Higher delivery confidence & predictability",
        "Optimized resource utilization & less waste",
        "Proactive risk management and fewer delays"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Digital Transformation Projects",
        "Software Development Teams",
        "Website & Mobile App Projects",
        "Enterprise System Implementations",
        "Construction & Logistics Projects",
        "Government Initiatives",
        "Healthcare Projects",
        "Educational Programs",
        "NGO Projects",
        "Corporate Business Initiatives"
      ]}
      process={[
        {
          title: "1. Project Discovery",
          desc: "Understand business goals, stakeholders, project requirements, constraints, and expected outcomes."
        },
        {
          title: "2. Scope Definition",
          desc: "Document deliverables, objectives, assumptions, exclusions, and project success criteria."
        },
        {
          title: "3. Planning & Scheduling",
          desc: "Develop timelines, milestones, dependencies, work breakdown structures, and resource allocation plans."
        },
        {
          title: "4. Validation",
          desc: "Review the project plan with stakeholders, adjust assumptions, and confirm execution readiness."
        },
        {
          title: "5. Project Readiness",
          desc: "Finalize planning documentation and prepare the project team for successful execution."
        }
      ]}
      whyChooseUs={[
        {
          title: "Strategic Planning Approach",
          desc: "We align every project plan with your business objectives—not just technical requirements."
        },
        {
          title: "Realistic Scheduling",
          desc: "Our timelines are practical, achievable, and built around available resources and project priorities."
        },
        {
          title: "Risk-Aware Planning",
          desc: "Potential risks and dependencies are identified early to reduce delays and unexpected issues."
        },
        {
          title: "Stakeholder Alignment",
          desc: "We ensure everyone shares a common understanding of project goals, responsibilities, and timelines."
        },
        {
          title: "Execution-Focused Planning",
          desc: "Every plan is designed to support smooth implementation—not just documentation."
        }
      ]}
      faqs={[
        {
          q: "Can TOFU create a project plan if development hasn't started?",
          a: "Yes. In fact, planning before execution is one of the best ways to reduce risk and improve project outcomes."
        },
        {
          q: "Do you use Agile or Waterfall planning?",
          a: "We support Agile, Waterfall, and Hybrid methodologies depending on your project's complexity and business needs."
        },
        {
          q: "Will we receive editable planning documents?",
          a: "Yes. All planning documents can be delivered in editable formats for ongoing project management."
        },
        {
          q: "Can you work with our existing project team?",
          a: "Absolutely. We collaborate with internal teams, external vendors, and stakeholders to create realistic and actionable project plans."
        },
        {
          q: "Can TOFU also manage project execution?",
          a: "Yes. We can continue supporting your project through execution, monitoring, reporting, and successful delivery."
        }
      ]}
      relatedServices={[
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Risk & Quality Management", link: "/solutions/project-management/risk-quality-management" },
        { title: "Resource & Capacity Planning", link: "/solutions/project-management/resource-capacity-planning" },
        { title: "Project Monitoring & Reporting", link: "/solutions/project-management/project-monitoring-reporting" },
        { title: "Business Consulting", link: "/solutions/business-consulting" }
      ]}
      ctaTitle="Every Successful Project Begins with a Great Plan"
      ctaDesc="The quality of your execution depends on the quality of your planning. Partner with TOFU to create structured project plans that reduce uncertainty, improve collaboration, and increase the likelihood of project success."
      customSection={customFramework}
    />
  );
}
