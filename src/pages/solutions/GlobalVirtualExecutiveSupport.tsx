import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function GlobalVirtualExecutiveSupport() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU Global Executive Support Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Executive Support Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Organize</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Calendar Management<br/>
                Email Prioritization<br/>
                Task Sorting<br/>
                Documentation Setup
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Coordinate</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Global Meetings<br/>
                International Teams<br/>
                Client Comms<br/>
                Partners Sync
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Execute</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Executive Admin<br/>
                Professional Comms<br/>
                Action-item Reporting<br/>
                Active Follow-ups
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Optimize</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Productivity Lift<br/>
                Time Optimization<br/>
                Workflow Efficiency<br/>
                Executive Decision Support
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Lead</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Strategic Priority Focus<br/>
                Global Expansion Settle<br/>
                Business Growth Focus<br/>
                Executive Excellence
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Administrative Work Slowing Down Your Leadership?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          As businesses expand globally, executives often spend more time managing operations than driving strategy.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your calendar is difficult to manage across multiple time zones",
            "Important emails remain unanswered for too long",
            "Meetings consume excessive administrative time",
            "Follow-ups are inconsistent",
            "Executive reports are prepared at the last minute",
            "Travel coordination creates unnecessary stress",
            "Administrative tasks reduce strategic focus",
            "International operations lack centralized coordination"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your executive team recognizes two or more of these challenges, it's time for a Global Executive Support Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a Global Executive Support Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="GLOBAL VIRTUAL EXECUTIVE SUPPORT"
      title="Executive Support Without Borders"
      description="Managing an international business requires exceptional organization, communication, and coordination. Executives often juggle multiple time zones, global meetings, international travel, overseas partners, customer communications, and operational responsibilities."
      whyMattersTitle="Why Global Executive Support Matters"
      whyMattersDesc="Leadership should focus on decisions—not administrative complexity. Professional Global Virtual Executive Support helps organizations coordinate cross-border logistics, schedule meetings across zones, and lift executive productivity."
      challenges={[
        "Managing multiple time zones",
        "Overloaded calendars",
        "Delayed email responses",
        "International meeting coordination",
        "Business travel planning",
        "Administrative overload",
        "Poor documentation management",
        "Communication bottlenecks",
        "Task prioritization challenges",
        "Remote team coordination"
      ]}
      solutions={[
        {
          title: "Executive Calendar Management",
          desc: "Manage appointments, board meetings, international schedules, reminders, recurring events, and executive availability across different time zones."
        },
        {
          title: "International Email Management",
          desc: "Organize executive inboxes, prioritize messages, draft professional responses, monitor follow-ups, and maintain communication workflows."
        },
        {
          title: "Global Meeting Coordination",
          desc: "Schedule meetings, prepare agendas, distribute invitations, coordinate participants, record action items, and track meeting outcomes."
        },
        {
          title: "International Travel Coordination",
          desc: "Assist with itinerary planning, accommodation coordination, transportation schedules, travel documentation checklists, and meeting logistics. (Note: Bookings are routed through preferred travel channels.)"
        },
        {
          title: "Executive Documentation Support",
          desc: "Prepare reports, presentations, executive summaries, proposals, meeting minutes, business correspondence, and confidential documentation."
        },
        {
          title: "Cross-Time-Zone Coordination",
          desc: "Coordinate activities across multiple countries, international teams, clients, vendors, and business partners."
        },
        {
          title: "Task & Priority Management",
          desc: "Track executive action items, deadlines, approvals, project updates, and business priorities to improve daily productivity."
        },
        {
          title: "Executive Operations Support",
          desc: "Coordinate administrative workflows, internal communications, stakeholder follow-ups, reporting, and operational activities on behalf of leadership."
        }
      ]}
      whatsIncluded={[
        "Executive Needs Assessment",
        "Calendar & Email Management",
        "Meeting Coordination",
        "Documentation Support",
        "Travel Coordination",
        "Task Tracking",
        "Executive Reporting",
        "Confidential Administrative Support",
        "Workflow Optimization",
        "Ongoing Executive Assistance"
      ]}
      benefits={[
        "Higher executive productivity",
        "Better time management",
        "Improved global coordination",
        "Faster decision-making",
        "Reduced administrative burden",
        "Better communication management",
        "Stronger organizational efficiency",
        "Greater leadership focus"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "CEOs",
        "Founders",
        "Managing Directors",
        "Business Owners",
        "International Consultants",
        "Investors",
        "Executive Leadership Teams",
        "SaaS Companies",
        "Enterprise Organizations",
        "Professional Service Firms"
      ]}
      process={[
        { title: "1. Executive Assessment", desc: "Understand your daily workflow, priorities, communication style, business operations, and executive support requirements." },
        { title: "2. Workflow Integration", desc: "Integrate with your calendar, communication tools, documentation systems, and collaboration platforms while respecting your existing processes." },
        { title: "3. Executive Support Delivery", desc: "Manage scheduling, communications, documentation, coordination, reporting, and administrative activities with professionalism and confidentiality." },
        { title: "4. Performance Optimization", desc: "Review productivity improvements, workflow efficiency, response times, and executive satisfaction to refine support processes." },
        { title: "5. Long-Term Executive Partnership", desc: "Continuously adapt support as your responsibilities, business operations, and international activities evolve." }
      ]}
      whyChooseUs={[
        { title: "Executive-Level Professionalism", desc: "We understand the demands placed on business leaders and provide support that reflects executive standards." },
        { title: "Global Coordination Expertise", desc: "Our team is experienced in coordinating international operations across multiple countries, cultures, and time zones." },
        { title: "Confidential & Secure", desc: "Executive communications, documentation, and business information are managed with strict confidentiality and professionalism." },
        { title: "Flexible & Scalable", desc: "Whether you require a few hours of weekly support or a dedicated executive support team, our services scale with your business." },
        { title: "Long-Term Executive Partnership", desc: "We aim to become a trusted extension of your leadership team—not simply an outsourced assistant." }
      ]}
      faqs={[
        { q: "Is this different from a Virtual Assistant?", a: "Yes. While traditional virtual assistants focus on routine tasks, our Global Virtual Executive Support service is designed specifically for executives managing international operations, strategic priorities, and cross-border coordination." },
        { q: "Can TOFU support executives across different time zones?", a: "Absolutely. We coordinate schedules, meetings, and communications across multiple countries and global teams." },
        { q: "Do you handle confidential business information?", a: "Yes. Confidentiality is a core part of our executive support process, supported by secure workflows and professional standards." },
        { q: "Can you coordinate with my international clients and partners?", a: "Yes. We professionally manage communications, scheduling, follow-ups, and coordination with international stakeholders." },
        { q: "Can the support grow with my business?", a: "Absolutely. Our executive support services are designed to scale as your responsibilities, team, and international operations expand." }
      ]}
      relatedServices={[
        "Executive Assistant Services",
        "Cross-Border Business Support",
        "International Business Consulting",
        "International Documentation Support",
        "Corporate Support Services"
      ]}
      ctaTitle="Lead Globally. We'll Handle the Operations."
      ctaDesc="Your time is best spent leading your business—not managing calendars, emails, and administrative tasks. Partner with TOFU for executive support that keeps your international operations organized, efficient, and always moving forward."
      customSection={customSection}
    />
  );
}
