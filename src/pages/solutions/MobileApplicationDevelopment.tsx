import React from 'react';
import ServiceTemplate from '../../components/ServiceTemplate';

export default function MobileApplicationDevelopment() {
  const customSection = (
    <div className="space-y-16 mb-16">
      {/* Enterprise Upgrade Section */}
      <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-[24px] border border-gray-100 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-950 mb-3 text-center">Is Your Mobile Initiative Ready for High-Ticket Engineering?</h3>
        <p className="text-gray-600 text-sm mb-6 text-center">
          Building a premium mobile product requires frictionless offline synchronizations, flawless finger touch targets, and secure native biometrics.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Your current web applications load poorly on mobile, driving away active customers.",
            "You need native capabilities (e.g., precise geolocation, Bluetooth, camera scanners, biometrics).",
            "Your existing app crashes frequently or exhibits high battery/memory consumption.",
            "Structuring deep offline database synchronization for field or transit staff is blocking you.",
            "You struggle with complex push notification orchestration based on dynamic user behaviors.",
            "Navigating strict App Store & Google Play compliance, reviews, and sandboxing is difficult.",
            "Your application UI feels sluggish or lacks elegant, 60fps micro-animations.",
            "You struggle to maintain separate iOS and Android codebases with consistent user features."
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
              <span className="text-red-500 font-bold shrink-0">⚠️</span>
              <span className="text-xs text-gray-700 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center pt-2">
          <p className="text-sm font-semibold text-gray-900 mb-4">
            If your organization recognizes two or more of these technical challenges, you are ready for a high-performance custom mobile app.
          </p>
          <a href="/contact" className="inline-block bg-blue-600 text-white font-bold px-6 py-3 rounded hover:bg-blue-700 transition shadow-sm text-sm">
            Request a Mobile Architecture Review
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <ServiceTemplate
      badge="MOBILE APPLICATION DEVELOPMENT"
      title="Bespoke Mobile Applications Engineered for High Engagement"
      description="TOFU doesn't just build mobile apps—we design native mobile experiences that captivate users. We engineer high-performance iOS and Android applications with flawless offline sync, elegant visual designs, and native hardware bindings."
      whyMattersTitle="Why Custom Mobile Development Matters"
      whyMattersDesc="Mobile users expect immediate, frictionless performance. Generic hybrid wrappers often feel sluggish, lag behind during system updates, and crash due to weak database mapping. Custom mobile development delivers responsive, hardware-optimized products. This ensures your customer-facing applications or internal employee tools operate beautifully across all network states."
      challenges={[
        "Sluggish interfaces and slow load times on low-tier mobile devices",
        "Inefficient battery usage and heavy memory footprints leading to uninstalls",
        "Difficulties syncing databases when users lose cellular signal or operate offline",
        "Fragile integrations with native camera, Bluetooth, biometrics, or GPS features",
        "Frustrating and repetitive rejections from App Store and Google Play reviews",
        "Siloed codebases causing inconsistent user experiences between iOS and Android"
      ]}
      solutions={[
        {
          title: "iOS & Android Engineering",
          desc: "Develop high-performing native apps (Swift/Kotlin) or cross-platform solutions (React Native/Flutter) optimized for device performance."
        },
        {
          title: "Offline Database Synchronizer",
          desc: "Build secure client-side storage architectures (SQLite/WatermelonDB) that sync with your cloud backends when connections resume."
        },
        {
          title: "Native Hardware Integrations",
          desc: "Fully bind native device capabilities, including fingerprint/FaceID, camera barcode scanners, real-time geolocation, and NFC."
        },
        {
          title: "Push Notification Orchestration",
          desc: "Implement reliable, high-delivery push architectures (FCM/APNS) for behavior-triggered alerts, deep-linking, and geo-fencing."
        }
      ]}
      whatsIncluded={[
        "Cross-Platform App Development",
        "Native Hardware API Bindings",
        "Frictionless Offline Sync Engines",
        "Push Notification Gateways",
        "App Store & Play Store Submissions",
        "Performance & Battery Audits",
        "Robust REST/GraphQL Sync APIs",
        "Continuous Maintenance & Updates"
      ]}
      benefits={[
        "Frictionless, high-retention user experiences",
        "100% control over native device capabilities",
        "Reliable offline-first operations",
        "Single codebases for unified features",
        "Robust enterprise-grade mobile security",
        "Seamless scale to millions of installations"
      ]}
      targetAudienceTitle="Designed Specifically For"
      targetAudience={[
        "High-Growth Consumer Brands",
        "On-the-Field Enterprise Operators",
        "Healthcare Providers & Patient Portals",
        "Fintech & Digital Banking Apps",
        "Logistics & Delivery Networks",
        "Smart IoT System Controllers"
      ]}
      process={[
        { title: "1. Discover", desc: "Define user personas, compile hardware feature matrices, and plan cloud database connections." },
        { title: "2. Design", desc: "Wireframe mobile layouts, design interactive 60fps prototypes, and map API synchronization trees." },
        { title: "3. Build", desc: "Develop high-quality UI components, integrate native modules, and establish secure storage rules." },
        { title: "4. Deploy", desc: "Coordinate Apple & Google Store submissions, configure production push certificates, and trigger beta testing." },
        { title: "5. Grow", desc: "Monitor crash analytics, refine performance metrics, and push modular feature updates." }
      ]}
      whyChooseUs={[
        { title: "Elegant Micro-Animations", desc: "We focus heavily on touch response, fluid gesture physics, and elegant UI transitions that users love." },
        { title: "Robust Offline Architectures", desc: "Our applications never freeze or lose user data when moving through areas with poor signal." },
        { title: "Hassle-Free Store Launch", desc: "We handle the entire App Store and Google Play compliance review process from start to finish." }
      ]}
      faqs={[
        { q: "Should we build our app using Native code or Cross-Platform frameworks?", a: "For most corporate and startup applications, cross-platform frameworks (like React Native) deliver native performance while slashing development and maintenance costs in half. We recommend native Swift/Kotlin for heavy graphic rendering or niche device-level integrations." },
        { q: "How do you handle mobile app security?", a: "We utilize hardware-backed Keychain/Keystore encryption, strict OAuth2 token storage, SSL pinning to block network sniffing, and thorough pen-testing protocols." },
        { q: "Do you offer post-launch maintenance?", a: "Yes. Operating systems (iOS & Android) update regularly. We offer comprehensive support packages to ensure your apps remain compliant, crash-free, and performant during OS upgrades." }
      ]}
      relatedServices={[
        "SaaS Platform Development",
        "UI/UX Design Solutions",
        "Custom Software Development",
        "API Development & Integration"
      ]}
      ctaTitle="Connect with Your Users on the Go"
      ctaDesc="Bypass clunky web wrappers. Partner with TOFU to engineer high-performing, elegant mobile applications built for absolute engagement."
      customSection={customSection}
    />
  );
}
