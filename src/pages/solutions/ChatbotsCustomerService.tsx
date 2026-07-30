import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function ChatbotsCustomerService() {
  return (
    <ServiceTemplate
      badge="CHATBOTS & CUSTOMER SERVICE AI"
      title="Deliver 24/7 Intelligent Customer Support"
      description="Elevate your customer experience while reducing support costs. TOFU designs and deploys advanced, AI-powered chatbots and virtual assistants that understand context, resolve issues instantly, and qualify leads round-the-clock."
      whyMattersTitle="Why Customer Service AI Matters"
      whyMattersDesc="Modern consumers expect immediate, accurate responses regardless of the time of day. Traditional rule-based chatbots frustrate users, but modern AI assistants provide human-like, conversational support that dramatically improves satisfaction and frees your human team to handle complex issues."
      challenges={[
        "High volume of repetitive customer inquiries overwhelming support teams",
        "Inability to provide 24/7 support without massive staffing costs",
        "Frustrating, rigid 'press 1 for X' chatbot experiences",
        "Missed sales opportunities because leads aren't engaged immediately",
        "Inconsistent answers provided by different support agents"
      ]}
      solutions={[
        { title: "Generative AI Chatbots", desc: "Deploy sophisticated chatbots powered by LLMs that converse naturally and understand complex user intent." },
        { title: "Knowledge Base Integration", desc: "Train the AI exclusively on your website, FAQs, and internal documents to ensure highly accurate, brand-aligned answers." },
        { title: "Automated Lead Qualification", desc: "Build conversational bots that engage visitors, ask qualifying questions, and automatically route high-value leads to sales." },
        { title: "Omnichannel Deployment", desc: "Integrate AI support across your Website, WhatsApp, Facebook Messenger, and SMS." },
        { title: "Human Handoff Systems", desc: "Design seamless escalation paths where the AI transfers complex issues to a human agent, complete with chat history." }
      ]}
      benefits={[
        "Provide instant, accurate responses to customers 24/7/365",
        "Reduce support ticket volume by automating repetitive inquiries",
        "Dramatically lower customer service operational costs",
        "Increase lead conversion rates through immediate website engagement",
        "Ensure consistent brand voice and accurate information delivery",
        "Empower human agents to focus on high-value, complex customer needs"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "E-Commerce & Retail Brands",
        "SaaS & Tech Companies",
        "Real Estate & Property Management",
        "Healthcare Providers",
        "Educational Institutions",
        "Travel & Hospitality"
      ]}
      process={[
        { title: "1. Intent & Flow Design", desc: "We identify the most common customer inquiries and design the conversational strategy and personality of the bot." },
        { title: "2. Knowledge Ingestion", desc: "We connect the AI to your specific data sources—help centers, product catalogs, and company policies." },
        { title: "3. Bot Development", desc: "We build the conversational agent, implementing guardrails to ensure it stays on-topic and professional." },
        { title: "4. Testing & Refinement", desc: "We run extensive simulations to refine responses, tone, and accuracy before going live." },
        { title: "5. Deployment & Analytics", desc: "We launch across your chosen channels and set up dashboards to monitor engagement, satisfaction, and ROI." }
      ]}
      whyChooseUs={[
        { title: "Conversational Design Expertise", desc: "We don't just plug in an API; we design natural, engaging conversational flows that feel human." },
        { title: "Strict AI Guardrails", desc: "We implement robust security and prompt engineering to prevent the bot from hallucinating or discussing off-brand topics." },
        { title: "Deep Integrations", desc: "We connect your bot to your CRM (HubSpot, Salesforce, etc.) so conversations turn into actionable data." },
        { title: "Multilingual Capabilities", desc: "We deploy bots capable of supporting your global audience in dozens of languages natively." },
        { title: "Continuous Optimization", desc: "We analyze real user interactions post-launch to continually improve the bot's resolution rate." }
      ]}
      faqs={[
        { q: "Will the AI give wrong answers to my customers?", a: "By using RAG (Retrieval-Augmented Generation) and strict guardrails, we restrict the AI to only answer using your approved documentation, drastically minimizing the risk of incorrect information." },
        { q: "Can the chatbot integrate with WhatsApp?", a: "Yes, we can deploy the same intelligent assistant across your website, WhatsApp Business, Messenger, and other platforms." },
        { q: "What happens if the bot can't answer a question?", a: "We always build a 'human handoff' protocol. If the bot is unsure or the user requests a human, the conversation (and context) is seamlessly transferred to your live support team." },
        { q: "How long does it take to launch?", a: "A tailored, knowledge-integrated AI chatbot can typically be designed, tested, and deployed in 2 to 4 weeks." }
      ]}
      relatedServices={["AI Implementation", "Process Automation", "Website Development", "Branding & Creative Solutions"]}
      ctaTitle="Upgrade Your Customer Experience Today"
      ctaDesc="Deliver instant, intelligent support that delights your customers and reduces your overhead. Let TOFU build your customized AI support assistant."
      customSection={null}
    />
  );
}
