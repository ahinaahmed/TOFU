import IndustryTemplate from '../../components/IndustryTemplate';

export default function Healthcare() {
  return (
    <IndustryTemplate
      badge="Healthcare Industry"
      title="Digital Solutions for Healthcare Providers"
      description="Empower your hospital, clinic, diagnostic center, or healthcare organization with secure, modern, and patient-focused digital solutions. TOFU helps healthcare providers improve operational efficiency, strengthen patient engagement, and deliver better healthcare experiences through technology."
      understandingTitle="Understanding the Healthcare Industry"
      understandingDesc="Healthcare organizations operate in a fast-paced environment where efficiency, accessibility, and trust are essential. Patients expect convenient online services, while healthcare professionals require secure systems that simplify administration, appointments, and communication.\n\nAt TOFU, we develop healthcare-focused digital solutions that enhance patient care, streamline operations, and support long-term growth while maintaining high standards of security and reliability."
      challenges={[
        "Outdated or unresponsive websites",
        "Manual appointment scheduling",
        "Poor patient communication",
        "Limited online visibility",
        "Inefficient record management",
        "Weak digital branding",
        "Lack of patient self-service options",
        "Time-consuming administrative processes"
      ]}
      solutions={[
        { title: "Hospital Websites", desc: "Professional websites that provide essential information, showcase medical services, and build trust with patients." },
        { title: "Clinic Websites", desc: "Modern websites designed to help clinics attract new patients, manage appointments, and strengthen their online presence." },
        { title: "Online Appointment System", desc: "Allow patients to book appointments quickly and conveniently through an intuitive online scheduling platform." },
        { title: "Patient Portal", desc: "Secure portals where patients can access appointments, reports, prescriptions, and important healthcare information." },
        { title: "Hospital Management System", desc: "Integrated digital systems that streamline patient registration, appointments, billing, departments, and administrative workflows." },
        { title: "Healthcare Branding", desc: "Professional branding solutions that build credibility, strengthen reputation, and create a consistent healthcare identity." },
        { title: "Google Business Optimization", desc: "Improve your visibility on Google Search and Google Maps, making it easier for patients to find your healthcare facility." }
      ]}
      benefits={[
        "Improve patient experience",
        "Increase appointment bookings",
        "Enhance operational efficiency",
        "Strengthen online reputation",
        "Reduce administrative workload",
        "Improve communication with patients",
        "Support digital transformation",
        "Build long-term patient trust"
      ]}
      whyChooseUs={[
        { title: "Healthcare-Focused Strategy", desc: "Solutions designed specifically for healthcare providers." },
        { title: "Secure & Reliable Systems", desc: "Built with security, privacy, and long-term reliability in mind." },
        { title: "Patient-Centered Experience", desc: "Technology that improves accessibility and convenience for patients." },
        { title: "Scalable Infrastructure", desc: "Solutions that grow alongside your healthcare organization." },
        { title: "Long-Term Partnership", desc: "Continuous support, maintenance, and future improvements." }
      ]}
      process={[
        "Discovery & Consultation", "Healthcare Needs Assessment", "Solution Planning", "UI/UX Design", "Development", "Testing & Security Review", "Deployment", "Staff Training", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for hospitals and clinics?", a: "Yes. We create professional websites tailored to hospitals, clinics, diagnostic centers, and healthcare organizations." },
        { q: "Can patients book appointments online?", a: "Absolutely. We can integrate secure online appointment booking systems." },
        { q: "Do you develop Hospital Management Systems?", a: "Yes. We develop customized systems based on your operational requirements." },
        { q: "Can you redesign our existing healthcare website?", a: "Yes. We modernize outdated websites with improved performance, usability, and patient experience." },
        { q: "Do you provide ongoing maintenance?", a: "Yes. We offer continuous maintenance, security updates, monitoring, and technical support." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Branding & Creative Solutions",
        "Google Business Solutions",
        "Business Consulting",
        "AI & Automation Solutions"
      ]}
      ctaTitle="Deliver Better Healthcare Through Better Technology"
      ctaDesc="Whether you're managing a hospital, clinic, diagnostic center, or healthcare organization, TOFU is ready to help you build secure, patient-focused digital solutions that support long-term growth."
    />
  );
}
