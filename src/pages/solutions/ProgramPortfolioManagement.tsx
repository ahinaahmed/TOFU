import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, Milestone, Layers, Network } from 'lucide-react';

export default function ProgramPortfolioManagement() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Align",
      title: "Strategic Alignment",
      desc: "Define corporate goals, map investments to strategic priorities, draft balanced scorecards, and design prioritization matrices.",
      items: ["Corporate Goals Mapping", "Balanced Scorecards", "Prioritization Matrices", "Investment Alignment"]
    },
    {
      phase: "Govern",
      title: "Portfolio Governance",
      desc: "Establish investment stage-gates, configure clear project intake criteria, design resource-conflict rules, and detail escalation paths.",
      items: ["Investment Gates Setup", "Project Intake Rules", "Resource Conflict Rules", "Escalation Workflows"]
    },
    {
      phase: "Execute",
      title: "Program Execution",
      desc: "Identify interdependency maps, coordinate cross-project delivery programs, track portfolio metrics, and plan capacity.",
      items: ["Interdependency Mapping", "Cross-Project Coordination", "Portfolio KPI Tracking", "Capacity Allocation"]
    },
    {
      phase: "Verify",
      title: "Value Management",
      desc: "Analyze business ROI, audit benefit realization maps against actual performance, and review project cost-benefits.",
      items: ["Business ROI Evaluations", "Benefit Realization Audits", "Cost-Benefit Calculations", "Post-Project Reviews"]
    },
    {
      phase: "Optimize",
      title: "Portfolio Rebalancing",
      desc: "Perform quarterly rebalancing reviews, cancel non-performing initiatives, optimize resource pools, and refine operational standards.",
      items: ["Quarterly Rebalancing", "Underperformer De-scoping", "Resource Pool Tuning", "Operational Optimization"]
    }
  ];

  const deliverables = [
    "Corporate Strategic Alignment Map",
    "Project Prioritization Criteria Matrix",
    "Portfolio Intake Workflow Guide",
    "Multi-Project Master Gantt Timeline",
    "Resource Capacity & Allocation Model",
    "Interdependency Mapping Database",
    "Earned Value Portfolio Performance Report",
    "Quarterly Portfolio Rebalancing Report",
    "Benefit Realization Audit Log",
    "Executive Portfolio Performance Dashboard"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <Network className="w-4 h-4 text-indigo-600" />
            Enterprise Strategic Guidance
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Strategic Portfolio Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Doing projects right is important. Doing the right projects is strategic. We align your project investments with your corporate vision."
          </p>
        </div>

        {/* Dynamic Step Navigation */}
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

        {/* Detailed Operating Pillar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                Portfolio Optimization Pillar
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                Phase {activeStep + 1}: {steps[activeStep].phase} — {steps[activeStep].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {steps[activeStep].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100">
              {steps[activeStep].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/40">
                  <Milestone className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Portfolio Deliverables
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                We deliver robust multi-project master roadmaps and prioritization grids to align execution directly with strategic business objectives.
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
      badge="PROGRAM & PORTFOLIO MANAGEMENT"
      title="Align Multi-Project Investments and Drive Strategic Business Outcomes"
      description="Managing multiple related projects (programs) or your entire set of strategic investments (portfolios) requires a level of oversight that goes beyond individual task tracking. Fragmented reporting, resource conflicts across departments, weak prioritization, and lack of benefit tracking can waste budgets on initiatives that do not support your corporate goals. At TOFU, we build Program and Portfolio Management frameworks to maximize strategic ROI and govern execution across all enterprise programs."
      whyMattersTitle="Why Portfolio Management Matters"
      whyMattersDesc="Strong portfolio management translates corporate strategy into successful project delivery. Implementing professional program and portfolio structures helps organizations select the right projects, maximize strategic ROI, optimize resource utilization across initiatives, manage interdependencies, reduce portfolio-wide risk, and improve executive visibility. Your project investments must align with your business vision."
      challenges={[
        "Fragmented project management and reporting",
        "Resource conflicts across multiple initiatives",
        "Inefficient project intake and prioritization",
        "Investing in projects that do not match strategy",
        "Unmanaged technical interdependencies",
        "Weak tracking of actual business ROI",
        "Low accountability and governance metrics",
        "Executive decision-making based on delayed data",
        "High project failure rates in large programs",
        "Lack of portfolio-wide risk oversight"
      ]}
      solutions={[
        {
          title: "Strategic Portfolio Alignment",
          desc: "Align your project investments directly with high-level corporate goals, budgets, and growth strategies."
        },
        {
          title: "Structured Project Intake & Selection",
          desc: "Implement standardized criteria and prioritization scorecards to evaluate, approve, and schedule incoming project requests."
        },
        {
          title: "Multi-Project Interdependency Mapping",
          desc: "Track and manage technical and resource dependencies across various projects within programs to prevent delays."
        },
        {
          title: "Program Governance & Oversight",
          desc: "Manage related projects as an integrated program to optimize resource usage, budgets, and delivery speeds."
        },
        {
          title: "Cross-Portfolio Resource Allocation",
          desc: "Optimize talent and capital allocation across multiple projects to support critical strategic initiatives."
        },
        {
          title: "Benefit Realization & ROI Tracking",
          desc: "Audit post-project outcomes against baseline business cases to verify real return on investment (ROI)."
        },
        {
          title: "Executive Portfolio Dashboards",
          desc: "Build real-time dashboards to give leadership complete visibility into portfolio progress, costs, and risks."
        },
        {
          title: "Quarterly Portfolio Rebalancing",
          desc: "Perform periodic reviews of active projects to stop non-performing initiatives and reallocate resources."
        }
      ]}
      whatsIncluded={[
        "Strategic Alignment Matrix",
        "Project Intake & Selection Guide",
        "Prioritization Scoring Model",
        "Portfolio Master Gantt",
        "Interdependency Map",
        "Portfolio Resource Capacity Model",
        "Quarterly Rebalancing Report",
        "Benefit Realization Register",
        "Portfolio Risk Assessment",
        "Executive Dashboard Setup"
      ]}
      benefits={[
        "Direct alignment of projects with business strategy",
        "Maximum strategic ROI and minimized project waste",
        "Optimized resource scheduling across multiple programs",
        "Highly accurate, real-time executive visibility",
        "Proactive management of portfolio-wide risks"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Enterprise Organizations",
        "Large Corporate Divisions",
        "Project Management Offices (PMOs)",
        "Financial & Investment Directors",
        "Government Agency Programs",
        "Technology Companies with multiple products",
        "Healthcare Systems & Networks",
        "Multi-Location Businesses",
        "Private Equity Portfolios",
        "Organizations managing many concurrent projects"
      ]}
      process={[
        {
          title: "1. Alignment & Diagnostics",
          desc: "Review business strategy, identify existing projects, and map current resource utilization."
        },
        {
          title: "2. Intake & Scoring Design",
          desc: "Build the intake workflow and prioritization matrices to evaluate project requests."
        },
        {
          title: "3. Portfolio Mapping & Governance",
          desc: "Develop master master schedules, map dependencies, and assign cross-project resources."
        },
        {
          title: "4. Execution & KPI Monitoring",
          desc: "Monitor portfolio health using real-time dashboards, EVM metrics, and cost tracking."
        },
        {
          title: "5. Value Realization & Rebalancing",
          desc: "Verify project business cases, audit actual ROI, and rebalance resources quarterly."
        }
      ]}
      whyChooseUs={[
        {
          title: "Strategic Investment Focus",
          desc: "We focus on selecting and delivering the right projects to maximize your business ROI."
        },
        {
          title: "Enterprise Governance Expertise",
          desc: "Our consultants have managed major corporate programs and portfolios across diverse sectors."
        },
        {
          title: "Practical, Scalable Frameworks",
          desc: "We build governance systems that are easy to adopt and scale as your organization grows."
        },
        {
          title: "Unified, Multi-Project Tracking",
          desc: "We create cohesive dashboards that pull data from various projects for centralized tracking."
        },
        {
          title: "Business Outcome Alignment",
          desc: "We measure success by strategic goals and actual benefit realization—not just task completions."
        }
      ]}
      faqs={[
        {
          q: "What is the difference between a project, program, and portfolio?",
          a: "A project is a single temporary initiative. A program is a group of related projects managed together for efficiency. A portfolio is the complete set of projects and programs aligned with business strategy."
        },
        {
          q: "What is a project intake process?",
          a: "An intake process is a standard workflow for receiving, evaluating, prioritizing, and approving new project proposals before execution."
        },
        {
          q: "How do you map project interdependencies?",
          a: "We map milestones, resource requirements, and technical deliverables across projects using master Gantt charts and database tracking."
        },
        {
          q: "Do you help with strategic planning?",
          a: "Yes. We help translate high-level corporate strategies into clear project roadmaps and priority portfolios."
        },
        {
          q: "Can you help balance resources across projects?",
          a: "Absolutely. We configure centralized capacity planning systems to allocate resources across projects without scheduling conflicts."
        }
      ]}
      relatedServices={[
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Resource & Capacity Planning", link: "/solutions/project-management/resource-capacity-planning" },
        { title: "Project Monitoring & Reporting", link: "/solutions/project-management/project-monitoring-reporting" },
        { title: "Business Strategy Consulting", link: "/solutions/business-consulting/strategy" }
      ]}
      ctaTitle="Govern Your Project Investments with Absolute Strategic Control"
      ctaDesc="Predictable corporate growth is built on disciplined project selection, governance, and benefit tracking. Partner with TOFU to establish professional program and portfolio systems that align execution with your strategic vision."
      customSection={customFramework}
    />
  );
}
