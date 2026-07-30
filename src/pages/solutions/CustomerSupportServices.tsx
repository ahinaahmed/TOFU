import React, { useState } from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { ShieldCheck, MessageSquare, Clock, Heart } from 'lucide-react';

export default function CustomerSupportServices() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      phase: "Respond",
      title: "Omnichannel Triage",
      desc: "Instant routing and filtering of inbound queries across Email, Live Chat, Slack, and ticketing desks (Zendesk, Intercom).",
      items: ["Ticket Routing SLA", "Spam & Sales Filtering", "Urgency Categorization"]
    },
    {
      phase: "Resolve",
      title: "Standardized Resolution",
      desc: "Solving customer requests using highly tailored macros, detailed internal knowledge bases, and team guidelines.",
      items: ["Knowledge Base Lookups", "SOP Resolution Macros", "SaaS Bug Escalations"]
    },
    {
      phase: "Audit",
      title: "Continuous Quality Checks",
      desc: "Conducting audits on conversation records, evaluating tone of voice, customer sentiment, and resolving process delays.",
      items: ["CSAT & CES Monitoring", "Conversation Tone Audits", "Response Timing Checks"]
    },
    {
      phase: "Improve",
      title: "Feedback Synchronization",
      desc: "Aggregating customer complaints and feature requests to feedback maps to aid product or service improvements.",
      items: ["Bug Backlog Syncing", "Feature Request Bundling", "Churn Risk Alerts"]
    }
  ];

  const customExperience = (
    <div className="py-20 bg-gray-50 border-t border-b border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-600 bg-pink-100 px-3 py-1 rounded-full flex items-center gap-2.5 justify-center mx-auto w-fit">
            <Heart className="w-3.5 h-3.5" />
            Customer First
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            TOFU Customer Care Delivery Model
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto italic">
            "Customer support is not a cost center—it is the single most powerful driver of customer retention and brand equity."
          </p>
        </div>

        {/* Step tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {stages.map((stage, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveStage(idx)}
              className={`p-6 rounded-[24px] border transition duration-300 cursor-pointer ${
                activeStage === idx 
                  ? 'bg-white shadow-xl border-pink-500 scale-105' 
                  : 'bg-white/60 hover:bg-white shadow-sm border-gray-100'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  activeStage === idx ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {idx + 1}
                </span>
                <span className="font-bold tracking-wider uppercase text-[10px] text-gray-400">{stage.phase}</span>
              </div>
              <h4 className="font-bold text-gray-900 text-sm mb-1">{stage.title}</h4>
            </div>
          ))}
        </div>

        {/* Details Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-600 mb-2 block">
                DELIVERY PROTOCOL
              </span>
              <h3 className="text-2xl font-bold text-gray-950 mb-3">
                {stages[activeStage].title}
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {stages[activeStage].desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              {stages[activeStage].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-pink-50/50 p-3 rounded-xl border border-pink-100/40">
                  <ShieldCheck className="w-4 h-4 text-pink-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-pink-950 to-indigo-950 text-white p-8 rounded-3xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-6 h-6 text-pink-400 shrink-0" />
                <h4 className="font-extrabold text-white text-base uppercase tracking-wider">
                  Retention Metrics
                </h4>
              </div>
              <p className="text-xs text-pink-100 mb-6 leading-relaxed">
                Our support specialists protect your revenue. We deliver rapid response rates and friendly, highly skilled helpdesk representation.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-pink-100">
                  <Clock className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Average First-Response under 15 minutes</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-pink-100">
                  <Clock className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Continuous 95%+ Customer Satisfaction (CSAT)</span>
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
      badge="CUSTOMER SUPPORT SERVICES"
      title="Deliver World-Class Omnichannel Customer Support"
      description="Slow customer replies drive churn. Our Customer Support Services deploy highly-skilled customer experience teams to run your ticketing desk, email pipelines, and live chat, ensuring reliable, empathetic resolutions under strict SLA metrics."
      whyMattersTitle="Great Support Drives Loyalty"
      whyMattersDesc="Customer interactions define your brand value. Providing high-speed, accurate, and professional customer responses establishes brand trust, lowers customer acquisition costs, boosts user lifetime value, and protects your reputation."
      challenges={[
        "Slow, neglected inbox response times",
        "Disorganized ticketing queues & lost complaints",
        "Impersonal, cold conversation scripts",
        "Failure to document bugs and sync product feedback",
        "High staffing overhead for in-house helpdesks"
      ]}
      solutions={[
        {
          title: "Omnichannel Queue Management",
          desc: "Monitoring, sorting, and routing incoming help desk inquiries across Intercom, Zendesk, Help Scout, or Gmail."
        },
        {
          title: "Active Ticket Resolution",
          desc: "Interacting with clients, answering questions, debugging minor account errors, and handling escalations."
        },
        {
          title: "SOP Macro & Template Library",
          desc: "Developing clear, on-brand response guidelines, macro templates, and knowledge repositories."
        },
        {
          title: "CSAT & Feedback Audits",
          desc: "Reviewing conversation transcripts, monitoring satisfaction metrics, and reporting feature gaps."
        },
        {
          title: "Bug & Escalation Syncing",
          desc: "Drafting technical ticket reports for engineering teams, and alerting accounts to premium churn risks."
        }
      ]}
      whatsIncluded={[
        "Help Desk Integration",
        "SLA Response Assurances",
        "Standard Response Matrices",
        "Customer Satisfaction Dashboards",
        "Weekly Churn Risk Alerts",
        "Escalation Workflow Setup"
      ]}
      benefits={[
        "Drastically improved customer reply times",
        "Fully managed coverage without hiring overhead",
        "Consistent brand voice across all touchpoints",
        "Systemic mapping of customer requests and bugs"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "SaaS & Tech Companies",
        "E-commerce Brands",
        "Professional Agencies",
        "Membership & Community Sites",
        "High-Growth Digital Startups"
      ]}
      process={[
        {
          title: "1. Audit Helpdesk",
          desc: "We analyze current queue loads, reply times, customer feedback, and common issue patterns."
        },
        {
          title: "2. Draft Playbooks",
          desc: "Create comprehensive resolution playbooks, tone-of-voice guides, macros, and escalation procedures."
        },
        {
          title: "3. Tool Syncing",
          desc: "Grant workspace access, configure SLA clocks, setup tracking boards, and run pilot mock reviews."
        },
        {
          title: "4. Live Support Operations",
          desc: "Our support specialists manage queues daily, responding to customers, logging bugs, and reporting CSAT."
        }
      ]}
      whyChooseUs={[
        {
          title: "Highly Skilled CX Specialists",
          desc: "Our support teams are highly empathetic, technically proficient, and thoroughly trained on software."
        },
        {
          title: "Continuous Metric Governance",
          desc: "We provide comprehensive reporting, proving our first-response speed, CSAT scores, and ticket volume."
        }
      ]}
      faqs={[
        {
          q: "What helpdesk systems do you support?",
          a: "We work with Zendesk, Intercom, Help Scout, HubSpot Service Hub, Crisp, Front, and custom Gmail accounts."
        },
        {
          q: "Do you offer 24/7 coverage?",
          a: "We provide comprehensive support during standard and extended business hours, and can scale to 24/7 coverage based on ticket volume."
        }
      ]}
      relatedServices={[
        "Virtual Assistant Services",
        "CRM Management",
        "Back Office Operations"
      ]}
      ctaTitle="Accelerate Your Resolution Speeds Today"
      ctaDesc="Delight your customers with instant, expert care. Deploy TOFU's customer support specialists to scale client satisfaction."
      customSection={customExperience}
    />
  );
}
