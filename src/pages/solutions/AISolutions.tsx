import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function AISolutions() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Enterprise Ready for Custom AI Solutions?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Moving beyond standard wrappers or generic AI chat integrations requires secure data fine-tuning, retrieval-augmented generation (RAG), and proprietary models.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your team relies on public AI models, risking exposure of sensitive company or client data.",
            "You want to train or fine-tune models on your proprietary company data, documents, and code.",
            "Generic AI models generate inaccurate, context-free, or hallucinated responses for your industry.",
            "You need to automate complex, multi-step analysis (e.g., contract audits, financial risk modeling).",
            "Integrating real-time, context-aware databases (vector databases) with your software is difficult.",
            "Rising API consumption costs for commercial AI models are becoming unsustainable at scale.",
            "You struggle to deploy low-latency, secure, and production-ready machine learning pipelines.",
            "Your existing applications lack smart features (e.g., predictive analytics, intent detection)."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these technical challenges, you are ready for custom AI engineering with TOFU.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request a Custom AI Architecture Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="AI SOLUTIONS"
      title="Advanced AI & Cognitive Systems for the Modern Enterprise"
      description="TOFU doesn't just implement AI—we build cognitive systems that automate intelligence. We develop secure, retrieval-augmented generation (RAG) pipelines, fine-tune proprietary LLMs, and deploy low-latency machine learning models."
      whyMattersTitle="Why Proprietary AI Solutions Matter"
      whyMattersDesc="Generic AI tools often struggle with specialized business terminology, security limitations, and context hallucinations. To truly unlock competitive advantages, enterprises must build proprietary AI systems. These custom solutions safely train on your private database assets, integrate smoothly into your software products, and automate highly complex cognitive tasks with extreme speed and precision."
      challenges={[
        "Critical data privacy concerns and leakage of corporate secrets",
        "Hallucinated, context-free outputs from general-purpose public models",
        "Prohibitive and unpredictable API consumption costs of off-the-shelf tools",
        "Inability to analyze highly specific, private corporate file repositories",
        "Complex legacy databases that cannot communicate with AI services",
        "Low performance and high latency of unstructured AI pipelines"
      ]}
      solutions={[
        {
          title: "Retrieval-Augmented Generation (RAG)",
          desc: "Connect LLMs to secure, vector-indexed database repositories, enabling context-perfect, verifiable answers from your private documents."
        },
        {
          title: "Model Fine-Tuning & Custom Training",
          desc: "Fine-tune open-source models (such as LLaMA or Gemma) on your proprietary datasets to achieve deep domain specialization."
        },
        {
          title: "Predictive Intelligence & Forecasting",
          desc: "Deploy advanced machine learning algorithms to detect anomalies, optimize supply chains, and project financial indicators."
        },
        {
          title: "Natural Language Processing (NLP)",
          desc: "Integrate high-accuracy intent classifiers, sentiment analysis engines, automated summary generators, and entity extractors."
        }
      ]}
      whatsIncluded={[
        "Secure Vector Database Setup",
        "Enterprise RAG Pipeline Design",
        "LLM Fine-Tuning & Deployment",
        "Context-Aware Chat Interfaces",
        "Machine Learning Modeling",
        "Granular AI Access Policies",
        "Secure On-Premise/Private Cloud",
        "Model Performance Optimizations"
      ]}
      benefits={[
        "Complete safety of proprietary corporate data",
        "Extreme accuracy tailored to your industry",
        "Vastly lower API costs through open-source models",
        "Automation of advanced analytical roles",
        "Unprecedented speed in compiling executive insights",
        "Seamless integration with existing databases"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "Data-Driven Enterprise Corporations",
        "Fintech & Asset Management Firms",
        "Healthcare & Clinical Research Centers",
        "Legal & Regulatory Compliance Firms",
        "Supply Chain & Procurement Networks",
        "SaaS Platforms Enhancing Product AI"
      ]}
      process={[
        { title: "1. Discover", desc: "Evaluate proprietary datasets, audit data security needs, and map business automation goals." },
        { title: "2. Design", desc: "Architect vector database pipelines, choose appropriate foundational models, and outline API integrations." },
        { title: "3. Build", desc: "Develop secure RAG pipelines, fine-tune domain-specific models, and build conversational or analytical interfaces." },
        { title: "4. Deploy", desc: "Deploy models inside secure VPC clouds, configure horizontal auto-scaling, and set up continuous audit logs." },
        { title: "5. Grow", desc: "Monitor response latency, continuously retrain models on new incoming data, and scale processing clusters." }
      ]}
      whyChooseUs={[
        { title: "Privacy-First AI", desc: "We deploy models in your private cloud or virtual private networks, ensuring zero data leakage to public servers." },
        { title: "True Domain Expertise", desc: "We bypass simple chatbot widgets, delivering deep contextual search, parsing, and predictive engines." },
        { title: "Cost-Effective Scaling", desc: "We design hybrid systems leveraging optimized open-source models to keep server fees minimal." }
      ]}
      faqs={[
        { q: "Is our proprietary data safe when training custom AI models?", a: "Yes. We host your vector databases, embeddings, and foundational models entirely inside your organization's secure cloud infrastructure (AWS/GCP VPC). No third party receives access to your data." },
        { q: "What is RAG (Retrieval-Augmented Generation)?", a: "RAG is a technique that retrieves relevant facts from a private database or document folder first, then feeds those exact facts to an LLM to generate an answer. This completely eliminates hallucinations and ensures verifiable source links." },
        { q: "How much data is required to fine-tune a model?", a: "Domain fine-tuning can start with as few as a few hundred highly curated, high-quality document examples, though larger datasets yield more precise responses." }
      ]}
      relatedServices={[
        "SaaS Platform Development",
        "Business Automation Systems",
        "Enterprise Dashboard & BI Solutions",
        "Custom Software Development"
      ]}
      ctaTitle="Future-Proof Your Organization with Proprietary AI"
      ctaDesc="Bypass generic AI tools. Partner with TOFU to engineer secure, contextual, and high-performance cognitive systems tailored for your enterprise."
      customSection={customSection}
    />
  );
}
