import React from 'react';
import { Cpu, Brain, Sparkles, MessageSquare, Database, ShieldAlert } from 'lucide-react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function AITransformationPackage() {
  return (
    <ServiceTemplate
      badge="AI TRANSFORMATION PACKAGE"
      title="Harness Private Enterprise AI & Smart Autonomous Agents"
      description="Using public AI interfaces can leak confidential corporate data and leads to generic, unoptimized output. To gain a true competitive advantage, businesses must integrate custom, secure, and context-aware Artificial Intelligence directly into their products and operational pipelines. Our AI Transformation Package designs and engineers private enterprise knowledge search databases, intelligent customer support agents, and automated document analysis pipelines using cutting-edge models like Google Gemini."
      whyMattersTitle="Transforming Knowledge into Actionable Power"
      whyMattersDesc="Modern organizations are drowning in unorganized manuals, contracts, and support tickets. We design enterprise-grade AI solutions that securely parse internal documentation, solve customer inquiries autonomously in seconds, extract insights from financial records, and summarize long contracts without sacrificing security."
      challenges={[
        "Employees spending hours manually searching through scattered corporate files and PDF documentation",
        "High customer support ticket volumes causing delayed response times and customer churn",
        "High risk of leaking proprietary, sensitive company data through public AI chatbots",
        "Inefficient data extraction from unstructured files like customer emails, purchase orders, and contracts"
      ]}
      solutions={[
        {
          title: "Private Enterprise RAG (Knowledge Hub)",
          desc: "We build a secure Retrieval-Augmented Generation (RAG) system. It indexes your company's PDFs, Wiki articles, and manuals, allowing employees to instantly query and search proprietary records with zero data-leakage.",
          icon: Database,
          color: "text-cyan-600 bg-cyan-50 border-cyan-100"
        },
        {
          title: "Intelligent Customer Support Agents",
          desc: "Custom-coded support bots trained on your product guidelines. They resolve common support queries, check order status via API tool-calling, and escalate complex issues to human agents.",
          icon: MessageSquare,
          color: "text-blue-600 bg-blue-50 border-blue-100"
        },
        {
          title: "AI-Assisted Document Analysis",
          desc: "We deploy pipelines that automatically read incoming emails, invoices, and legal contracts, summarize key clauses, extract metadata, and flag unusual terms in seconds.",
          icon: Sparkles,
          color: "text-purple-600 bg-purple-50 border-purple-100"
        },
        {
          title: "Advanced Sentiment & Lead Routing",
          desc: "AI engines that evaluate the mood and intent of incoming messages, automatically assigning urgent or high-value inquiries to your best-performing sales or support representatives.",
          icon: Brain,
          color: "text-indigo-600 bg-indigo-50 border-indigo-100"
        }
      ]}
      benefits={[
        "Provides 100% Secure Private AI Environments Protecting Your Proprietary Corporate Data",
        "Reduces Customer Support Response Times from Hours to Milliseconds",
        "Slashes Employee Research Time by Surfacing Internal Documents Instantly",
        "Automates Complex Text Extraction Tasks with Up to 99% Precision",
        "Integrates Directly with Google Gemini API and Modern Vector Databases",
        "Enables Unprecedented Scale in Customer Communication with Low Operating Costs"
      ]}
      targetAudienceTitle="Who This Package is Built For"
      targetAudience={[
        "Enterprise Divisions Looking to Safely Introduce GenAI into Daily Workflows",
        "Customer Service Teams Managing High Ticket Volumes and Multi-Language Support",
        "Legal and Financial Departments Reviewing Dense Contracts, Invoices, and Statements",
        "Software Teams Seeking to Integrate Intelligent AI Features inside Their Apps"
      ]}
      process={[
        { title: "1. AI Readiness Assessment", desc: "We audit your data architecture, identify candidate workflows for AI integration, and outline safety and privacy compliance parameters." },
        { title: "2. Vector Database Setup", desc: "Our team securely processes and embeds your unstructured internal documentation (PDFs, docs) into a high-performance vector database." },
        { title: "3. Model Tuning & Integration", desc: "We connect leading LLMs (like Gemini Flash/Pro) and write custom system instructions, fallback rules, and secure tool-calling modules." },
        { title: "4. Verification & Guardrails", desc: "We implement rigorous validation tests to prevent hallucinations, secure endpoints, and launch a beautiful web interface for your team." }
      ]}
      whyChooseUs={[
        { title: "Security First Approach", desc: "We implement isolated cloud infrastructure to ensure your sensitive business data is never used to train public models." },
        { title: "Gemini API Experts", desc: "As certified Google AI Studio builders, we specialize in high-context, ultra-fast, and cost-effective integrations of Google's state-of-the-art models." },
        { title: "Enterprise-Ready Guardrails", desc: "We write strict safety filters and fallback scripts to ensure the AI's output is consistently professional, safe, and aligned with your brand." }
      ]}
      faqs={[
        { q: "Will our internal business files be visible to the public or used for training?", a: "No. We build dedicated, private cloud-hosted pipelines where your enterprise data remains fully isolated and protected, adhering to strict enterprise privacy standards." },
        { q: "What models do you typically use?", a: "We specialize in the Google Gemini API (including Gemini 1.5 Flash for speed/cost, and Gemini 1.5 Pro for complex reasoning). We can also configure OpenAI or open-source models like Llama based on your needs." },
        { q: "Can the AI agent execute actual tasks like booking or processing payments?", a: "Yes. By utilizing tool-calling and function-calling APIs, we can securely bridge the AI with your databases, allowing it to perform tasks like updating order statuses, triggering emails, or booking calls." }
      ]}
      relatedServices={[
        "AI & Automation",
        "Specialized Solutions",
        "Website Solutions"
      ]}
      ctaTitle="Ready to Safely Lead the AI Revolution?"
      ctaDesc="Connect with TOFU's generative AI architects today to schedule a secure custom prototype demonstration."
    />
  );
}
