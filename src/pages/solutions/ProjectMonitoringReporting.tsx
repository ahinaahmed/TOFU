import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, LineChart, Cpu, Presentation } from 'lucide-react';

export default function ProjectMonitoringReporting() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Connect",
      title: "Data Integration",
      desc: "Integrate disparate project tools, connect data sources, set up automated APIs, and establish manual update rules.",
      items: ["Jira / ClickUp Connections", "Database Integrations", "API Automation Setup", "Manual Update Rules"]
    },
    {
      phase: "Track",
      title: "Metric Capturing",
      desc: "Track critical performance indexes across schedules, financials, active risk levels, and output quality baselines.",
      items: ["Schedule KPIs", "Financial Budget Metrics", "Risk Levels Monitoring", "Quality Index Tracking"]
    },
    {
      phase: "Analyze",
      title: "Predictive Analytics",
      desc: "Run schedule and cost variance assessments, compile Earned Value Management, and analyze trends.",
      items: ["Variance Assessments", "EVM Calculations", "Trend Trend Analytics", "Root Cause Appraisals"]
    },
    {
      phase: "Present",
      title: "Stakeholder Dashboards",
      desc: "Design real-time executive dashboards, publish periodic status reports, and customize viewing templates.",
      items: ["Real-Time Dashboards", "Executive Status Reports", "Stakeholder Matrix Filters", "KPI Presenter Templates"]
    },
    {
      phase: "Action",
      title: "Insight Activation",
      desc: "Convert analytical data into operational updates, decision logs, change approvals, and feedback loops.",
      items: ["Decision Logs Tracking", "Change Controls", "Operational Course Corrections", "Feedback Action Loops"]
    }
  ];

  const deliverables = [
    "Real-Time Executive Dashboard",
    "EVM Variance Performance Reports",
    "Schedule Burnup/Burndown Logs",
    "Risk Trend Status Board",
    "Financial Cost-Variance Matrix",
    "Milestone Progress Trackers",
    "Weekly PMO Performance Summaries",
    "Decisions & Escalations Registry",
    "Change Control Request Log",
    "Lessons Learned Database"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <LineChart className="w-4 h-4 text-indigo-600 animate-pulse" />
            Empowering Decision-Making
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Project Intelligence Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Data is only useful if it leads to decisions. We turn complex project metrics into clear business insights."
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

        {/* Active Phase Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                Intelligence Operating Pillar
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
                  <Cpu className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Presentation className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Monitoring Deliverables
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                We deliver comprehensive metrics systems and interactive status logs that clarify real-time trends for executives.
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
      badge="PROJECT MONITORING & REPORTING"
      title="Track Project Progress with Absolute Accuracy and Real-Time Visibility"
      description="Many organizations run large-scale projects without transparent tracking. Delayed data, subjective status reviews, and lack of KPI tracking make it very difficult to spot problems early. By the time an issue reaches executive attention, budgets are often exceeded and deadlines are missed. At TOFU, we build real-time monitoring and reporting frameworks to give you transparent, metrics-driven visibility across your project portfolio."
      whyMattersTitle="Why Project Monitoring Matters"
      whyMattersDesc="Data-driven monitoring prevents expensive project surprises. Implementing professional reporting structures helps organizations identify issues early, make informed decisions, track budgets accurately, maintain schedule discipline, improve stakeholder accountability, and increase stakeholder trust. Complete visibility ensures consistent business delivery."
      challenges={[
        "Delayed or out-of-date progress data",
        "Subjective or biased status reporting",
        "Lack of standardized project KPIs",
        "Unforeseen budget overruns",
        "Missed milestones on critical paths",
        "Uncontrolled scope creep",
        "Weak stakeholder communication",
        "Manual, time-consuming report compilation",
        "Low accountability in project teams",
        "Limited executive oversight and transparency"
      ]}
      solutions={[
        {
          title: "Real-Time Project Dashboards",
          desc: "Configure interactive dashboards in Jira, ClickUp, PowerBI, or Smartsheet to track progress instantly."
        },
        {
          title: "Standardized KPI Frameworks",
          desc: "Define, track, and analyze performance indicators across schedule variance, budgets, risk, and resource health."
        },
        {
          title: "Earned Value Management (EVM)",
          desc: "Implement professional tracking metrics to analyze actual schedule and budget variances against baseline plans."
        },
        {
          title: "Milestone Tracking Systems",
          desc: "Track critical deadlines and deliverables on critical paths to identify potential schedule bottlenecks early."
        },
        {
          title: "Executive Status Summaries",
          desc: "Compile concise, executive-ready reports that emphasize accomplishments, milestones, risks, and pending decisions."
        },
        {
          title: "Budget Burn Rate Analysis",
          desc: "Audit actual labor costs and vendor expenses to project remaining budgets and prevent financial overruns."
        },
        {
          title: "Structured Change Control Tracking",
          desc: "Log and monitor change requests, evaluating their impact on project scope, cost, and timelines before approval."
        },
        {
          title: "Decisions & Escalations Registry",
          desc: "Maintain formal logs of key decisions, pending questions, action items, and risk escalations to drive accountability."
        }
      ]}
      whatsIncluded={[
        "Live KPI Dashboard Setup",
        "Standard Progress Templates",
        "Weekly Executive Reports",
        "EVM Performance Matrix",
        "Milestone Status Logs",
        "Budget Burn Rate Audits",
        "Change Control Logs",
        "Decisions & Action Items Log",
        "Risk Trigger Reports",
        "Lessons Learned Summaries"
      ]}
      benefits={[
        "Fewer project delays & budget surprises",
        "Clear, data-driven executive decision-making",
        "Consistent accountability across team members",
        "Highly efficient, automated report workflows",
        "Higher stakeholder alignment and confidence"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Enterprise Portfolio Management",
        "Governing Boards & PMOs",
        "Financial & Budget Controllers",
        "Venture Capital and Investor Portfolios",
        "Government Procurement Programs",
        "Large-Scale Product Launches",
        "Compliance-Driven Operations",
        "Complex Multi-Vendor Integrations",
        "Growth-Focused Scaleups",
        "Distributed Engineering Teams"
      ]}
      process={[
        {
          title: "1. KPI & Source Definition",
          desc: "Map existing project software, identify required metrics, and establish targets."
        },
        {
          title: "2. Tracking System Setup",
          desc: "Configure tracking platforms, automate APIs, and distribute standard templates."
        },
        {
          title: "3. Analysis & Variance Tracking",
          desc: "Monitor progress, calculate schedule/cost variances weekly, and identify trends."
        },
        {
          title: "4. Dashboard & Status Presenting",
          desc: "Publish live dashboards, compile weekly executive updates, and review milestones."
        },
        {
          title: "5. Feedback & Course Correction",
          desc: "Present findings, align leadership, approve change orders, and adapt plans."
        }
      ]}
      whyChooseUs={[
        {
          title: "Metrics-Driven Management",
          desc: "We focus on objective, verifiable data and EVM indicators—not vague progress descriptions."
        },
        {
          title: "Automated Report Compilation",
          desc: "We build systems that collect data automatically, reducing administrative workload."
        },
        {
          title: "Executive-Ready Presentation",
          desc: "Our reports translate complex technical metrics into clear business insights."
        },
        {
          title: "Early Bottleneck Alerts",
          desc: "We identify schedule slip and budget trends weeks before they affect milestones."
        },
        {
          title: "Tool Integration Expertise",
          desc: "We are experts in linking Jira, PowerBI, Smartsheet, Monday, and other tracking software."
        }
      ]}
      faqs={[
        {
          q: "What is Earned Value Management (EVM)?",
          a: "EVM is a standard project management metric that integrates scope, schedule, and cost performance to analyze variances objectively."
        },
        {
          q: "How often should progress reports be published?",
          a: "We recommend weekly status summaries for delivery teams and monthly KPI reviews for executive leadership."
        },
        {
          q: "Can you combine data from multiple platforms?",
          a: "Yes. We configure data integrations to compile metrics from Jira, Smartsheet, financial systems, and other tools."
        },
        {
          q: "Do you track project budgets?",
          a: "Yes. We monitor labor hours, vendor expenses, and other project costs to calculate active burn rates and financial trends."
        },
        {
          q: "Can TOFU build custom metrics dashboards?",
          a: "Absolutely. We design and build interactive dashboards tailored to your organization's specific KPIs and structure."
        }
      ]}
      relatedServices={[
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Program & Portfolio Management", link: "/solutions/project-management/program-portfolio-management" },
        { title: "Risk & Quality Management", link: "/solutions/project-management/risk-quality-management" },
        { title: "Digital Transformation Consulting", link: "/solutions/business-consulting/digital-transformation" }
      ]}
      ctaTitle="Get Complete, Metrics-Driven Visibility Over Your Projects"
      ctaDesc="Successful execution requires transparent tracking and objective data. Partner with TOFU to establish professional project monitoring systems that prevent surprises and drive business delivery."
      customSection={customFramework}
    />
  );
}
