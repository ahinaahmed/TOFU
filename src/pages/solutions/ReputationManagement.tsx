import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';
import { Star, TrendingUp, ThumbsUp, AlertTriangle, Users, Target, Activity } from 'lucide-react';

export default function ReputationManagement() {
  return (
    <ServiceTemplate
      badge={"REVIEW & REPUTATION MANAGEMENT"}
      title={"Build Trust, Strengthen Your Reputation, and Turn Customer Feedback into Business Growth"}
      description={`Your online reputation influences how customers perceive your business before they ever contact you. Positive reviews build confidence, while professional responses demonstrate your commitment to customer satisfaction.\n\nAt TOFU, we help businesses develop a strong review strategy, manage customer feedback professionally, and build a trusted online reputation that supports long-term business growth.`}
      whyMattersTitle={"Why Reputation Management Matters"}
      whyMattersDesc={`Most customers read online reviews before choosing a business.\n\nYour reputation directly affects:\n\n* Customer trust\n* Buying decisions\n* Local search visibility\n* Brand credibility\n* Customer loyalty\n* Business growth\n\nManaging your reputation isn't just about responding to reviews—it's about creating positive customer experiences and maintaining a trustworthy online presence.`}
      challenges={["Few customer reviews", "Low review ratings", "Unanswered customer feedback", "Negative online reputation", "Inconsistent review responses", "Lack of review strategy", "Poor customer engagement", "Difficulty encouraging satisfied customers to leave reviews"]}
      solutionsTitle={"Our Review & Reputation Management Services"}
      solutions={[
        { title: "Reputation Audit", desc: "Review your current online reputation, customer ratings, review history, and overall brand perception." },
        { title: "Review Strategy Development", desc: "Develop a customized strategy to encourage authentic customer reviews while following platform guidelines." },
        { title: "Review Monitoring", desc: "Monitor new reviews across your Google Business Profile and identify opportunities for timely engagement." },
        { title: "Professional Response Guidance", desc: "Provide professionally written responses for positive, neutral, and negative customer reviews that reflect your brand voice." },
        { title: "Reputation Improvement Strategy", desc: "Identify recurring customer concerns and recommend improvements that enhance customer satisfaction and business credibility." },
        { title: "Customer Feedback Analysis", desc: "Analyze review trends to understand customer expectations, strengths, and areas for improvement." },
        { title: "Reputation Reporting", desc: "Provide regular insights into review performance, customer sentiment, and reputation growth over time." }
      ]}
      benefits={["Build customer trust", "Strengthen your online reputation", "Improve customer confidence", "Increase customer engagement", "Encourage authentic reviews", "Support local business growth", "Improve brand credibility", "Create long-term customer loyalty"]}
      targetAudienceTitle={"Ideal For"}
      targetAudience={["Restaurants & Cafés", "Retail Stores", "Healthcare Providers", "Educational Institutions", "Hotels & Hospitality", "Beauty & Wellness Businesses", "Law Firms", "Real Estate Agencies", "Professional Service Firms", "Local Businesses", "Multi-Location Companies"]}
      process={[
        { title: "1. Reputation Assessment", desc: "Evaluate your current online reputation, ratings, and customer feedback." },
        { title: "2. Strategy Development", desc: "Create a reputation management plan aligned with your business goals." },
        { title: "3. Monitoring & Engagement", desc: "Monitor customer reviews and provide professional response guidance." },
        { title: "4. Performance Analysis", desc: "Analyze customer sentiment and identify opportunities to improve customer experience." },
        { title: "5. Continuous Improvement", desc: "Refine your reputation strategy through ongoing monitoring, reporting, and recommendations." }
      ]}
      whyChooseUs={[
        { title: "Customer-Centered Approach", desc: "We focus on helping businesses build genuine customer trust through ethical reputation management." },
        { title: "Professional Communication", desc: "Our review response guidance reflects professionalism, empathy, and your brand identity." },
        { title: "Actionable Insights", desc: "We help you understand what customer feedback reveals about your business and how to improve." },
        { title: "Sustainable Reputation Growth", desc: "We focus on long-term reputation building rather than short-term tactics." },
        { title: "Complete Business Growth Support", desc: "Reputation management is integrated with your Google Business Profile, Local SEO, website, branding, and broader digital strategy." }
      ]}
      faqs={[
        { q: "Can you remove negative Google reviews?", a: "No. Reviews can only be removed by Google if they violate Google's review policies. We do not remove legitimate customer reviews, but we can help assess whether a review may be reportable and guide you through the appropriate process." },
        { q: "Can you guarantee only positive reviews?", a: "No. We encourage authentic customer feedback and do not generate fake or misleading reviews. Building trust through genuine customer experiences is the most sustainable approach." },
        { q: "Will you respond to customer reviews?", a: "Yes. Depending on your service plan, we can provide professionally written response recommendations or assist with review response management." },
        { q: "How often should reviews be monitored?", a: "Regular monitoring is recommended so businesses can respond promptly and maintain strong customer engagement." },
        { q: "Does reputation management improve local visibility?", a: "A strong reputation and active customer engagement can contribute to a healthier Google Business Profile and support your broader local SEO strategy, although search rankings are determined by Google's algorithms." }
      ]}
      relatedServices={["Google Business Management", "Google Maps SEO", "Local SEO Services", "Google Business Optimization", "Website Design", "Website Development"]}
      ctaTitle={"Build a Reputation That Customers Can Trust"}
      ctaDesc={"Every review is an opportunity to strengthen your brand, build customer confidence, and improve your business. Partner with TOFU to develop a professional reputation management strategy that supports sustainable business growth."}
      customSection={
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Reputation Health Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Overall Reputation */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Star className="w-5 h-5 text-yellow-500 mr-2" /> Overall Reputation
              </h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-gray-700">
                  <span>Overall Rating</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Total Reviews</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Rating Trend</span>
                  <span className="font-semibold text-green-600 flex items-center"><TrendingUp className="w-4 h-4 mr-1" /> Tracked</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Customer Satisfaction Score</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
              </ul>
            </div>

            {/* Customer Sentiment Analysis */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Activity className="w-5 h-5 text-blue-500 mr-2" /> Customer Sentiment Analysis
              </h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-gray-700">
                  <span className="flex items-center"><Star className="w-4 h-4 text-green-500 mr-2" /> Positive Feedback</span>
                  <span className="font-semibold text-gray-900">Analyzed</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span className="flex items-center"><Users className="w-4 h-4 text-yellow-500 mr-2" /> Neutral Feedback</span>
                  <span className="font-semibold text-gray-900">Analyzed</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span className="flex items-center"><AlertTriangle className="w-4 h-4 text-red-500 mr-2" /> Improvement Areas</span>
                  <span className="font-semibold text-gray-900">Analyzed</span>
                </li>
              </ul>
            </div>

            {/* Engagement Metrics */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <ThumbsUp className="w-5 h-5 text-indigo-500 mr-2" /> Engagement Metrics
              </h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-gray-700">
                  <span>Response Rate</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Average Response Time</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Review Growth</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Customer Interaction Rate</span>
                  <span className="font-semibold text-gray-900">Tracked</span>
                </li>
              </ul>
            </div>

            {/* Action Plan */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 bg-blue-50/50">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 text-blue-600 mr-2" /> Action Plan
              </h3>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-gray-700">
                  <span>Priority Issues</span>
                  <span className="font-semibold text-blue-700">Identified</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Recommended Improvements</span>
                  <span className="font-semibold text-blue-700">Provided</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Monthly Reputation Goals</span>
                  <span className="font-semibold text-blue-700">Set</span>
                </li>
                <li className="flex justify-between items-center text-gray-700">
                  <span>Performance Summary</span>
                  <span className="font-semibold text-blue-700">Delivered</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      }
    />
  );
}
