import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function AIImplementation() {
  return (
    <ServiceTemplate
      badge="AI IMPLEMENTATION"
      title="Integrate Powerful AI Solutions into Your Business"
      description="Turn AI strategy into reality. TOFU's engineering team specializes in deploying, training, and integrating cutting-edge Artificial Intelligence models directly into your business infrastructure."
      whyMattersTitle="Why Custom AI Implementation Matters"
      whyMattersDesc="Off-the-shelf software doesn't always solve unique business challenges. By implementing custom AI integrations, you can leverage the power of advanced language models, computer vision, and machine learning specifically tailored to your proprietary data and workflows."
      challenges={[
        "Inability to extract insights from massive amounts of unstructured data",
        "Generic AI tools that don't understand your specific industry or business logic",
        "Difficulty integrating AI models safely with proprietary internal databases",
        "Lack of technical engineering talent to build and deploy AI solutions",
        "Concerns regarding the security and privacy of data fed into public LLMs"
      ]}
      solutions={[
        { title: "LLM Integration (OpenAI, Gemini, Anthropic)", desc: "Integrate powerful large language models into your internal tools or customer-facing applications." },
        { title: "Custom RAG (Retrieval-Augmented Generation)", desc: "Build AI systems that securely search and generate answers based exclusively on your company's proprietary documents." },
        { title: "Computer Vision Solutions", desc: "Implement AI for automated image analysis, quality control, facial recognition, or document scanning." },
        { title: "Predictive Analytics", desc: "Deploy machine learning models to forecast trends, inventory needs, customer churn, or sales performance." },
        { title: "AI API Development", desc: "Create robust, secure APIs that allow your internal software to communicate seamlessly with AI engines." }
      ]}
      benefits={[
        "Unlock massive value hidden in your proprietary data",
        "Automate complex cognitive tasks previously requiring human intervention",
        "Create highly personalized experiences for your users and customers",
        "Maintain strict data security and compliance while utilizing AI",
        "Gain a significant technological advantage over competitors",
        "Scale intelligent decision-making across the organization"
      ]}
      targetAudienceTitle="Ideal For"
      targetAudience={[
        "Tech Startups & SaaS Companies",
        "Healthcare & Medical Research",
        "Financial Services & FinTech",
        "E-Commerce & Retail",
        "Logistics & Supply Chain",
        "Legal & Professional Services"
      ]}
      process={[
        { title: "1. Architecture & Design", desc: "We design the technical architecture, selecting the appropriate models, vector databases, and frameworks." },
        { title: "2. Data Preparation", desc: "We clean, structure, and vectorize your proprietary data to make it accessible to AI models." },
        { title: "3. Development & Integration", desc: "Our engineers build the application logic, APIs, and interfaces connecting your systems to the AI." },
        { title: "4. Training & Fine-Tuning", desc: "We optimize prompts, implement RAG pipelines, or fine-tune models to ensure highly accurate outputs." },
        { title: "5. Security & Deployment", desc: "We secure the infrastructure, establish access controls, and deploy the solution to a scalable production environment." }
      ]}
      whyChooseUs={[
        { title: "Full-Stack AI Engineering", desc: "We handle everything from frontend UI to backend vector databases and LLM orchestration." },
        { title: "Focus on Data Security", desc: "We architect solutions that keep your proprietary data safe, utilizing private endpoints and strict access controls." },
        { title: "Pragmatic Technology Choices", desc: "We avoid over-engineering, selecting the most efficient models and frameworks (like LangChain or LlamaIndex) for the job." },
        { title: "Performance Optimization", desc: "We optimize for speed and cost, managing token usage and latency to ensure enterprise-grade performance." },
        { title: "Continuous Evolution", desc: "AI moves fast. We provide ongoing support to upgrade models and capabilities as technology advances." }
      ]}
      faqs={[
        { q: "Is it safe to use our company data with AI?", a: "Yes, provided it's architected correctly. We implement solutions like RAG and use enterprise API endpoints that guarantee your data is not used to train public models." },
        { q: "Do you build custom AI models from scratch?", a: "Typically, training foundational models from scratch is unnecessary and expensive. We specialize in leveraging, fine-tuning, and augmenting existing state-of-the-art models (like GPT-4 or Gemini) with your specific data." },
        { q: "What is RAG?", a: "Retrieval-Augmented Generation (RAG) is a technique where the AI searches your specific documents (like company policies or past reports) and uses that exact information to answer questions, ensuring accuracy and reducing hallucinations." },
        { q: "What platforms do you work with?", a: "We work across the AI ecosystem, including OpenAI, Google Vertex AI, Anthropic, Hugging Face, Pinecone, and various open-source models." }
      ]}
      relatedServices={["AI Strategy & Consulting", "Chatbots & Customer Service AI", "Website Development", "Process Automation"]}
      ctaTitle="Turn AI Hype into Tangible Business Results"
      ctaDesc="Ready to build powerful, secure AI applications tailored to your business? Partner with TOFU's engineering team to bring your vision to life."
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">TOFU AI Implementation Architecture</h2>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-blue-50 text-blue-700 font-bold p-4 rounded-xl mb-4">1. Your Data Source</div>
                <p className="text-sm text-gray-600">Databases, PDFs, CRM Records, Internal Knowledge Bases</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="bg-purple-50 text-purple-700 font-bold p-4 rounded-xl mb-4 w-full">2. TOFU AI Engine</div>
                <p className="text-sm text-gray-600 mt-2 block w-full">Vectorization, RAG Pipelines, Context Management</p>
              </div>
              <div>
                <div className="bg-green-50 text-green-700 font-bold p-4 rounded-xl mb-4">3. Business Value</div>
                <p className="text-sm text-gray-600">Intelligent Dashboards, Automated Reports, Smart Search</p>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
