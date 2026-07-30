import React from 'react';
import { 
  Calendar, 
  ShieldCheck, 
  Zap, 
  Sliders, 
  ShieldAlert, 
  Users, 
  TrendingUp, 
  LifeBuoy, 
  FolderOpen, 
  GraduationCap 
} from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function ProjectManagement() {
  const customFramework = (
    <div className="container mx-auto px-4 max-w-7xl mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Project Delivery Framework</h2>
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
            <h3 className="font-bold text-gray-900 mb-2">Initiate</h3>
            <p className="text-sm text-gray-600">Discovery & Alignment<br/>Business Goals<br/>Scope Definition<br/>Stakeholder Alignment</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
            <h3 className="font-bold text-gray-900 mb-2">Plan</h3>
            <p className="text-sm text-gray-600">Strategic Blueprint<br/>Timeline & Budget<br/>Resources Allocation<br/>Risk Management</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
            <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
            <p className="text-sm text-gray-600">Disciplined Delivery<br/>Team Coordination<br/>Quality Management<br/>Communication Flow</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
            <h3 className="font-bold text-gray-900 mb-2">Monitor</h3>
            <p className="text-sm text-gray-600">Performance Oversight<br/>KPI & Progress Tracking<br/>Risk Control<br/>Executive Reporting</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
            <h3 className="font-bold text-gray-900 mb-2">Close</h3>
            <p className="text-sm text-gray-600">Transition & Evolution<br/>Project Handover<br/>Documentation<br/>Continuous Improvement</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="PROJECT MANAGEMENT SOLUTIONS"
      title="Deliver Projects on Time, Within Budget, and with Confidence"
      description="Successful projects require more than great ideas—they require structured planning, effective collaboration, disciplined execution, and continuous monitoring. Without proper project management, organizations face delays, budget overruns, communication gaps, and unnecessary risks."
      whyMattersTitle="Why Project Management Matters"
      whyMattersDesc="Strong project management transforms ideas into successful outcomes. Professional project management helps organizations deliver projects on schedule, stay within budget, improve team collaboration, reduce project risks, increase transparency, optimize resource utilization, enhance stakeholder communication, and achieve business objectives."
      challenges={[
        "Missed deadlines",
        "Budget overruns",
        "Poor planning",
        "Unclear project scope",
        "Weak stakeholder communication",
        "Resource conflicts",
        "Inefficient workflows",
        "Scope creep",
        "Risk management issues",
        "Lack of project visibility"
      ]}
      solutions={[
        {
          title: "Project Planning & Scheduling",
          desc: "Create detailed project plans, timelines, milestones, dependencies, and delivery schedules.",
          link: "/solutions/project-management/planning-scheduling",
          icon: Calendar,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "PMO Setup & Consulting",
          desc: "Establish Project Management Offices (PMOs), governance frameworks, reporting standards, and delivery processes.",
          link: "/solutions/project-management/pmo-setup-consulting",
          icon: ShieldCheck,
          color: "text-emerald-600 bg-emerald-50 border-emerald-100"
        },
        {
          title: "Agile Project Management",
          desc: "Manage Agile projects using Scrum, Kanban, Sprint Planning, Backlog Management, and continuous delivery practices.",
          link: "/solutions/project-management/agile-project-management",
          icon: Zap,
          color: "text-amber-600 bg-amber-50 border-amber-100"
        },
        {
          title: "Waterfall & Hybrid Project Management",
          desc: "Plan and manage structured projects with clearly defined phases, milestones, deliverables, or hybrid frameworks.",
          link: "/solutions/project-management/waterfall-hybrid-project-management",
          icon: Sliders,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        },
        {
          title: "Risk & Quality Management",
          desc: "Identify, assess, monitor, and mitigate project risks and ensure deliverables meet precise standards of excellence.",
          link: "/solutions/project-management/risk-quality-management",
          icon: ShieldAlert,
          color: "text-rose-600 bg-rose-50 border-rose-100"
        },
        {
          title: "Resource & Capacity Planning",
          desc: "Optimize team allocation, workload distribution, and resource utilization across multiple concurrent projects.",
          link: "/solutions/project-management/resource-capacity-planning",
          icon: Users,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        },
        {
          title: "Project Monitoring & Reporting",
          desc: "Track progress through real-time dashboards, KPIs, executive reports, and milestone tracking.",
          link: "/solutions/project-management/project-monitoring-reporting",
          icon: TrendingUp,
          color: "text-cyan-600 bg-cyan-50 border-cyan-100"
        },
        {
          title: "Project Recovery & Rescue",
          desc: "Diagnose failing, delayed, or over-budget projects and implement robust turnarounds to restore health.",
          link: "/solutions/project-management/project-recovery-rescue",
          icon: LifeBuoy,
          color: "text-red-600 bg-red-50 border-red-100"
        },
        {
          title: "Program & Portfolio Management",
          desc: "Align multiple projects, programs, and strategic investments with core business objectives to maximize ROI.",
          link: "/solutions/project-management/program-portfolio-management",
          icon: FolderOpen,
          color: "text-teal-600 bg-teal-50 border-teal-100"
        },
        {
          title: "Project Management Training",
          desc: "Build organizational capability and train high-performing Scrum Masters, PMs, and leadership teams.",
          link: "/solutions/project-management/project-management-training",
          icon: GraduationCap,
          color: "text-sky-600 bg-sky-50 border-sky-100"
        }
      ]}
      whatsIncluded={[
        "Project Charter",
        "Scope Definition",
        "Work Breakdown Structure (WBS)",
        "Timeline & Milestones",
        "Resource Plan",
        "Risk Register",
        "Communication Plan",
        "Status Reports",
        "Executive Dashboard",
        "Project Closure Report"
      ]}
      benefits={[
        "Deliver projects consistently on schedule",
        "Optimize budget control & resource utilization",
        "Improve cross-team collaboration & transparency",
        "Reduce project risk and prevent bottlenecks",
        "Increase stakeholder and executive confidence"
      ]}
      targetAudienceTitle="Industries We Serve"
      targetAudience={[
        "Technology & SaaS",
        "Construction & Real Estate",
        "Healthcare & Lifesciences",
        "Education & E-learning",
        "Government & Public Sector",
        "Manufacturing & Logistics",
        "Finance & Banking",
        "NGOs & Non-profits",
        "Startups & Scaleups",
        "Professional Services"
      ]}
      process={[
        {
          title: "1. Initiation",
          desc: "Define objectives, identify stakeholders, map scope, and outline project success criteria."
        },
        {
          title: "2. Planning",
          desc: "Develop schedules, budgets, resource plans, risk matrices, and communication strategies."
        },
        {
          title: "3. Execution",
          desc: "Coordinate teams, manage project activities, monitor quality, and keep work moving forward."
        },
        {
          title: "4. Monitoring & Control",
          desc: "Track performance against baselines, resolve emerging issues, and report transparently."
        },
        {
          title: "5. Project Closure",
          desc: "Complete final deliverables, document lessons learned, and transition ownership successfully."
        }
      ]}
      whyChooseUs={[
        {
          title: "Business-Focused Delivery",
          desc: "We manage projects based on business outcomes and strategic alignment—not just task completion."
        },
        {
          title: "Flexible Methodologies",
          desc: "We seamlessly adapt Agile, Waterfall, or Hybrid approaches depending on your organization's unique needs."
        },
        {
          title: "Transparent Communication",
          desc: "Regular progress reports and executive dashboards keep all key stakeholders fully informed."
        },
        {
          title: "Risk-Driven Management",
          desc: "We proactively identify and manage risks before they can escalate into expensive, critical bottlenecks."
        },
        {
          title: "End-to-End Partnership",
          desc: "From initial scoping to final deployment, TOFU remains your fully committed project delivery partner."
        }
      ]}
      faqs={[
        {
          q: "Can TOFU manage projects developed by another company?",
          a: "Yes. We can oversee planning, coordination, quality assurance, and delivery regardless of the development vendor."
        },
        {
          q: "Do you work with Agile and Scrum?",
          a: "Yes. We support Agile, Scrum, Kanban, Waterfall, and Hybrid methodologies."
        },
        {
          q: "Can you manage remote teams?",
          a: "Absolutely. We coordinate distributed teams using modern collaboration and project management tools."
        },
        {
          q: "Do you provide project reporting?",
          a: "Yes. We deliver executive dashboards, progress reports, KPI tracking, and stakeholder updates."
        },
        {
          q: "Can TOFU also execute the project?",
          a: "Yes. In addition to project management, TOFU provides consulting, design, development, AI solutions, and implementation services."
        }
      ]}
      relatedServices={[
        { title: "Business Consulting & Development", link: "/solutions/business-consulting" },
        { title: "Product Design Consulting", link: "/solutions/ui-ux/product-design-consulting" },
        { title: "AI Strategy & Roadmap", link: "/solutions/ai-automation/ai-strategy" },
        { title: "Digital Transformation Consulting", link: "/solutions/business-consulting/digital-transformation" },
        { title: "Corporate Support Services", link: "/solutions/corporate-support" }
      ]}
      ctaTitle="Great Projects Don't Happen by Accident"
      ctaDesc="Every successful project is the result of thoughtful planning, disciplined execution, and continuous collaboration. Partner with TOFU to deliver projects with confidence, clarity, and measurable results."
      customSection={customFramework}
    />
  );
}
