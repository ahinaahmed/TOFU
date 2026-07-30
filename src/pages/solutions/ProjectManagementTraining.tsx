import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { CheckCircle2, Award, BookOpen, GraduationCap } from 'lucide-react';

export default function ProjectManagementTraining() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: "Assess",
      title: "Skill Assessments",
      desc: "Analyze core competencies, map role expectations against active skill sets, and pinpoint training requirements.",
      items: ["Competency Diagnostics", "Role Expectation Mapping", "Skill Gap Identification", "Maturity Appraisals"]
    },
    {
      phase: "Curate",
      title: "Curriculum Design",
      desc: "Design customized learning paths, produce industry-specific case studies, and schedule interactive training bootcamps.",
      items: ["Curriculum Framework", "Custom Case Studies", "Training Playbooks", "Workshop Scheduling"]
    },
    {
      phase: "Deliver",
      title: "Interactive Bootcamps",
      desc: "Lead team coaching bootcamps, walk through practical scenarios, and run hands-on software tutorials.",
      items: ["Interactive Bootcamps", "Hands-on Exercises", "Software Tool Tutorials", "Delivery Simulations"]
    },
    {
      phase: "Support",
      title: "Coaching & Support",
      desc: "Provide 1-on-1 coaching, host regular mentorship circles, answer execution questions, and monitor progress.",
      items: ["1-on-1 Coaching", "Mentorship Circles", "Q&A Advisory Support", "Progress Reviews"]
    },
    {
      phase: "Certify",
      title: "Validation & Awards",
      desc: "Validate competencies, reward performance with internal certifications, and launch continuous upskilling pathways.",
      items: ["Competency Verification", "Certificate Awards", "Upskilling Pathways", "Feedback Loops"]
    }
  ];

  const courses = [
    "Agile & Scrum Practices",
    "Waterfall Foundations",
    "PMO Governance Setup",
    "Risk & Quality Management",
    "Resource Capacity Management",
    "Project Monitoring & Dashboards",
    "Effective Stakeholder Management",
    "Project Recovery & Crisis Turnarounds"
  ];

  const customFramework = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-2 justify-center mx-auto w-fit">
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            Human Capital Development
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Project Excellence Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "The best processes are only as good as the people executing them. We build high-performing teams."
          </p>
        </div>

        {/* Dynamic Navigation Steps */}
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

        {/* Focus & Courses Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2 block">
                Excellence Operating Pillar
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
                  <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 to-teal-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-6 h-6 text-emerald-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Courses We Offer
                </h4>
              </div>
              <p className="text-xs text-emerald-100 mb-6 leading-relaxed">
                We deliver robust, practical educational bootcamps and simulations tailored to help your organization adopt project standards seamlessly.
              </p>
              <div className="grid grid-cols-1 gap-y-2.5">
                {courses.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-emerald-100 font-semibold bg-white/10 p-2.5 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="truncate" title={item}>{item}</span>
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
      badge="PROJECT MANAGEMENT TRAINING"
      title="Build High-Performing Teams and Drive Consistent Project Success"
      description="Even the most structured project management processes, tools, and methodologies are only as good as the people who execute them. Inconsistent training, unclear roles, and a lack of standard practices across departments often lead to missed deadlines and poor deliverables. At TOFU, we build high-performing teams through practical, hands-on project management training that drives consistent execution."
      whyMattersTitle="Why Project Management Training Matters"
      whyMattersDesc="Professional training improves project performance across your entire organization. Investing in team-wide project management capabilities helps standardise execution, increase project success rates, optimize resource utilization, reduce delivery risks, improve cross-team collaboration, and increase stakeholder confidence. Skilled people deliver successful projects."
      challenges={[
        "Inconsistent project management practices",
        "Low adoption of standard project tools",
        "Poor team communication & collaboration",
        "Inefficient scope and change control",
        "Unclear project roles and responsibilities",
        "Frequent project delays and cost overruns",
        "Difficulties in managing remote teams",
        "Weak risk identification & response planning",
        "Low organizational project maturity",
        "Inefficient executive reporting & updates"
      ]}
      solutions={[
        {
          title: "Custom PM Competency Mapping",
          desc: "Analyze your team's current capabilities and design customized training paths to support growth."
        },
        {
          title: "Hands-On Agile & Scrum Bootcamps",
          desc: "Train Scrum Masters, Product Owners, and team members in backlog management, sprints, and continuous improvement."
        },
        {
          title: "Structured Waterfall Workshops",
          desc: "Educate project managers in Work Breakdown Structures (WBS), Gantt charts, critical paths, and budget baselines."
        },
        {
          title: "PMO Integration Enablement",
          desc: "Train project leads in PMO standards, standardized reporting templates, and governance policies."
        },
        {
          title: "Jira & ClickUp Tool Bootcamps",
          desc: "Ensure complete team proficiency in modern project management, scheduling, and collaboration software."
        },
        {
          title: "Risk & Mitigation Workshops",
          desc: "Train teams to identify, analyze, monitor, and mitigate project risks before they escalate."
        },
        {
          title: "Effective Stakeholder Communication",
          desc: "Help project leads improve stakeholder engagement, negotiation, escalation, and executive reporting."
        },
        {
          title: "1-on-1 Coaching & Mentorship",
          desc: "Provide ongoing coaching and support to project managers during active project execution cycles."
        }
      ]}
      whatsIncluded={[
        "Skills Diagnostic Report",
        "Customized Course Curriculum",
        "Hands-On Interactive Bootcamps",
        "Standardized PM Playbooks",
        "Tool Templates & Configurations",
        "Real-World Project Simulations",
        "Post-Training Coaching Circles",
        "Certificate of Completion",
        "Course Progress Metrics",
        "Training Feedback Summaries"
      ]}
      benefits={[
        "Highly consistent project delivery standards",
        "Rapid, team-wide tool adoption and mastery",
        "Efficient, collaborative, and focused teams",
        "Lower project risks and fewer delayed tasks",
        "Higher organizational project management maturity"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Corporate Product & Tech Teams",
        "Enterprise Project Management Offices (PMOs)",
        "Marketing & Creative Agencies",
        "Operations & Resource Managers",
        "Government Agency Teams",
        "Healthcare Operations Staff",
        "Rapidly Growing Startups & Scaleups",
        "Distributed Remote Teams",
        "Teams transitioning to Agile",
        "Product Managers needing PM skills"
      ]}
      process={[
        {
          title: "1. Skill Diagnostics",
          desc: "Assess team capabilities, map role expectations, and define learning goals."
        },
        {
          title: "2. Curriculum Curation",
          desc: "Design learning paths, write case studies, and schedule interactive bootcamps."
        },
        {
          title: "3. Interactive Delivery",
          desc: "Lead hands-on workshops, run project simulations, and demonstrate software tools."
        },
        {
          title: "4. Practical Application",
          desc: "Guide team members as they apply new skills to active projects and standard templates."
        },
        {
          title: "5. Coaching & Certification",
          desc: "Provide ongoing 1-on-1 mentoring, validate competencies, and reward certificates of completion."
        }
      ]}
      whyChooseUs={[
        {
          title: "Practical, Hands-On Focus",
          desc: "We prioritize real-world projects and interactive tool simulations over theoretical concepts."
        },
        {
          title: "Customized Learning Paths",
          desc: "Every curriculum is tailored to your organization's specific tools, processes, and maturity level."
        },
        {
          title: "Certified Expert Trainers",
          desc: "Our trainers are certified Scrum Masters, PMPs, and experienced project leaders with deep delivery profiles."
        },
        {
          title: "Ongoing Mentorship Support",
          desc: "We continue supporting project managers with coaching circles and Q&A advisories after training."
        },
        {
          title: "Measurable Competency Growth",
          desc: "We track and report team progress against core project management competencies."
        }
      ]}
      faqs={[
        {
          q: "Do you offer custom training programs?",
          a: "Yes. We design and deliver custom curricula tailored to your organization's tools, templates, and methodologies."
        },
        {
          q: "What project management tools do you teach?",
          a: "We are experts in Jira, ClickUp, Smartsheet, Monday, Trello, Azure DevOps, and other leading collaboration software."
        },
        {
          q: "Can training be delivered remotely?",
          a: "Yes. We deliver highly engaging, remote-friendly training workshops using virtual collaboration tools."
        },
        {
          q: "Do you offer certifications?",
          a: "Yes. We issue official TOFU certificates of completion and validate core project competencies."
        },
        {
          q: "How long are the training bootcamps?",
          a: "Our programs range from intensive 1-day workshops to comprehensive, multi-week team-enablement courses."
        }
      ]}
      relatedServices={[
        { title: "PMO Setup & Consulting", link: "/solutions/project-management/pmo-setup-consulting" },
        { title: "Project Planning & Scheduling", link: "/solutions/project-management/planning-scheduling" },
        { title: "Agile Project Management", link: "/solutions/project-management/agile-project-management" },
        { title: "Waterfall & Hybrid Project Management", link: "/solutions/project-management/waterfall-hybrid-project-management" },
        { title: "Business Consulting", link: "/solutions/business-consulting" }
      ]}
      ctaTitle="Build a High-Performing Delivery Team Today"
      ctaDesc="Process and tools only succeed when your people know how to use them with confidence. Partner with TOFU to deliver practical, expert-led project management training that transforms your team's execution."
      customSection={customFramework}
    />
  );
}
