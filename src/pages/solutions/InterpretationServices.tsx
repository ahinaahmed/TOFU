import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function InterpretationServices() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* TOFU Global Communication Framework */}
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU Global Communication Framework</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Prepare</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Meeting Objectives<br/>
                Participants Info<br/>
                Business Context<br/>
                Industry Terminology
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Interpret</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Simultaneous Flow<br/>
                Consecutive Pauses<br/>
                Virtual Meeting Sync<br/>
                Executive Support
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Facilitate</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Negotiations Settle<br/>
                Conferences Deliver<br/>
                Cross-Border Meetings<br/>
                Strategic Discussions
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Strengthen</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Mutual Trust<br/>
                Active Collaboration<br/>
                Cultural Understanding<br/>
                Business Relationships
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4 text-xl">5</div>
              <h3 className="font-bold text-gray-900 mb-2">Grow</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Global Partnerships<br/>
                International Expansion<br/>
                Multilingual Operations<br/>
                Sustainable Success
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Executive Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Are Language Barriers Limiting Your Global Business?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          International opportunities can be lost when conversations are misunderstood or cultural nuances are overlooked.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Meetings require repeated clarification",
            "Negotiations are slowed by language gaps",
            "International clients struggle to communicate effectively",
            "Technical discussions lose accuracy during translation",
            "Global teams face collaboration challenges",
            "Business terminology is interpreted inconsistently",
            "Cross-cultural misunderstandings affect relationships",
            "International conferences lack multilingual support"
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these challenges, it's time for a Global Communication Assessment with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Book a Global Communication Assessment
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="INTERPRETATION SERVICES"
      title="Connect Globally Through Professional Business Interpretation"
      description="Successful international business depends on clear and accurate communication. During meetings, negotiations, conferences, and cross-border collaborations, even small misunderstandings can impact relationships, decisions, and business outcomes."
      whyMattersTitle="Why Interpretation Services Matter"
      whyMattersDesc="Global conversations require accurate understanding. Professional Interpretation Services help organizations eliminate language barriers and improve international collaboration to build stronger relationships."
      challenges={[
        "Language barriers during meetings",
        "Miscommunication in negotiations",
        "Cultural misunderstandings",
        "Difficulty communicating with overseas clients",
        "Inefficient multilingual conferences",
        "Poor interpretation quality",
        "Delays caused by communication gaps",
        "Inconsistent business terminology",
        "Cross-border collaboration challenges",
        "Reduced stakeholder confidence"
      ]}
      solutions={[
        {
          title: "Simultaneous Interpretation",
          desc: "Provide real-time interpretation during conferences, seminars, webinars, and large-scale international events without interrupting the speaker."
        },
        {
          title: "Consecutive Interpretation",
          desc: "Support business meetings, negotiations, interviews, and presentations where speakers pause to allow accurate interpretation."
        },
        {
          title: "Virtual Meeting Interpretation",
          desc: "Enable multilingual communication during Zoom, Microsoft Teams, Google Meet, and other online business meetings."
        },
        {
          title: "Conference Interpretation",
          desc: "Deliver professional interpretation for international conferences, business forums, workshops, and corporate events."
        },
        {
          title: "Business Negotiation Interpretation",
          desc: "Facilitate clear communication during commercial negotiations, partnership discussions, and executive meetings."
        },
        {
          title: "On-site Interpretation",
          desc: "Provide in-person interpretation support for business visits, site inspections, factory tours, training sessions, and corporate events."
        },
        {
          title: "Remote Interpretation",
          desc: "Offer interpretation services through secure digital platforms, allowing businesses to communicate globally without geographical limitations."
        },
        {
          title: "Executive Interpretation Support",
          desc: "Deliver confidential interpretation for executive leadership meetings, board discussions, investor presentations, and high-level strategic conversations."
        }
      ]}
      whatsIncluded={[
        "Communication Needs Assessment",
        "Industry Terminology Preparation",
        "Interpreter Briefing",
        "Glossary Development",
        "Live Interpretation Support",
        "Cultural Communication Guidance",
        "Quality Assurance",
        "Post-Session Review",
        "Confidentiality Agreement",
        "Ongoing Language Support"
      ]}
      benefits={[
        "Clear multilingual communication",
        "Stronger international relationships",
        "Better meeting outcomes",
        "Faster decision-making",
        "Reduced communication risks",
        "Professional business representation",
        "Improved collaboration",
        "Greater global confidence"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "International Businesses",
        "Corporate Executives",
        "Government Organizations",
        "NGOs",
        "Legal Firms",
        "Healthcare Providers",
        "Manufacturers",
        "Educational Institutions",
        "Technology Companies",
        "Global Investors"
      ]}
      process={[
        { title: "1. Requirement Assessment", desc: "Understand your meeting objectives, participants, industries, required languages, and communication goals." },
        { title: "2. Preparation", desc: "Review agendas, terminology, presentations, business documents, and industry-specific vocabulary before the session." },
        { title: "3. Live Interpretation", desc: "Provide accurate, professional, and culturally appropriate interpretation throughout the event or meeting." },
        { title: "4. Quality Review", desc: "Evaluate communication quality, gather feedback, and identify improvements for future engagements." },
        { title: "5. Ongoing Language Support", desc: "Support recurring meetings, international partnerships, conferences, and long-term multilingual business communication." }
      ]}
      whyChooseUs={[
        { title: "Business Communication Expertise", desc: "We understand business conversations, industry terminology, and executive communication requirements." },
        { title: "Cultural Awareness", desc: "We help organizations communicate respectfully and effectively across different cultures—not just different languages." },
        { title: "Confidential & Professional", desc: "Sensitive business discussions are handled with strict confidentiality and professionalism." },
        { title: "Flexible Delivery", desc: "Support is available for virtual meetings, hybrid events, conferences, executive sessions, and on-site engagements." },
        { title: "Long-Term International Partnership", desc: "We help organizations build lasting international relationships through reliable communication support." }
      ]}
      faqs={[
        { q: "Which interpretation methods do you provide?", a: "We offer simultaneous, consecutive, virtual, remote, conference, executive, and on-site interpretation based on your business needs." },
        { q: "Can TOFU support online meetings?", a: "Yes. We provide interpretation support for Zoom, Microsoft Teams, Google Meet, Webex, and other virtual collaboration platforms." },
        { q: "Do you provide interpreters for business negotiations?", a: "Absolutely. We support executive meetings, commercial negotiations, investor discussions, and strategic partnerships." },
        { q: "Can you support recurring international meetings?", a: "Yes. We provide ongoing interpretation support for organizations with regular cross-border communication." },
        { q: "How do you prepare for technical meetings?", a: "We review meeting agendas, terminology, presentations, and supporting documents to ensure accurate interpretation." }
      ]}
      relatedServices={[
        "Translation & Localization Services",
        "International Documentation Support",
        "Cross-Border Business Support",
        "International Business Consulting",
        "Global Virtual Executive Support"
      ]}
      ctaTitle="Communicate with Confidence Across Borders"
      ctaDesc="Every successful international partnership begins with clear communication. Partner with TOFU to eliminate language barriers, strengthen business relationships, and communicate confidently in every global conversation."
      customSection={customSection}
    />
  );
}
