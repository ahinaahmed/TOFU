import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Calendar, FileText, Send } from 'lucide-react';

export default function ExecutiveAssistant() {
  const [activeStrategy, setActiveStrategy] = useState(0);

  const strategies = [
    {
      phase: "Filter",
      title: "Gatekeeping & Triage",
      desc: "Protecting the executive's time by acting as a single point of contact for external emails, requests, and inquiries.",
      items: ["Email Gatekeeping", "Meeting Request Triage", "VIP Prioritization"]
    },
    {
      phase: "Align",
      title: "Calendar Harmonization",
      desc: "Structuring meeting agendas, preparing briefings, configuring timezone handoffs, and reserving focus-blocks.",
      items: ["Focus Time Defending", "Multi-Timezone Syncs", "Agenda Setup"]
    },
    {
      phase: "Brief",
      title: "Meeting Preparedness",
      desc: "Ensuring executives walk into meetings fully briefs with attendee backgrounds, previous action items, and data reviews.",
      items: ["Briefing Document Prep", "Action Item Auditing", "Stakeholder Profiles"]
    },
    {
      phase: "Follow-up",
      title: "Project Tracking Support",
      desc: "Coordinating task execution with direct reports to monitor milestones and ensure deliverable deadlines are hit on time.",
      items: ["Status Dashboard Updates", "Milestone Follow-ups", "Internal Comms Alignment"]
    }
  ];

  const customStrategy = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <ShieldCheck className="w-3.5 h-3.5" />
            Executive Alignment
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            The EA Partnership Strategy
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "An Executive Assistant is not just an admin—they are an operational partner who safeguards executive cognitive energy."
          </p>
        </div>

        {/* Step Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {strategies.map((strat, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStrategy(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStrategy === idx 
                  ? 'bg-white shadow-xl border-indigo-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStrategy === idx ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{strat.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{strat.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
                STRATEGY PILLAR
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/40">
                  <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950 to-blue-900 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-indigo-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Operational Focus
                </h4>
              </div>
              <p className="text-xs text-indigo-100 mb-6 leading-relaxed">
                We maintain complete confidentiality while ensuring executive operations proceed with maximum speed and coordination.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>C-Suite level presentation deck editing</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-indigo-100">
                  <Send className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>External stakeholder meeting coordination</span>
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
      badge="EXECUTIVE ASSISTANT SERVICES"
      title="High-Level Strategic Support for Business Leaders"
      description="Safeguard your focus and optimize your day. Our Executive Assistant Services provide top-tier administrative partners who seamlessly integrate into your workflow, coordinating stakeholder operations, managing diaries, and protecting executive hours."
      whyMattersTitle="Maximize Executive Efficacy"
      whyMattersDesc="High-impact leadership requires deep strategic focus. An elite Executive Assistant takes ownership of routine communications, meeting schedules, reporting, and travel planning, eliminating decision fatigue and maximizing executive impact."
      challenges={[
        "Unregulated, chaotic calendars & constant double-bookings",
        "Stakeholder communication bottlenecks",
        "Inefficient meeting operations and lack of briefing records",
        "Scattered files and disheveled travel plans",
        "Cognitive fatigue due to endless task-switching"
      ]}
      solutions={[
        {
          title: "Proactive Calendar Architecture",
          desc: "Establishing structured meeting boundaries, focus blocks, priority rules, and global timezone coordination."
        },
        {
          title: "Communications Gatekeeping",
          desc: "Triage incoming requests, managing email pipelines, drafting corporate statements, and defending cognitive limits."
        },
        {
          title: "Comprehensive Briefing Packages",
          desc: "Providing detailed briefing materials, attendee background profiles, previous minutes, and research before every meeting."
        },
        {
          title: "Stakeholder & Committee Coordination",
          desc: "Orchestrating board meetings, setting agendas, recording minutes, and tracking executive deliverable timelines."
        },
        {
          title: "Executive Presentation Design",
          desc: "Assisting with high-profile business proposals, compiling executive reporting, and polishing slide decks."
        }
      ]}
      whatsIncluded={[
        "Dedicated EA Specialist Match",
        "Confidentiality & NDA Standards",
        "Calendar Defense Ruleset",
        "Inbox Management Integration",
        "Meeting Agenda Frameworks",
        "Daily Operations Briefing"
      ]}
      benefits={[
        "Elimination of daily scheduling fatigue",
        "Uninterrupted blocks of high-leverage focus time",
        "Pristinely organized meetings and action items",
        "Highly polished, professional stakeholder contact"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Chief Executive Officers (CEOs)",
        "Founders & Venture Partners",
        "VPs & Departmental Directors",
        "Managing Directors & Consultants",
        "Board Members & Committee Leads"
      ]}
      process={[
        {
          title: "1. Leadership Mapping",
          desc: "Analyze executive goals, daily friction points, communication styles, and meeting preferences."
        },
        {
          title: "2. Rules of Engagement",
          desc: "Establish clear gatekeeping directives, focus-block criteria, and emergency escalation workflows."
        },
        {
          title: "3. Systems Integration",
          desc: "Deploy secure credential handshakes, integrate calendar settings, and sync communication channels."
        },
        {
          title: "4. Unified Partnership",
          desc: "Your EA manages day-to-day coordination, stakeholder outreach, folder filing, and schedules."
        }
      ]}
      whyChooseUs={[
        {
          title: "Elite Communication Style",
          desc: "Our EAs are corporate-ready professionals, maintaining strict professional boundaries and elite etiquette."
        },
        {
          title: "Absolute Discretion & Integrity",
          desc: "We enforce high-security data operations, safeguarding critical corporate strategies and trade secrets."
        }
      ]}
      faqs={[
        {
          q: "Do you offer calendar-only support?",
          a: "Our EA services are comprehensive, but we can configure assistance focus to center primarily on inbox and calendar guarding."
        },
        {
          q: "How does the EA handle meeting rescheduling?",
          a: "The EA coordinates with third-party coordinators proactively, proposing alternative blocks without requiring executive back-and-forth."
        }
      ]}
      relatedServices={[
        "Virtual Assistant Services",
        "Administrative Support",
        "Email & Calendar Management"
      ]}
      ctaTitle="Lead with Absolute Clarity and Focus"
      ctaDesc="Outsource the routine administrative friction. Partner with an elite TOFU Executive Assistant to align your daily productivity."
      customSection={customStrategy}
    />
  );
}
