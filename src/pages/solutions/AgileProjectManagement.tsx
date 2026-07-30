import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, RefreshCw, Zap, Layers } from 'lucide-react';

export default function AgileProjectManagement() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Envision",
      title: "Vision & Roadmap",
      desc: "Define the core product vision, outline high-level release roadmaps, and initiate initial backlog creation.",
      items: ["Product Vision Statement", "Release Roadmap", "High-Level Backlog"]
    },
    {
      phase: "Spec",
      title: "Refinement & Specs",
      desc: "Deconstruct requirements into Epic and User Story structures, establish exact acceptance criteria, and align Definitions of Done.",
      items: ["Epics & User Stories", "Acceptance Criteria", "Definition of Done (DoD)", "Definition of Ready"]
    },
    {
      phase: "Sprint",
      title: "Iterative Sprints",
      desc: "Execute structured sprint cycles, host daily coordination sessions, groom backlogs, and run retro reviews.",
      items: ["Sprint Planning", "Daily Standup Meetings", "Backlog Grooming", "Sprint Retrospectives"]
    },
    {
      phase: "Release",
      title: "Continuous Delivery",
      desc: "Coordinate deployment activities, run release dry-runs, collect user feedback loops, and evaluate post-release data.",
      items: ["Deployment Coordination", "Release Validation", "User Feedback Loop"]
    },
    {
      phase: "Retrospect",
      title: "Optimize Velocity",
      desc: "Analyze overall team velocity, implement improvements from retrospectives, and track overall Agile maturity indices.",
      items: ["Velocity Tracking", "Burndown & Burnup Logs", "Agile Team Playbook"]
    }
  ];

  const agileDeliverables = [
    "Product Vision Statement",
    "Release Roadmap",
    "Product Backlog",
    "Sprint Backlog",
    "User Stories & Epics",
    "Acceptance Criteria (Gherkin)",
    "Definition of Done (DoD)",
    "Definition of Ready (DoR)",
    "Burndown/Burnup Charts",
    "Velocity Tracking",
    "Sprint Retrospective Actions",
    "Agile Team Playbook"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 bg-violet-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            Adaptive Execution Engine
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Agile Delivery Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Agile is not about going fast—it's about learning, adapting, and delivering value continuously."
          </p>
        </div>

        {/* Dynamic Step Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStep === idx 
                  ? 'bg-white shadow-xl border-violet-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStep === idx ? 'bg-violet-600 text-white' : 'bg-gray-100 text-gray-600'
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

        {/* Detailed Explanation Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-violet-600 mb-2 block">
                Agile Operating Pillar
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-violet-50/50 p-3 rounded-xl border border-violet-100/40">
                  <Zap className="w-4 h-4 text-violet-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-violet-900 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-6 h-6 text-violet-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Agile Deliverables Provided
                </h4>
              </div>
              <p className="text-xs text-violet-100 mb-6 leading-relaxed">
                We deliver structured, production-ready assets to help teams execute with ultimate responsiveness and transparency.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {agileDeliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-violet-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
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
      badge="AGILE PROJECT MANAGEMENT"
      title="Deliver Continuous Value with Modern Agile and Scrum Practices"
      description="In today's fast-paced environment, static project plans often fail to adapt to changing requirements, shifting market conditions, or ongoing user feedback. Fragmented requirements, weak team collaboration, long development cycles, and lack of visibility can delay release schedules and cause budget issues. At TOFU, we manage complex Agile projects using proven Scrum, Kanban, and modern scaling frameworks that prioritize collaboration, responsiveness, and continuous delivery of business value."
      whyMattersTitle="Why Agile Matters"
      whyMattersDesc="Agile delivery focuses on shipping value faster and adapting to change. Implementing professional Agile practices helps organizations increase speed-to-market, improve product quality, enhance team collaboration, reduce project risks, align product capabilities with actual user needs, and maintain continuous project visibility. Agile helps you adapt, learn, and deliver consistently."
      challenges={[
        "Slow time-to-market",
        "Rigid planning structures",
        "Poor team collaboration",
        "Unclear product priorities",
        "Fragmented requirements",
        "Lack of progress transparency",
        "Difficulty adapting to feedback",
        "Low quality releases",
        "Resource fatigue",
        "Misaligned business and technical goals"
      ]}
      solutions={[
        {
          title: "Scrum & Kanban Mastery",
          desc: "Guide your development teams through structured sprints, standups, grooming sessions, and continuous improvement reviews."
        },
        {
          title: "Product Backlog Management",
          desc: "Collaborate with product owners to write user stories, define acceptance criteria, prioritize tasks, and keep the backlog organized."
        },
        {
          title: "Release Roadmap Planning",
          desc: "Map high-level business goals and features into realistic, achievable release schedules and release iterations."
        },
        {
          title: "Agile Scaling (SAFe, LeSS)",
          desc: "Coordinate and align multiple cross-functional Agile teams to support larger, enterprise-scale initiatives."
        },
        {
          title: "Sprint Metrics & Forecasting",
          desc: "Track velocity, burnup/burndown trends, cycle time, and team capacity to forecast timelines and release cycles accurately."
        },
        {
          title: "Agile Transformation Consulting",
          desc: "Support your organization's transition to an Agile mindset, structure, tools, and best-practice delivery systems."
        },
        {
          title: "Cross-Functional Collaboration",
          desc: "Bridge communication gaps between product owners, development teams, design teams, and business leadership."
        },
        {
          title: "Continuous Process Optimization",
          desc: "Facilitate retrospective sessions that identify and implement improvements to optimize delivery speed, efficiency, and quality."
        }
      ]}
      whatsIncluded={[
        "Product Vision Statement",
        "Release Roadmap",
        "Groomed Product Backlog",
        "Sprint Execution Plan",
        "User Story Map",
        "Acceptance Criteria Definitions",
        "Definition of Done Framework",
        "Agile Performance Dashboard",
        "Retrospective Action Log",
        "Agile Team Playbook"
      ]}
      benefits={[
        "Faster speed-to-market & regular release cycles",
        "High quality deliverables & automated testing alignment",
        "Ultimate responsiveness to changing priorities",
        "Maximum transparency & accurate release forecasting",
        "Proactive, highly collaborative team culture"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "SaaS & Software Startups",
        "Digital Product Development Teams",
        "Mobile App Teams",
        "E-commerce & Web Platform Developers",
        "Continuous Deployment Teams",
        "Corporate Product Labs",
        "Modern Marketing Campaigns",
        "Innovation Initiatives",
        "Organizations undergoing Digital Transformation",
        "Teams needing highly responsive delivery"
      ]}
      process={[
        {
          title: "1. Envision",
          desc: "Collaborate with stakeholders to define the product vision, high-level objectives, and release milestones."
        },
        {
          title: "2. Backlog Formulation",
          desc: "Break requirements into epics and user stories, draft acceptance criteria, and prioritize the product backlog."
        },
        {
          title: "3. Sprint Execution",
          desc: "Lead team sprints, conduct daily standups, facilitate grooming sessions, and manage progress transparency."
        },
        {
          title: "4. Review & Release",
          desc: "Demonstrate finished features to stakeholders, gather feedback, and coordinate delivery tasks."
        },
        {
          title: "5. Retrospective & Optimization",
          desc: "Facilitate reviews to analyze team performance, implement improvements, and optimize future velocity."
        }
      ]}
      whyChooseUs={[
        {
          title: "Outcome-Driven Agile",
          desc: "We focus on delivering high-quality, usable products and real business value—not just running process meetings."
        },
        {
          title: "Proven Leadership Profiles",
          desc: "Our project managers are certified Scrum Masters (CSM) and Product Owners (CSPO) with deep delivery experience."
        },
        {
          title: "Adaptive Frameworks",
          desc: "We adapt Scrum, Kanban, or Hybrid approaches to match your organization's unique structure and culture."
        },
        {
          title: "Continuous Visibility",
          desc: "We provide dashboards showing team velocity, sprint progress, and backlog health for data-driven forecasting."
        },
        {
          title: "Collaborative Focus",
          desc: "We build healthy, self-organizing teams by encouraging accountability, trust, and continuous improvement."
        }
      ]}
      faqs={[
        {
          q: "What is the difference between Agile and Scrum?",
          a: "Agile is the high-level philosophy and mindset focusing on adaptability, and Scrum is a specific, structured framework used to execute Agile principles."
        },
        {
          q: "Can TOFU serve as our Scrum Master?",
          a: "Yes. We can provide experienced, certified Scrum Masters to guide and coach your development teams."
        },
        {
          q: "What tools do you use for Agile management?",
          a: "We are experts in Jira, Linear, ClickUp, Trello, Azure DevOps, and other modern Agile collaboration tools."
        },
        {
          q: "Do you help with product backlog creation?",
          a: "Yes. We work closely with Product Owners to write user stories, prioritize tasks, and groom the backlog for sprint readiness."
        },
        {
          q: "Can Agile work for non-software projects?",
          a: "Absolutely. Agile principles like backlog prioritization, visual tracking, and iterative cycles can be adapted for marketing, business operations, and creative teams."
        }
      ]}
      relatedServices={[
        { title: "Waterfall & Hybrid Project Management", link: "/solutions/project-management/waterfall-hybrid-project-management" },
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Resource & Capacity Planning", link: "/solutions/project-management/resource-capacity-planning" },
        { title: "Project Management Training", link: "/solutions/project-management/project-management-training" },
        { title: "SaaS Product Design", link: "/solutions/ui-ux/saas-product-design" }
      ]}
      ctaTitle="Accelerate Delivery with Structured Agile Governance"
      ctaDesc="Agile works best when executed with discipline, purpose, and clear coordination. Partner with TOFU to guide your teams toward structured, consistent, and high-value product delivery."
      customSection={customFramework}
    />
  );
}
