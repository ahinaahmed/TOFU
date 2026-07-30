import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, UserCheck, Sparkles, FolderOpen } from 'lucide-react';

export default function VirtualAssistant() {
  const [activeToolkit, setActiveToolkit] = useState(0);

  const tools = [
    {
      category: "Daily Operations",
      title: "Calendar & Schedule Syncing",
      desc: "Double-booking prevention, automated buffer intervals, timezone adjustments, and stakeholder gatekeeping.",
      items: ["Buffer Management", "Timezone Alignment", "Meeting Prep Files"]
    },
    {
      category: "Communication",
      title: "Professional Inbox Guarding",
      desc: "Sorting messages, filtering spam, drafting high-priority replies, and flagging urgent communications.",
      items: ["Drafting & Replying", "Spam Elimination", "Priority Tagging"]
    },
    {
      category: "Research",
      title: "Market & Trend Intelligence",
      desc: "Conducting lead profile lookups, competitive audits, tool comparisons, and synthesizing executive summaries.",
      items: ["Competitor Lookups", "SaaS Cost Compare", "Brief Summaries"]
    },
    {
      category: "Administrative",
      title: "Data & Asset Organization",
      desc: "Clean digital filing in secure Cloud environments, invoice compiling, and standardized project updating.",
      items: ["Cloud Filing Systems", "Invoice Categorization", "Task Management Updates"]
    }
  ];

  const customToolkit = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            Specialist Toolkit
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Virtual Assistant Capabilities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Delegate routine workflows to elite support staff, freeing up high-leverage business leadership hours."
          </p>
        </div>

        {/* Toolkit selector */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {tools.map((tool, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveToolkit(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeToolkit === idx 
                  ? 'bg-white shadow-xl border-emerald-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeToolkit === idx ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{tool.category}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{tool.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-2 block">
                TOOLKIT SPECIFICATION
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {tools[activeToolkit].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {tools[activeToolkit].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {tools[activeToolkit].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/40">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 to-teal-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FolderOpen className="w-6 h-6 text-emerald-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Operational Impact
                </h4>
              </div>
              <p className="text-xs text-emerald-100 mb-6 leading-relaxed">
                Unlock immediate efficiency. Our virtual assistants adapt instantly to your project tools—including Slack, ClickUp, Notion, and Gmail.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Up to 15+ hours recovered weekly per manager</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Fully-vetted corporate communication style</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="VIRTUAL ASSISTANT SERVICES"
      title="Scale Your Productivity with Dedicated Virtual Assistants"
      description="Administrative burden limits growth. Our Virtual Assistant Services provide elite, highly-trained professionals who take ownership of routine schedules, communications, and workflows so business leaders can focus purely on strategic execution."
      whyMattersTitle="The Value of Dedicated Support"
      whyMattersDesc="Task-switching costs business leaders hours of productive time daily. Relying on professional Virtual Assistants reduces burnout, increases responsiveness, ensures business operations flow continuously, and optimizes task prioritization."
      challenges={[
        "Overwhelming routine email traffic",
        "Disorganized scheduling & missed meetings",
        "Manual research draining operational hours",
        "Filing inconsistencies and lost contracts",
        "Administrative friction delaying project starts"
      ]}
      solutions={[
        {
          title: "Smarter Inbox Management",
          desc: "Categorizing messages, archiving spam, drafting responses, and ensuring high-priority threads are highlighted instantly."
        },
        {
          title: "Intelligent Calendar Coordination",
          desc: "Setting up buffers, coordinating across timezone layers, resolving multi-stakeholder conflicts, and managing scheduling platforms."
        },
        {
          title: "Comprehensive Business Research",
          desc: "Synthesizing competitor lookups, vendor price evaluations, prospective profiles, and structured executive reports."
        },
        {
          title: "Digital Document Organizing",
          desc: "Structuring Cloud files, organizing contracts, managing digital archives, and ensuring data accuracy."
        },
        {
          title: "Operations & Task Syncing",
          desc: "Updating task cards in ClickUp, Asana, or Trello, tracking meeting minutes, and notifying corresponding team leads."
        }
      ]}
      whatsIncluded={[
        "Dedicated Assistant Assignment",
        "Communication SLA Protocol",
        "Schedule Syncing Routine",
        "Inbox Routing Rule Setup",
        "Software Access Onboarding",
        "Weekly Operational Report"
      ]}
      benefits={[
        "Up to 20 hours of management time saved weekly",
        "Professional customer and vendor correspondence",
        "Reliable execution of repetitive task workflows",
        "Highly adaptive support scalable to business volume"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "SME Founders & Business Owners",
        "Venture-Backed Startup Executives",
        "Distributed Remote Teams",
        "Independent Service Providers",
        "Consultancy & Agency Leads"
      ]}
      process={[
        {
          title: "1. Task Discovery",
          desc: "We analyze your administrative workload, list repetitive duties, and establish support scope."
        },
        {
          title: "2. Protocol Definition",
          desc: "Define email voice, scheduling constraints, folder naming conventions, and project priorities."
        },
        {
          title: "3. Tool Integration",
          desc: "Securely share workspace access using standard credentials managers and onboarding checks."
        },
        {
          title: "4. Live Operations",
          desc: "Your dedicated assistant executes daily, managing folders, correspondence, calendars, and checklists."
        }
      ]}
      whyChooseUs={[
        {
          title: "Corporate Support Experts",
          desc: "Our assistants undergo extensive corporate communication, reporting, and information privacy training."
        },
        {
          title: "Continuous Execution Backup",
          desc: "We maintain team documentation internally, ensuring seamless backup support with zero interruption."
        }
      ]}
      faqs={[
        {
          q: "What tools do your virtual assistants use?",
          a: "We work with Google Workspace, Microsoft 365, Slack, ClickUp, Notion, Hubspot, Calendly, and other modern corporate SaaS tools."
        },
        {
          q: "How do we communicate with our virtual assistant?",
          a: "Communications happen primarily over Slack, email, or your team's designated collaboration channel during business hours."
        }
      ]}
      relatedServices={[
        "Executive Assistant Services",
        "Administrative Support",
        "Email & Calendar Management"
      ]}
      ctaTitle="Reclaim Your High-Leverage Strategic Hours"
      ctaDesc="Let TOFU handle the administrative overhead. Build a highly responsive, professional operational layer today."
      customSection={customToolkit}
    />
  );
}
