import IndustryTemplate from '../../components/IndustryTemplate';

export default function Education() {
  return (
    <IndustryTemplate
      badge="Education Industry"
      title="Digital Solutions for Educational Institutions"
      description="Empowering schools, colleges, universities, and training institutes with modern technology solutions that enhance learning, streamline administration, improve communication, and support sustainable institutional growth."
      understandingTitle="Understanding the Education Industry"
      understandingDesc="Educational institutions today face growing expectations from students, parents, faculty, and administrators. Managing admissions, communication, academic records, online learning, and institutional branding requires reliable digital systems that improve efficiency and enhance the overall educational experience.\n\nAt TOFU, we help educational institutions embrace digital transformation through tailored technology solutions designed specifically for the education sector."
      challenges={[
        "Outdated websites",
        "Manual admission process",
        "Poor online visibility",
        "Lack of student portals",
        "Inefficient administration",
        "Weak institutional branding",
        "Communication challenges",
        "Limited online learning capabilities"
      ]}
      solutions={[
        { title: "School Website", desc: "Professional websites designed to showcase your institution, improve communication, and provide important information for students and parents." },
        { title: "College Website", desc: "Modern websites that strengthen institutional branding while supporting admissions, academics, and student engagement." },
        { title: "University Portal", desc: "Comprehensive digital portals connecting students, faculty, and administration through one centralized platform." },
        { title: "Student Management System", desc: "Manage student records, attendance, examinations, academic performance, and administrative processes efficiently." },
        { title: "Learning Management System (LMS)", desc: "Deliver online classes, assignments, assessments, learning resources, and student progress tracking from one platform." },
        { title: "Online Admission System", desc: "Simplify the admission process with digital applications, document submission, payment integration, and automated workflows." },
        { title: "Branding for Educational Institutions", desc: "Strengthen your institution's reputation through professional branding, marketing materials, and digital identity." },
        { title: "Google Business Optimization", desc: "Improve local visibility and help prospective students and parents easily find your institution on Google Search and Maps." }
      ]}
      benefits={[
        "Improve communication with students & parents",
        "Streamline administrative processes",
        "Enhance institutional reputation",
        "Increase enrollment & admission efficiency",
        "Provide seamless online learning",
        "Secure student data management",
        "Strengthen local online visibility",
        "Support digital campus transformation"
      ]}
      whyChooseUs={[
        { title: "Education-Focused Strategy", desc: "Solutions designed specifically for schools, colleges, and educational organizations." },
        { title: "Student-Centered Experience", desc: "Digital platforms that prioritize ease of use for students and parents." },
        { title: "Secure Digital Platforms", desc: "Robust security measures to protect sensitive student and institutional data." },
        { title: "Modern Technologies", desc: "Future-ready technology that adapts to the changing educational landscape." },
        { title: "Scalable Systems", desc: "Solutions that grow with your institution's student capacity and programs." },
        { title: "Long-Term Support", desc: "Ongoing maintenance and dedicated support after successful deployment." }
      ]}
      process={[
        "Discovery", "Institution Analysis", "Solution Planning", "Design", "Development", "Testing", "Deployment", "Training", "Support"
      ]}
      faqs={[
        { q: "Can you build a website for schools?", a: "Yes, we specialize in building professional, functional, and responsive websites specifically tailored for schools." },
        { q: "Do you develop LMS platforms?", a: "Yes, we design and develop custom Learning Management Systems to facilitate online education and resource sharing." },
        { q: "Can parents access student information?", a: "We can integrate secure parent portals allowing them to track attendance, grades, and communicate with teachers." },
        { q: "Is the admission system customizable?", a: "Absolutely. We customize the online admission workflows to match your institution's exact application and review process." },
        { q: "Can you integrate payment gateways?", a: "Yes, we integrate secure payment gateways for tuition fees, application fees, and other institutional payments." },
        { q: "Do you provide maintenance?", a: "We offer comprehensive ongoing support and maintenance packages to keep your platforms running smoothly." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Branding",
        "Google Business",
        "AI Automation",
        "Corporate Support"
      ]}
      ctaTitle="Ready to Modernize Your Educational Institution?"
      ctaDesc="Let's build a digital ecosystem that improves learning, strengthens communication, and supports institutional growth."
    />
  );
}
