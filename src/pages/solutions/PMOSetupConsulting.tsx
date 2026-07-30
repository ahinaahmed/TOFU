import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, Award, ClipboardCheck, ArrowRight } from 'lucide-react';

export default function PMOSetupConsulting() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Assess",
      title: "Maturity Assessment",
      desc: "Evaluate current organizational project maturity levels, map out operational gaps, and analyze process requirements.",
      items: ["Project Maturity", "Governance Gaps", "Organizational Needs"]
    },
    {
      phase: "Design",
      title: "PMO Structural Design",
      desc: "Architect the customized operating model, governance systems, decision matrices, reporting templates, and core KPIs.",
      items: ["PMO Structure", "Governance Model", "Delivery Standards", "KPI Definition"]
    },
    {
      phase: "Implement",
      title: "Process & Tooling Setup",
      desc: "Standardize methodologies, launch dashboards, distribute playbooks, and conduct team-wide enablement bootcamps.",
      items: ["Standard Templates", "Methodology Selection", "Reporting Systems", "Team Training"]
    },
    {
      phase: "Operate",
      title: "Strategic Operations",
      desc: "Provide ongoing oversight of project intakes, manage organizational resources, oversee budgets, and compile executive metrics.",
      items: ["Portfolio Oversight", "Executive Reporting", "Resource Governance", "Risk Management"]
    },
    {
      phase: "Evolve",
      title: "Maturity Growth",
      desc: "Analyze overall program outcomes, run retrospective sessions, refine standards, and drive long-term process optimization.",
      items: ["Performance Reviews", "Process Optimization", "PMO Maturity Growth", "Continuous Improvement"]
    }
  ];

  const pmoCapabilities = [
    "PMO Governance",
    "Project Intake Process",
    "Stage-Gate Framework",
    "Portfolio Prioritization",
    "Resource Governance",
    "Financial Oversight",
    "KPI & Performance Management",
    "Executive Dashboards",
    "Risk & Compliance Management",
    "Knowledge Management",
    "Lessons Learned Repository",
    "Continuous Improvement Framework"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
            Enterprise Governance Model
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU PMO Excellence Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Great organizations don't rely on individual project managers—they build systems that enable every project to succeed."
          </p>
        </div>

        {/* Dynamic Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-12">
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

        {/* Focus & Capabilities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2 block">
                PMO Operating Pillar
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <ClipboardCheck className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-900 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-blue-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  PMO Capabilities We Build
                </h4>
              </div>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed">
                We design and establish robust processes that build mature, predictable project-handling capabilities across the entire enterprise.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {pmoCapabilities.map((item, idx) => (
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
      badge="PMO SETUP & CONSULTING"
      title="Build a Project Management Office That Drives Organizational Success"
      description="As organizations grow, managing multiple projects without standardized processes becomes increasingly difficult. Inconsistent reporting, poor governance, unclear accountability, and fragmented project execution often lead to delays, budget overruns, and missed strategic objectives. At TOFU, we help organizations establish and optimize Project Management Offices (PMOs) that create governance, standardize delivery practices, improve visibility, and enable successful execution across every project and program."
      whyMattersTitle="Why a PMO Matters"
      whyMattersDesc="A strong PMO creates consistency across every project. Professional PMO implementation helps organizations standardize project delivery, improve governance, increase project success rates, improve executive visibility, optimize resource utilization, reduce project risks, improve decision-making, and align projects with business strategy. A mature PMO transforms project execution into a strategic advantage."
      challenges={[
        "Inconsistent project management practices",
        "Lack of governance",
        "Unclear reporting standards",
        "Resource conflicts",
        "Poor project prioritization",
        "Limited executive visibility",
        "Weak project documentation",
        "Inefficient decision-making",
        "Low project maturity",
        "Misaligned strategic initiatives"
      ]}
      solutions={[
        {
          title: "PMO Design & Implementation",
          desc: "Design and establish Project Management Offices tailored to your organization's size, structure, and strategic goals."
        },
        {
          title: "PMO Maturity Assessment",
          desc: "Evaluate your current project management capabilities and identify opportunities for improvement."
        },
        {
          title: "Project Governance Framework",
          desc: "Develop governance models, approval workflows, escalation paths, policies, and decision-making structures."
        },
        {
          title: "PM Methodology Development",
          desc: "Implement standardized methodologies based on Agile, Waterfall, Hybrid, or customized project delivery frameworks."
        },
        {
          title: "Project Standards & Templates",
          desc: "Create reusable templates, documentation standards, project charters, reporting formats, risk registers, and governance documents."
        },
        {
          title: "Portfolio Governance",
          desc: "Establish processes for evaluating, prioritizing, and monitoring organizational project portfolios."
        },
        {
          title: "Executive Reporting Framework",
          desc: "Develop dashboards, KPIs, executive reports, and governance metrics that support leadership decision-making."
        },
        {
          title: "PMO Continuous Improvement",
          desc: "Support long-term PMO evolution through process optimization, performance measurement, coaching, and governance refinement."
        }
      ]}
      whatsIncluded={[
        "PMO Assessment Report",
        "PMO Operating Model",
        "Governance Framework",
        "Project Methodology Guide",
        "Standard Templates",
        "KPI Framework",
        "Executive Dashboards",
        "Portfolio Management Process",
        "Training Materials",
        "Implementation Roadmap"
      ]}
      benefits={[
        "Drastically higher project success rates",
        "Consistent delivery methodologies across departments",
        "Unparalleled real-time executive visibility",
        "Maximized resource scheduling & optimization",
        "Enhanced governance & compliance readiness"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Enterprise Organizations",
        "Government Agencies",
        "Technology Companies",
        "Financial Institutions",
        "Healthcare Organizations",
        "Construction Companies",
        "Manufacturing Businesses",
        "Universities & Academies",
        "Large NGOs",
        "Growing Scaleups managing many projects"
      ]}
      process={[
        {
          title: "1. Assessment",
          desc: "Evaluate your current project management capabilities, governance structure, and organizational maturity."
        },
        {
          title: "2. Strategy",
          desc: "Define the PMO vision, operating model, governance framework, and success metrics."
        },
        {
          title: "3. Design",
          desc: "Develop methodologies, templates, reporting systems, workflows, and performance standards."
        },
        {
          title: "4. Implementation",
          desc: "Launch the PMO, train teams, establish governance, and integrate project management processes."
        },
        {
          title: "5. Optimization",
          desc: "Monitor PMO performance, refine processes, and continuously improve organizational project maturity."
        }
      ]}
      whyChooseUs={[
        {
          title: "Enterprise Governance Expertise",
          desc: "We build PMOs that align project execution with business strategy and executive decision-making."
        },
        {
          title: "Tailored Operating Models",
          desc: "Every PMO is designed to match your organization's culture, structure, and business objectives."
        },
        {
          title: "Practical Implementation",
          desc: "We focus on processes that teams can realistically adopt—not overly complex frameworks."
        },
        {
          title: "Leadership Enablement",
          desc: "Our PMOs provide executives with meaningful insights for better strategic planning and investment decisions."
        },
        {
          title: "Continuous Partnership",
          desc: "We continue supporting PMO evolution as your organization grows and project complexity increases."
        }
      ]}
      faqs={[
        {
          q: "What is a PMO?",
          a: "A Project Management Office (PMO) is a centralized function that defines standards, governance, reporting, and best practices to improve project delivery across an organization."
        },
        {
          q: "Does every company need a PMO?",
          a: "Not every company needs a formal PMO, but organizations managing multiple strategic projects benefit significantly from standardized governance and delivery processes."
        },
        {
          q: "Can you improve an existing PMO?",
          a: "Yes. We assess existing PMOs, identify improvement opportunities, and help increase organizational project maturity."
        },
        {
          q: "Will TOFU train our teams?",
          a: "Yes. We provide PMO onboarding, methodology training, governance workshops, and leadership coaching."
        },
        {
          q: "Can TOFU manage projects after setting up the PMO?",
          a: "Absolutely. We can provide ongoing project management, PMO support, governance reviews, and strategic advisory services."
        }
      ]}
      relatedServices={[
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Program & Portfolio Management", link: "/solutions/project-management/program-portfolio-management" },
        { title: "Risk & Quality Management", link: "/solutions/project-management/risk-quality-management" },
        { title: "Project Monitoring & Reporting", link: "/solutions/project-management/project-monitoring-reporting" },
        { title: "Project Management Training", link: "/solutions/project-management/project-management-training" }
      ]}
      ctaTitle="Build a PMO That Delivers More Than Projects"
      ctaDesc="A successful PMO doesn't just manage schedules—it enables better decisions, stronger governance, and consistent business results. Partner with TOFU to build a Project Management Office that scales with your organization."
      customSection={customFramework}
    />
  );
}
