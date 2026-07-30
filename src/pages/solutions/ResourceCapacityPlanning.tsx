import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, Users, Briefcase, TrendingUp } from 'lucide-react';

export default function ResourceCapacityPlanning() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Inventory",
      title: "Skills & Capacity",
      desc: "Document team skills, analyze historical capacity baselines, and detail current available operational bandwidth.",
      items: ["Skills Inventory", "Bandwidth Assessment", "Experience Profiles Matrix", "Availability Logging"]
    },
    {
      phase: "Demand",
      title: "Project Forecasting",
      desc: "Estimate workload requirements for incoming projects, map requirements against pipelines, and project needs.",
      items: ["Project Estimates", "Workload Projections", "Pipeline Requirements Map", "Role Demand Profiles"]
    },
    {
      phase: "Match",
      title: "Allocation & Optimization",
      desc: "Optimize allocation of specific specialists to matching tasks, balancing schedules and reducing project risks.",
      items: ["Skill-Role Matching", "Resource Allocation Map", "Optimization Models", "Resource Gap Forecasting"]
    },
    {
      phase: "Monitor",
      title: "Utilization Oversight",
      desc: "Track actual resource utilization metrics, adjust overloaded personnel, and analyze cost burn rates.",
      items: ["Utilization Dashboard", "Workload Balancing Checks", "Burn Rate Tracking", "Performance Feedback Loops"]
    },
    {
      phase: "Optimize",
      title: "Capacity Development",
      desc: "Implement long-term cross-training initiatives, adjust capacity models, and coordinate hiring pipelines.",
      items: ["Cross-Training Roadmaps", "Capacity Model Updates", "Strategic Hiring Alignments", "Upskilling Initiatives"]
    }
  ];

  const deliverables = [
    "Resource Skill Matrix",
    "Capacity Baseline Report",
    "Multi-Project Allocation Map",
    "Demand Forecasting Plan",
    "Real-Time Utilization Dashboard",
    "Workload Balancing Guidelines",
    "Hiring & Staffing Projections",
    "Cross-Training Strategy Roadmap",
    "Onboarding Checklist Guides",
    "Resource Costs Analysis Report"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <Users className="w-4 h-4 text-blue-600" />
            Strategic Talent Management
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Resource Optimization Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "The right people in the right roles at the right time. Resource optimization is the bridge between strategy and execution."
          </p>
        </div>

        {/* Interactive Step Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStep === idx 
                  ? 'bg-white shadow-xl border-blue-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStep === idx ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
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

        {/* Detailed Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2 block">
                Resource Allocation Pillar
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <Briefcase className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 to-indigo-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Optimization Deliverables
                </h4>
              </div>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed">
                We deliver structured multi-project mappings and real-time utilization dashboards to ensure stable team allocation and healthy workloads.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-blue-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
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
      badge="RESOURCE & CAPACITY PLANNING"
      title="Optimize Team Utilization and Drive Sustainable Project Success"
      description="In any project-driven business, people are your most valuable and expensive assets. Poor resource management leads to severe burnout for top performers, team overallocation, resource bottlenecks, and project delays. At TOFU, we build structured Resource and Capacity Planning frameworks to map talent skills, forecast project demands, balance workloads, and maximize delivery efficiency across your organization."
      whyMattersTitle="Why Resource Planning Matters"
      whyMattersDesc="Effective capacity management prevents bottlenecks and keeps projects moving. Professional resource planning helps organizations maximize team utilization, prevent employee burnout, forecast recruitment or contracting needs, control labor budgets, and align right-skilled professionals with complex tasks. When your resource allocation is healthy, project execution remains predictable."
      challenges={[
        "Overloaded top performers",
        "Resource bottlenecks on critical paths",
        "Inconsistent team utilization",
        "High staff turnover & burnout",
        "Unclear skills visibility",
        "Inaccurate task-hour estimates",
        "Budget overruns due to overstaffing",
        "Sudden resource unavailability",
        "Poor multi-project resource sharing",
        "Hiring pipeline uncertainty"
      ]}
      solutions={[
        {
          title: "Skills Inventory Mapping",
          desc: "Create comprehensive databases of team skills, experience levels, certifications, and project preferences."
        },
        {
          title: "Resource Utilization Tracking",
          desc: "Monitor actual work hours against estimates to analyze billable and non-billable utilization rates."
        },
        {
          title: "Multi-Project Allocation Map",
          desc: "Develop centralized scheduling matrices to assign resources across multiple projects without conflicts."
        },
        {
          title: "Demand & Capacity Forecasting",
          desc: "Project staffing requirements based on your sales pipeline, incoming proposals, and current work cycles."
        },
        {
          title: "Workload Balancing",
          desc: "Enforce healthy workload limits to prevent burnout, optimize team focus, and maintain high performance."
        },
        {
          title: "Resource Gap Analysis",
          desc: "Identify critical skill gaps and capacity deficits early to trigger hiring, training, or contractor onboarding."
        },
        {
          title: "Cross-Training Roadmaps",
          desc: "Build organizational backup plans by cross-training team members in high-demand technical skills."
        },
        {
          title: "Labor Cost Optimization",
          desc: "Analyze resource budgets, contractor structures, and team mixtures to optimize overall project cost margins."
        }
      ]}
      whatsIncluded={[
        "Skills Matrix Directory",
        "Resource Capacity Model",
        "Multi-Project Allocation Matrix",
        "Demand Forecast Plan",
        "Utilization Dashboard Setup",
        "Workload Balancing Rules",
        "Staffing & Hiring Projections",
        "Cross-Training Roadmap",
        "Resource Budget Analysis",
        "Onboarding Guide Library"
      ]}
      benefits={[
        "Higher team performance with less burnout",
        "Zero resource bottlenecks on critical projects",
        "Lower project labor costs and contractor fees",
        "Highly predictable hiring and capacity planning",
        "Improved cross-team collaboration and transparency"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Multi-Project IT Departments",
        "Digital Design & Dev Agencies",
        "Professional Service Firms",
        "SaaS Product Engineering Teams",
        "Enterprise PMO Offices",
        "Construction & Engineering Firms",
        "Healthcare Delivery Teams",
        "Consulting Practices",
        "Rapidly Growing Startups",
        "Distributed Remote Organizations"
      ]}
      process={[
        {
          title: "1. Skill & Availability Inventory",
          desc: "Analyze current staff skills, capabilities, labor costs, and existing project commitments."
        },
        {
          title: "2. Demand Profiling",
          desc: "Profile incoming projects, model expected resource-hours by role, and map requirements."
        },
        {
          title: "3. Allocation & Mapping",
          desc: "Create the multi-project allocation matrices and assign people to active roles."
        },
        {
          title: "4. Monitoring & Optimization",
          desc: "Monitor live utilization dashboards, balance workloads, and adjust schedules weekly."
        },
        {
          title: "5. Capacity Alignment",
          desc: "Assess outcomes, trigger training programs, and adjust hiring strategies to support future growth."
        }
      ]}
      whyChooseUs={[
        {
          title: "People-Centric Allocation",
          desc: "We balance business output with employee well-being, keeping teams motivated and stable."
        },
        {
          title: "Predictive Capacity Models",
          desc: "Our models forecast staffing requirements months ahead based on actual data."
        },
        {
          title: "Tool-Agnostic Experts",
          desc: "We build and optimize frameworks in Jira, Smartsheet, ClickUp, or dedicated resource management software."
        },
        {
          title: "Multi-Project Mastery",
          desc: "We specialize in resolving complex resource conflicts across large, shared organizational portfolios."
        },
        {
          title: "Continuous Optimization",
          desc: "We refine allocation structures and estimates continuously to support highly accurate planning."
        }
      ]}
      faqs={[
        {
          q: "What is capacity planning?",
          a: "Capacity planning is the process of determining the resource capacity (e.g., employee work hours) required to meet future project demands."
        },
        {
          q: "What is a healthy resource utilization rate?",
          a: "For project-focused teams, a healthy and sustainable target is 75-80% utilization, allowing room for administrative tasks and learning."
        },
        {
          q: "How do you handle resource conflicts?",
          a: "We resolve conflicts by analyzing project priorities, task criticality, skill matches, and alternative contractor arrangements."
        },
        {
          q: "Do you provide software suggestions?",
          a: "Yes. We help evaluate, select, and configure modern resource management and scheduling platforms."
        },
        {
          q: "Can you help optimize our hiring pipeline?",
          a: "Yes. We use active project demand forecasts to project clear skill requirements and optimal hiring timelines."
        }
      ]}
      relatedServices={[
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Program & Portfolio Management", link: "/solutions/project-management/program-portfolio-management" },
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Project Monitoring & Reporting", link: "/solutions/project-management/project-monitoring-reporting" },
        { title: "Process Improvement & Optimization", link: "/solutions/business-consulting/process-improvement" }
      ]}
      ctaTitle="Optimize Your Talent to Maximize Project Outcomes"
      ctaDesc="Stable execution is impossible without proper resource scheduling and capacity planning. Partner with TOFU to establish structured resource frameworks that protect your people, reduce overheads, and deliver projects successfully."
      customSection={customFramework}
    />
  );
}
