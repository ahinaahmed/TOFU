import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, ShieldAlert, Zap, Activity } from 'lucide-react';

export default function ProjectRecoveryRescue() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Diagnose",
      title: "Health Audit",
      desc: "Perform deep technical and operational audits, run stakeholder interviews, and identify the root causes of failure.",
      items: ["Technical Audit", "Stakeholder Interviews", "Variance Diagnostics", "Root Cause Analysis"]
    },
    {
      phase: "Stabilize",
      title: "Control Boundaries",
      desc: "Impose immediate schedule control, manage critical communication channels, and restructure scope priorities.",
      items: ["Critical Pause Check", "Scope Restructuring", "Resource Realignment", "Crisis Communication"]
    },
    {
      phase: "Re-Plan",
      title: "New Baseline",
      desc: "Develop a revised master schedule, re-baseline budgets, establish realistic milestones, and detail risk responses.",
      items: ["Revised Gantt Baseline", "New Budget Baselines", "Milestones Re-Agreement", "Risk Response Plan"]
    },
    {
      phase: "Execute",
      title: "Revitalized Launch",
      desc: "Re-launch project with deep team alignment, implement daily tracking, and enforce quality gate checkpoints.",
      items: ["Revitalized Kickoff", "Daily Standup Controls", "Weekly Trend Monitoring", "Enforced Quality Gates"]
    },
    {
      phase: "Handover",
      title: "Transition Success",
      desc: "Audit recovery outcomes, validate deliverables compliance, transition project back to standard operations.",
      items: ["Success Audit Validation", "Deliverables Compliance", "Standard Ops Handover", "Lessons Learned Review"]
    }
  ];

  const deliverables = [
    "Technical & Operational Audit Report",
    "Root Cause Diagnostic Assessment",
    "Scope Re-structuring Matrix",
    "Revised Gantt Baseline Timeline",
    "New Project Budget Baseline",
    "Critical Resource Realignment Plan",
    "Crisis Stakeholder Communication Plan",
    "Active Risk Response Playbook",
    "Executive Recovery status Dashboard",
    "Lessons Learned & Preventative Guide"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <Activity className="w-4 h-4 text-rose-600 animate-pulse" />
            Project Salvage & Turnaround
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Project Recovery Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Projects don't fail when they get into trouble—they fail when they stay in trouble. We restore health, focus, and momentum."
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
                  ? 'bg-white shadow-xl border-rose-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStep === idx ? 'bg-rose-600 text-white' : 'bg-gray-100 text-gray-600'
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

        {/* Detailed Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 mb-2 block">
                Rescue Operating Pillar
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-rose-50/50 p-3 rounded-xl border border-rose-100/40">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-rose-950 to-slate-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-rose-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Rescue Deliverables
                </h4>
              </div>
              <p className="text-xs text-rose-100 mb-6 leading-relaxed">
                We deliver precise diagnostic assessments and re-scoped execution blueprints designed to quickly pull delayed initiatives back from crisis.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-rose-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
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
      badge="PROJECT RECOVERY & RESCUE"
      title="Turn Around Struggling Projects and Deliver with Certainty"
      description="Even with the best intentions, projects can get off track. Severe technical delays, unexpected budget overruns, fractured stakeholder relationships, and unmanaged risks can leave critical initiatives near collapse. At TOFU, we specialize in diagnosing, stabilizing, planning, and rescuing failing or delayed projects, turning crisis into successful, structured delivery."
      whyMattersTitle="Why Project Recovery Matters"
      whyMattersDesc="Continuing with a failing project plan escalates costs and wastes valuable team effort. Professional project recovery helps organizations protect their investments, identify root causes of delay, restore team focus, re-establish stakeholder trust, baseline realistic schedules, control resource workloads, and deliver successful outcomes. Rescue today ensures delivery tomorrow."
      challenges={[
        "Severe schedule delays",
        "Uncontrolled budget overruns",
        "Fractured stakeholder communication",
        "High team frustration and turnover",
        "Vague requirements and scope creep",
        "Persistent technical or quality failures",
        "Low accountability and clear metrics",
        "Unrealistic original milestone plans",
        "Unresolved resource bottlenecks",
        "Critical path failure risk"
      ]}
      solutions={[
        {
          title: "Comprehensive Project Audits",
          desc: "Analyze project health, financials, codebases, vendor commitments, and schedules to isolate root causes of delay."
        },
        {
          title: "Scope Re-evaluation & Prioritization",
          desc: "Audit the project backlog to separate essential features from non-critical requirements to speed up initial releases."
        },
        {
          title: "Resource & Bandwidth Alignment",
          desc: "Reassign team members and secure technical specialists to resolve bottlenecks on critical execution paths."
        },
        {
          title: "Integrated Schedule Re-baselining",
          desc: "Develop realistic, data-backed Gantt charts and milestones agreed upon by both developers and executives."
        },
        {
          title: "Crisis Stakeholder Alignment",
          desc: "Coordinate communications to align project teams, sponsors, and vendors around realistic delivery targets."
        },
        {
          title: "Proactive Risk Mitigations",
          desc: "Re-evaluate project risks, establish solid backup options, and manage contingency budgets rigorously."
        },
        {
          title: "Strict Quality-Gate Integration",
          desc: "Enforce rigorous QA reviews and automated testing checkpoints to prevent technical debt from slowing execution."
        },
        {
          title: "Post-Recovery Transition Guides",
          desc: "Support teams after project health is restored, transitioning the initiative into a standard operating model."
        }
      ]}
      whatsIncluded={[
        "Project Health Audit report",
        "Root Cause Analysis Log",
        "Scope Re-scoping Matrix",
        "Revised Gantt Schedule",
        "New Cost Baseline Budget",
        "Resource Realignment Plan",
        "Stakeholder Communication Guide",
        "Recovery Risk Register",
        "Executive Status Dashboard",
        "Lessons Learned Preventative report"
      ]}
      benefits={[
        "Rapid turnaround of struggling project schedules",
        "Stabilized budgets and controlled burn rates",
        "Rebuilt stakeholder and executive confidence",
        "Clear, realistic milestone forecasting",
        "Lessons learned to protect future initiatives"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Severely Delayed IT Integrations",
        "Failing Enterprise ERP/CRM Rollouts",
        "Over-Budget Software Projects",
        "High-Risk Product Launches",
        "Staggered Compliance Audits",
        "Critical Projects with Broken Vendor Relationships",
        "Initiatives struggling with high team turnover",
        "Complex Systems with persistent quality issues",
        "Projects requiring independent evaluation",
        "Business Transformations in crisis"
      ]}
      process={[
        {
          title: "1. Diagnosis",
          desc: "Analyze active project metrics, interview stakeholders, audit technical quality, and pinpoint reasons for delays."
        },
        {
          title: "2. Stabilization",
          desc: "Implement immediate schedule controls, communicate clearly with sponsors, and prioritize critical deliverables."
        },
        {
          title: "3. Re-Planning",
          desc: "Develop revised master Gantt charts, re-baseline budgets, outline critical paths, and align resources."
        },
        {
          title: "4. Execution Control",
          desc: "Relaunch the project, establish daily monitoring, track velocity, and enforce strict quality gates."
        },
        {
          title: "5. Handover",
          desc: "Verify recovered deliverables meet criteria, complete reviews, and return the project to normal operations."
        }
      ]}
      whyChooseUs={[
        {
          title: "Objective, Independent Assessment",
          desc: "We analyze project failure points with complete objectivity and professional analytical depth."
        },
        {
          title: "Fast Control Implementation",
          desc: "We implement immediate crisis control and communication structures within days to stabilize operations."
        },
        {
          title: "Expert Delivery Profiles",
          desc: "Our consultants have led multi-million dollar corporate project turnarounds across various complex sectors."
        },
        {
          title: "Action-Oriented Plans",
          desc: "We focus on real-world, high-value tasks and clear accountability—not just extensive paperwork."
        },
        {
          title: "Sustainable Execution Focus",
          desc: "We build healthy project management practices so recovered initiatives continue successfully."
        }
      ]}
      faqs={[
        {
          q: "How do you define a failing project?",
          a: "A project is considered failing if it has severe, unmanaged schedule delays, massive budget overruns, broken stakeholder communication, or continuous quality issues."
        },
        {
          q: "How fast can TOFU start a project rescue?",
          a: "We can deploy diagnostic specialists within days to begin analyzing the project's health and establishing crisis controls."
        },
        {
          q: "Does project rescue require halting all development?",
          a: "Not necessarily. We implement targeted interventions to maintain critical momentum while analyzing and adjusting processes."
        },
        {
          q: "Can you manage external vendors during recovery?",
          a: "Yes. We integrate, align, and govern all external suppliers to ensure compliance with SOW parameters."
        },
        {
          q: "Will we need to change our project tools?",
          a: "Usually, no. We optimize and adjust the configurations of your existing software, such as Jira, Azure DevOps, or Smartsheet."
        }
      ]}
      relatedServices={[
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Risk & Quality Management", link: "/solutions/project-management/risk-quality-management" },
        { title: "Project Monitoring & Reporting", link: "/solutions/project-management/project-monitoring-reporting" },
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Business Performance Review", link: "/solutions/business-consulting/performance-review" }
      ]}
      ctaTitle="Restore Control and Deliver Your Critical Projects successfully"
      ctaDesc="Don't let project delays compromise your business objectives or waste investments. Partner with TOFU to diagnose failure points, stabilize operations, and steer your project back to successful execution."
      customSection={customFramework}
    />
  );
}
