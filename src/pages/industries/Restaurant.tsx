import IndustryTemplate from '../../components/IndustryTemplate';

export default function Restaurant() {
  return (
    <IndustryTemplate
      badge="Restaurant & Hospitality Industry"
      title="Digital Solutions That Create Exceptional Guest Experiences"
      description="From restaurants and cafés to hotels, resorts, and hospitality businesses, TOFU delivers modern digital solutions that help you attract more customers, streamline operations, strengthen your brand, and create memorable guest experiences both online and offline."
      understandingTitle="Understanding the Restaurant & Hospitality Industry"
      understandingDesc="The hospitality industry is driven by customer experience, reputation, and convenience. Today's customers expect to discover your business online, browse menus, make reservations, place orders, and interact with your brand effortlessly.\n\nTOFU helps restaurants and hospitality businesses embrace digital transformation through professional websites, online ordering systems, branding, automation, and customer engagement solutions designed to support sustainable growth."
      challenges={[
        "Outdated or unprofessional websites",
        "Low online visibility",
        "Manual reservation management",
        "Limited online ordering options",
        "Inconsistent brand identity",
        "Weak customer engagement",
        "Poor Google Maps presence",
        "Inefficient day-to-day operations"
      ]}
      solutions={[
        { title: "Restaurant Websites", desc: "Professional, mobile-friendly websites that showcase your menu, location, services, and brand while encouraging reservations and inquiries." },
        { title: "QR Digital Menu", desc: "Replace printed menus with modern QR code menus that are easy to update, accessible from any smartphone, and improve the dining experience." },
        { title: "Online Ordering System", desc: "Enable customers to browse your menu and place orders directly through your website, reducing dependence on third-party platforms." },
        { title: "Reservation & Booking System", desc: "Allow customers to book tables, rooms, or event spaces online with a seamless reservation experience." },
        { title: "Hospitality Websites", desc: "Custom websites for hotels, resorts, cafés, bakeries, and hospitality businesses that highlight services, amenities, and guest experiences." },
        { title: "Branding & Visual Identity", desc: "Create a memorable brand through logo design, menu design, packaging, signage, uniforms, and marketing materials." },
        { title: "Google Business Optimization", desc: "Increase your visibility on Google Search and Google Maps so nearby customers can easily discover your business." },
        { title: "Social Media & Promotional Assets", desc: "Professionally designed content for Facebook, Instagram, and other digital platforms to strengthen your online presence." }
      ]}
      benefits={[
        "Increase reservations and bookings",
        "Improve online visibility",
        "Strengthen customer trust",
        "Simplify menu management",
        "Boost direct online orders",
        "Enhance guest experience",
        "Build a stronger brand identity",
        "Support long-term business growth"
      ]}
      whyChooseUs={[
        { title: "Customer Experience First", desc: "Every solution is designed to make it easier for guests to discover, interact with, and choose your business." },
        { title: "Brand-Focused Design", desc: "We create digital experiences that reflect your unique atmosphere and hospitality standards." },
        { title: "Integrated Digital Solutions", desc: "From websites and QR menus to booking systems and branding, everything works together seamlessly." },
        { title: "Scalable & Future-Ready", desc: "Our solutions are built to grow with your restaurant, café, hotel, or hospitality business." },
        { title: "Long-Term Partnership", desc: "We continue supporting your business with updates, improvements, and technical assistance after launch." }
      ]}
      process={[
        "Business Discovery", "Hospitality Needs Assessment", "Solution Planning", "UI/UX Design", "Development", "Testing & Optimization", "Deployment", "Staff Training", "Ongoing Support"
      ]}
      faqs={[
        { q: "Can you build websites for restaurants and cafés?", a: "Yes. We create modern, responsive websites that showcase your menu, services, location, and brand." },
        { q: "Do you develop online ordering systems?", a: "Yes. We can build secure online ordering systems tailored to your business requirements." },
        { q: "Can customers reserve tables online?", a: "Absolutely. We integrate online reservation and booking systems for restaurants, cafés, hotels, and resorts." },
        { q: "Can you design our menu and branding?", a: "Yes. We provide complete branding solutions, including logo design, menu design, packaging, and promotional materials." },
        { q: "Do you help improve Google Maps visibility?", a: "Yes. Our Google Business Optimization service helps improve your visibility on Google Search and Google Maps." }
      ]}
      relatedSolutions={[
        "Website Solutions",
        "Branding & Creative Solutions",
        "Google Business Solutions",
        "AI & Automation Solutions",
        "Business Consulting & Growth"
      ]}
      ctaTitle="Deliver Exceptional Guest Experiences with Smarter Digital Solutions"
      ctaDesc="Whether you operate a restaurant, café, hotel, resort, bakery, or cloud kitchen, TOFU is ready to help you create a stronger digital presence, attract more customers, and grow your business with confidence."
    />
  );
}
