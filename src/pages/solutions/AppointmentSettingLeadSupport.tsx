import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, Target, PhoneCall, Calendar } from 'lucide-react';

export default function AppointmentSettingLeadSupport() {
  const [activeStrategy, setActiveStrategy] = useState(0);

  const strategies = [
    {
      phase: "Capture",
      title: "Inbound Lead Response",
      desc: "Instantly logging incoming lead queries, validating contact details, and initiating standard multi-channel qualification messages.",
      items: ["Speed-to-lead SLAs", "Inbound form routing", "Initial contact macros"]
    },
    {
      phase: "Qualify",
      title: "ICP Demographics Check",
      desc: "Cross-referencing lead profiles against company size, budget, geography, and industry parameters using LinkedIn and ZoomInfo.",
      items: ["ICP profile checks", "Company size gating", "Prospect background files"]
    },
    {
      phase: "Engage",
      title: "SDR Multi-Touch Follow-up",
      desc: "Managing multi-step email, phone, and social outreach workflows to secure interest and handle common objections.",
      items: ["Email sequence tracking", "Social message templates", "Objection handling guides"]
    },
    {
      phase: "Schedule",
      title: "Calendar Booking & Handoff",
      desc: "Scheduling meetings on account calendars, drafting pre-meeting briefs, and ensuring frictionless handoffs to Sales Execs.",
      items: ["Calendar synchronization", "Frictionless handoffs", "Pre-call summary briefs"]
    }
  ];

  const customSDR = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Target className="w-3.5 h-3.5" />
            Lead Qualification
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Lead Triage & Handoff Model
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Increase your speed-to-lead and keep your pipeline full. We turn raw inbound traffic into highly qualified sales meetings."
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
                  ? 'bg-white shadow-xl border-blue-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStrategy === idx ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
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
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2 block">
                PIPELINE PROTOCOL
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
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-blue-50/50 p-3 rounded-xl border border-blue-100/40">
                  <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <PhoneCall className="w-6 h-6 text-blue-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Outbound Velocity
                </h4>
              </div>
              <p className="text-xs text-blue-100 mb-6 leading-relaxed">
                We bridge your marketing and sales efforts, ensuring qualified opportunities are booked and detailed in CRM pipelines.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Under 10-minute response speeds on inbound leads</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-100">
                  <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Fully-documented sales handoffs to Executives</span>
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
      badge="APPOINTMENT SETTING & LEAD SUPPORT"
      title="Qualify Inbound Leads and Secure High-Value Sales Meetings"
      description="Slow inbound follow-ups freeze hot leads. Our Appointment Setting & Lead Support services deploy highly trained Sales Development Representatives (SDRs) to respond to leads, filter profiles against your ICP, handle objections, and schedule qualified appointments."
      whyMattersTitle="Speed-to-Lead Decides Deals"
      whyMattersDesc="Losing hours before replying to a web form dramatically lowers close rates. Deploying dedicated lead qualification specialists ensures every inbound inquiry is contacted, qualified, and scheduled onto sales calendars with zero delay."
      challenges={[
        "Inbound leads sitting neglected for days",
        "Sales executives wasting time on unqualified calls",
        "Disorganized CRM pipeline tracking and missing fields",
        "Low show rates on scheduled client meetings",
        "High salary overhead to recruit in-house outbound SDRs"
      ]}
      solutions={[
        {
          title: "Speed-to-Lead Inbound Triage",
          desc: "Responding to contact forms, emails, or live chats within minutes to capture hot prospect interest."
        },
        {
          title: "Rigorous ICP Lead Qualification",
          desc: "Reviewing prospects against demographics—such as company size, industry, and budget—before booking calls."
        },
        {
          title: "Objection Handling & Follow-ups",
          desc: "Managing multi-channel outreach campaigns to recover inactive opportunities and secure interest."
        },
        {
          title: "CRM Lead Pipeline Upkeep",
          desc: "Updating prospect profiles, assigning record owners, and logging historical meeting notes."
        },
        {
          title: "Calendar Booking & Handoffs",
          desc: "Scheduling appointments on Account Executive calendars and providing deep background briefings."
        }
      ]}
      whatsIncluded={[
        "Inbound Lead SLAs",
        "ICP Qualifying Checklists",
        "SDR Scripting playbooks",
        "CRM Syncing Integration",
        "Meeting Handoff Layouts",
        "Weekly Show Rate Reports"
      ]}
      benefits={[
        "Substantially higher lead-to-meeting conversion rates",
        "Account Executives focusing only on qualified deals",
        "Under-10-minute speed-to-lead outreach times",
        "Detailed background briefings before every call"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "High-Growth SaaS & Tech Firms",
        "B2B Consulting Agencies",
        "Digital Marketing Outfits",
        "Professional Financial Advisors",
        "Real Estate Brokerage Groups"
      ]}
      process={[
        {
          title: "1. Scripting & Alignment",
          desc: "We define your Ideal Customer Profile (ICP), map common objections, and draft outreach playbooks."
        },
        {
          title: "2. Tool Synchronization",
          desc: "Connect CRM pipelines, set up calendar booking integrations, and configure alert triggers."
        },
        {
          title: "3. Triage & Engagement",
          desc: "Deploy SDRs to monitor inboxes, qualify inbound leads, and initiate multi-step campaigns."
        },
        {
          title: "4. Meeting Handoff",
          desc: "Schedule calls on corporate calendars, draft prospect background packages, and audit show rates."
        }
      ]}
      whyChooseUs={[
        {
          title: "Highly Trained Sales Reps",
          desc: "Our SDRs are extensively coached on negotiation, professional etiquette, and software."
        },
        {
          title: "Strict Performance Accountability",
          desc: "We track outbound activity, speed-to-lead metrics, qualification rates, and show rates."
        }
      ]}
      faqs={[
        {
          q: "What CRM and booking systems do you support?",
          a: "We work directly with HubSpot CRM, Salesforce, Pipedrive, Calendly, and Cal.com."
        },
        {
          q: "Do you handle cold outbound calling?",
          a: "Our core focus is Qualifying Inbound leads and outbound multi-step nurture campaigns (social/email)."
        }
      ]}
      relatedServices={[
        "CRM Management",
        "Data Entry & Data Management",
        "Research & Business Intelligence"
      ]}
      ctaTitle="Keep Your Sales Calendars Filled with Opportunities"
      ctaDesc="Eliminate manual follow-up back-and-forths. Partner with TOFU to deploy highly responsive lead qualification pods."
      customSection={customSDR}
    />
  );
}
