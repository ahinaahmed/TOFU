import { CheckCircle, ArrowRight, ChevronDown, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export interface IndustryTemplateProps {
  badge: string;
  title: string;
  description: string;
  understandingTitle: string;
  understandingDesc: string;
  challenges: string[];
  solutions: { title: string; desc: string }[];
  benefits: string[];
  whyChooseUs: { title: string; desc: string }[];
  process: string[];
  faqs: { q: string; a: string }[];
  relatedSolutions: string[];
  ctaTitle: string;
  ctaDesc: string;
}

export default function IndustryTemplate(props: IndustryTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/industries" className="hover:text-blue-600 transition">Industries</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{props.badge}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20 lg:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <div className="inline-block bg-blue-100 text-blue-700 font-bold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider">
            {props.badge}
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            {props.title}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10">
            {props.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-blue-600 text-white font-bold px-8 py-4 rounded hover:bg-blue-700 transition shadow-md">
              Get Free Consultation
            </Link>
            <Link to="/contact" className="bg-white border border-gray-300 text-gray-900 font-bold px-8 py-4 rounded hover:bg-gray-50 transition shadow-sm">
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Understanding & Challenges */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <Building2 className="w-12 h-12 text-blue-600 mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{props.understandingTitle}</h2>
              <div className="text-lg text-gray-600 leading-relaxed space-y-4">
                {props.understandingDesc.replace(/\\n/g, '\n').split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Challenges We Solve</h3>
              <ul className="space-y-4">
                {props.challenges.map((challenge, i) => (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-3 shrink-0 mt-2"></span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our {props.badge} Solutions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {props.solutions.map((solution, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed">{solution.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Benefits for the Industry</h2>
              <ul className="space-y-4">
                {props.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center text-lg text-gray-700">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-4 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Organizations Choose TOFU</h2>
              <div className="space-y-6">
                {props.whyChooseUs.map((reason, i) => (
                  <div key={i} className="border-l-4 border-blue-600 pl-6">
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{reason.title}</h3>
                    <p className="text-gray-600">{reason.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Process</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 text-center">
            {props.process.map((step, i) => (
              <div key={i} className="flex items-center">
                <span className="font-semibold text-lg bg-gray-800 px-6 py-3 rounded-full border border-gray-700">{step}</span>
                {i < props.process.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-gray-500 mx-2 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Related */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {props.faqs.map((faq, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                    >
                      <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === i && (
                      <div className="p-5 pt-0 text-gray-600 border-t border-gray-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Solutions</h2>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <ul className="space-y-3">
                  {props.relatedSolutions.map((sol, i) => (
                    <li key={i}>
                      <Link to="/" className="flex items-center text-gray-700 hover:text-blue-600 transition font-medium">
                        <ArrowRight className="w-4 h-4 mr-2" />
                        {sol}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{props.ctaTitle}</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            {props.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded hover:bg-gray-100 transition shadow-lg inline-flex items-center">
              Schedule a Consultation <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/contact" className="bg-blue-700 text-white font-bold px-8 py-4 rounded border border-blue-500 hover:bg-blue-800 transition">
              Contact TOFU
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
