import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, ShieldAlert, BadgeCheck, BarChart3 } from 'lucide-react';

export default function RiskQualityManagement() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Identify",
      title: "Risk Discovery",
      desc: "Run structured workshops, review historical files, analyze project scope, and establish the initial project risk register.",
      items: ["Brainstorming Workshops", "Historical File Reviews", "Initial Risk Registers", "Scope Analysis"]
    },
    {
      phase: "Analyze",
      title: "Impact Assessment",
      desc: "Score identified risks qualitatively and quantitatively based on probability, schedule/cost impacts, and priority indices.",
      items: ["Qualitative Scoring", "Quantitative Impacts", "Criticality Scoring", "Priority Mapping"]
    },
    {
      phase: "Mitigate",
      title: "Response Strategy",
      desc: "Develop proactive mitigation strategies, assign clear response owners, and allocate contingency reserves.",
      items: ["Strategy Mapping", "Response Owners Assignment", "Contingency Budgets", "Fallback Planning"]
    },
    {
      phase: "Implement",
      title: "Quality Governance",
      desc: "Enforce rigorous quality gates, perform site or code inspections, align with ISO standards, and audit process compliance.",
      items: ["Quality Gates Enforced", "Process Auditing", "ISO Alignment", "Peer Reviews & Testing"]
    },
    {
      phase: "Control",
      title: "Continuous Mitigation",
      desc: "Monitor ongoing risk triggers, log risk trends, host retrospective review sessions, and adjust response tactics.",
      items: ["Risk Trigger Tracking", "Trend Logging", "Risk Retrospectives", "Mitigation Tuning"]
    }
  ];

  const qualityStandards = [
    "ISO Quality Alignment",
    "Stage-Gate Reviews",
    "Performance Audit Logs",
    "Regulatory Compliance",
    "Acceptance Criteria",
    "Security Vulnerability Audits",
    "Defect Tracking & SLA Control",
    "System & Code Audits",
    "Peer Review Standards",
    "Process Auditing Logs",
    "User Acceptance Validation",
    "Lessons Learned Repository"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <ShieldAlert className="w-4 h-4 text-emerald-600" />
            Security & Excellence Assurance
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Risk & Quality Excellence Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Quality is never an accident—it is always the result of intelligent effort and disciplined risk mitigation."
          </p>
        </div>

        {/* Dynamic Framework Steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStep === idx 
                  ? 'bg-white shadow-xl border-emerald-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStep === idx ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'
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

        {/* Active Phase Details & Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2 block">
                Quality Operating Pillar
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/40">
                  <BadgeCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900 to-teal-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="w-6 h-6 text-emerald-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Quality Standards We Support
                </h4>
              </div>
              <p className="text-xs text-emerald-100 mb-6 leading-relaxed">
                Our strict checklist guarantees compliance, security validation, and thorough performance auditing at every turn.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {qualityStandards.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-emerald-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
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
      badge="RISK & QUALITY MANAGEMENT"
      title="Deliver Projects with Complete Excellence and Zero Surprises"
      description="Every project involves risks and quality constraints. Without proactive risk management and strong quality controls, organizations face budget overruns, missed deadlines, poor deliverables, and regulatory compliance issues. At TOFU, we integrate disciplined Risk and Quality management into the project lifecycle to identify challenges early and ensure deliverables meet high standards of excellence."
      whyMattersTitle="Why Risk & Quality Matter"
      whyMattersDesc="Proactive risk and quality management protects your project investments. Implementing professional risk and quality frameworks helps organizations prevent costly errors, maintain schedule discipline, ensure regulatory compliance, increase stakeholder confidence, optimize project budgets, improve system security, and deliver successful business outcomes. Excellence is built through planning, not luck."
      challenges={[
        "Unforeseen project delays",
        "Costly rework due to errors",
        "Poor deliverable quality",
        "Regulatory compliance failures",
        "Weak risk identification",
        "Missing contingency reserves",
        "Security vulnerabilities",
        "Low user adoption",
        "Inconsistent quality standards",
        "Stakeholder dissatisfaction"
      ]}
      solutions={[
        {
          title: "Risk Identification & Logging",
          desc: "Proactively identify schedule, budget, technical, resource, and external risks early in the project lifecycle."
        },
        {
          title: "Qualitative & Quantitative Analysis",
          desc: "Analyze risks based on probability, business impact, and critical paths to prioritize mitigations."
        },
        {
          title: "Risk Mitigation Planning",
          desc: "Develop proactive response strategies, identify risk owners, and establish contingency plans."
        },
        {
          title: "Quality Assurance (QA) Setup",
          desc: "Establish clear quality standards, inspection checklists, stage-gates, and testing protocols."
        },
        {
          title: "Compliance & Regulatory Auditing",
          desc: "Ensure project processes and deliverables align with industry regulations, security standards, and audits."
        },
        {
          title: "Continuous Risk Monitoring",
          desc: "Monitor risk triggers and trends throughout execution to implement mitigation actions immediately."
        },
        {
          title: "Quality Gates & Reviews",
          desc: "Implement formal reviews at phase completions to ensure deliverables meet quality standards before proceeding."
        },
        {
          title: "Lessons Learned & Optimization",
          desc: "Record risk outcomes and quality metrics to refine processes and prevent future issues."
        }
      ]}
      whatsIncluded={[
        "Risk Assessment Report",
        "Project Risk Register",
        "Mitigation Action Plan",
        "Quality Management Plan",
        "QA Checklist & Protocols",
        "Regulatory Compliance Audit",
        "Phase-Gate Quality Guide",
        "Contingency Reserves Plan",
        "Risk Performance Metrics",
        "Post-Project Review report"
      ]}
      benefits={[
        "Fewer project delays & budget overruns",
        "Consistent delivery of high-quality products",
        "Robust compliance with industry regulations",
        "Strong stakeholder trust and confidence",
        "Efficient, repeatable delivery methodologies"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Regulated Industry Projects",
        "Fintech & Payment Implementations",
        "Healthcare & Biotech Initiatives",
        "Enterprise System Transformations",
        "High-Security Cloud Migrations",
        "Infrastructure & Development",
        "Critical Customer-Facing Platforms",
        "Complex Hardware Integrations",
        "Audit-Sensitive Corporate Programs",
        "Quality-Driven Product Releases"
      ]}
      process={[
        {
          title: "1. Risk & Quality Discovery",
          desc: "Establish project objectives, identify compliance needs, and map initial risk factors."
        },
        {
          title: "2. Analysis & Planning",
          desc: "Score risks, define response actions, establish quality baselines, and draft testing checklists."
        },
        {
          title: "3. Mitigation & QA Execution",
          desc: "Execute risk mitigations, enforce stage-gates, perform reviews, and run QA checks."
        },
        {
          title: "4. Auditing & Control",
          desc: "Audit process compliance, evaluate risk trends, track issues, and adjust mitigation plans."
        },
        {
          title: "5. Validation & Closing",
          desc: "Confirm final deliverables meet quality requirements, complete compliance records, and log learnings."
        }
      ]}
      whyChooseUs={[
        {
          title: "Proactive Risk Prevention",
          desc: "We focus on identifying and preventing issues before they affect your schedule or budget."
        },
        {
          title: "Disciplined Quality Gates",
          desc: "We enforce strict QA checks to ensure project deliverables meet high organizational standards."
        },
        {
          title: "Compliance & Security Expertise",
          desc: "Our risk frameworks align with industry-leading compliance, security, and audit guidelines."
        },
        {
          title: "Transparent Risk Dashboarding",
          desc: "We keep all stakeholders aligned using active risk logs, trend reports, and mitigation status."
        },
        {
          title: "Outcome-Focused QA",
          desc: "We ensure quality aligns with user satisfaction, operational stability, and long-term business value."
        }
      ]}
      faqs={[
        {
          q: "What is a risk register?",
          a: "A risk register is a live document tracking identified project risks, their probability and impact, response owners, and mitigation actions."
        },
        {
          q: "When should risk management begin?",
          a: "Risk management must start during the initiation phase of a project and continue continuously until project closure."
        },
        {
          q: "How do you define project quality?",
          a: "Quality is defined as meeting specified requirements, compliance standards, and stakeholder expectations reliably and securely."
        },
        {
          q: "What happens if a new risk emerges during execution?",
          a: "We log it in the risk register, evaluate schedule and budget impacts immediately, define response actions, and assign owners."
        },
        {
          q: "Can TOFU support external compliance audits?",
          a: "Yes. We set up audit trails, track regulatory compliance, compile process logs, and support third-party audit readiness."
        }
      ]}
      relatedServices={[
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Waterfall & Hybrid Project Management", link: "/solutions/project-management/waterfall-hybrid-project-management" },
        { title: "Project Monitoring & Reporting", link: "/solutions/project-management/project-monitoring-reporting" },
        { title: "Business Strategy Consulting", link: "/solutions/business-consulting/strategy" }
      ]}
      ctaTitle="Protect Your Strategic Investments with Proven Governance"
      ctaDesc="Successful project delivery is built on systematic risk control and uncompromising quality gates. Partner with TOFU to establish robust, professional risk and quality standards for your next critical initiative."
      customSection={customFramework}
    />
  );
}
