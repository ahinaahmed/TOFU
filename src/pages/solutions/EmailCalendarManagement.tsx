import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Mail, CalendarDays, Inbox } from 'lucide-react';

export default function EmailCalendarManagement() {
  const [activeStrategy, setActiveStrategy] = useState(0);

  const strategies = [
    {
      category: "Triage",
      title: "Inbox Zero Triage Model",
      desc: "Sorting incoming communications into explicit category bins: Actions Required, Archive, Waiting, and VIP Priority.",
      items: ["Folder taxonomy setup", "VIP priority whitelist", "Spam & newsletter filters"]
    },
    {
      category: "Guarding",
      title: "Calendar Guarding Protocol",
      desc: "Setting hard limits on daily meetings, protecting cognitive blocks, and maintaining meeting buffer limits.",
      items: ["Focus-block defending", "Rescheduling coordination", "Buffer-time automation"]
    },
    {
      category: "Coordination",
      title: "Multi-Zone Scheduling",
      desc: "Harmonizing coordination across complex global timezones to prevent meeting times from slipping.",
      items: ["Global timezone syncs", "Client appointment scheduling", "Rescheduling automated workflows"]
    },
    {
      category: "Governance",
      title: "Weekly Agenda Briefing",
      desc: "Providing a weekly summary of upcoming schedules, background briefs, outstanding action items, and focus indices.",
      items: ["Schedules review briefs", "Outstanding items tracker", "Focus-index scoring"]
    }
  ];

  const customStrategy = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Inbox className="w-3.5 h-3.5" />
            Calendar Defense
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Inbox & Calendar Defense Blueprint
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Your calendar is not a public billboard. It is your company's most expensive real estate."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {strategies.map((strat, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStrategy(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStrategy === idx 
                  ? 'bg-white shadow-xl border-teal-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStrategy === idx ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{strat.category}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{strat.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 mb-2 block">
                DEFENSE MODULE
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {strategies[activeStrategy].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {strategies[activeStrategy].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {strategies[activeStrategy].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-teal-50/50 p-3 rounded-xl border border-teal-100/40">
                  <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-teal-950 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-teal-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Productivity Recovered
                </h4>
              </div>
              <p className="text-xs text-teal-100 mb-6 leading-relaxed">
                Reclaim lost hours. We transition busy executives from reactive communication firefighting to structured daily workflows.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-teal-100">
                  <CalendarDays className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Defends 10-15 hours of focused work block time weekly</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-teal-100">
                  <CalendarDays className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Confidentiality-tested corporate assistants</span>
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
      badge="EMAIL & CALENDAR MANAGEMENT"
      title="Command Your Schedule with Flawless Inbox & Calendar Guarding"
      description="Lost in administrative clutter? Our Email & Calendar Management services provide highly structured triage, calendar protection systems, and appointment coordination, keeping your communications responsive while defending your deep focus blocks."
      whyMattersTitle="Focus is a Finite Resource"
      whyMattersDesc="Task-switching between disorganized email threads and poorly scheduled meetings drains executive energy. Establishing strict inbox triage procedures and proactive calendar scheduling ensures your work days are structured, responsive, and highly efficient."
      challenges={[
        "Drowning in unorganized email folders",
        "Disorganized meeting blocks with zero focus time",
        "Timezone coordinate delays with premium clients",
        "Missed appointments and conflicting bookings",
        "Loss of high-leverage business development hours"
      ]}
      solutions={[
        {
          title: "Inbox Zero Triage",
          desc: "Drafting replies, flagging urgent leads, filtering spam, and sorting threads cleanly."
        },
        {
          title: "Calendar Defense Guarding",
          desc: "Establishing hard daily meeting ceilings, scheduling buffers, and reserving deep work blocks."
        },
        {
          title: "Multi-Zone Scheduling Support",
          desc: "Sourcing, proposing, and securing appointments cleanly across complex global timezones."
        },
        {
          title: "Weekly Alignment Briefs",
          desc: "Structuring executive schedules, mapping meeting goals, and summarizing critical prep notes."
        },
        {
          title: "Automated Rules Setup",
          desc: "Formulating smart filters, inbox routing, auto-responders, and booking automation flows."
        }
      ]}
      whatsIncluded={[
        "Dedicated Assistant Team",
        "Inbox Audit & Filters Setup",
        "Calendar Guarding Policy",
        "Timezone Alignment System",
        "Prep Briefing Checklists",
        "Weekly Calendar Audits"
      ]}
      benefits={[
        "Pristine, responsive email coordination",
        "Uncompromised daily deep-work blocks",
        "Accurate, friction-free client scheduling",
        "Significant reduction in weekly task stress"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "C-Suite & Venture Executives",
        "Business Founders & Agency Owners",
        "High-Growth Professional Advisors",
        "Distributed Remote Directors",
        "Consultancy & Venture Partners"
      ]}
      process={[
        {
          title: "1. Workspace Audit",
          desc: "We analyze your folder clutter, scheduling loops, meeting loads, and priority rules."
        },
        {
          title: "2. Protocol Mapping",
          desc: "Define calendar boundary limits, VIP email lists, response tones, and automated rules."
        },
        {
          title: "3. Systems Integration",
          desc: "Securely link email, calendars, and meeting software using strict permission handshakes."
        },
        {
          title: "4. Daily Execution",
          desc: "Our specialists triage, reply to, archive, and calendar defend your workspaces on schedule."
        }
      ]}
      whyChooseUs={[
        {
          title: "Highly Disciplined Planners",
          desc: "Our assistants are trained extensively on cognitive defense and complex timezone scheduling."
        },
        {
          title: "Confidentiality Guaranteed",
          desc: "We maintain highly secure data procedures, keeping credentials and inbox access secure."
        }
      ]}
      faqs={[
        {
          q: "What scheduling software do you use?",
          a: "We work directly with Google Calendar, Microsoft Outlook, Calendly, Cal.com, Hubspot, and other tools."
        },
        {
          q: "How does the assistant know which emails to answer?",
          a: "We establish a clear response playbook mapping common queries, VIP rules, and templates beforehand."
        }
      ]}
      relatedServices={[
        "Virtual Assistant Services",
        "Executive Assistant Services",
        "Administrative Support"
      ]}
      ctaTitle="Take Command of Your Working Hours"
      ctaDesc="Stop fighting inbox fires. Partner with TOFU to deploy highly disciplined inbox and calendar defense systems."
      customSection={customStrategy}
    />
  );
}
