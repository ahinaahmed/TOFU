import { 
  CheckCircle, 
  ArrowRight, 
  ChevronDown, 
  Target, 
  LayoutGrid,
  // Design / UIUX
  Paintbrush,
  Palette,
  PenTool,
  Image,
  Sparkles,
  Monitor,
  Smartphone,
  Layout,
  // Development / Systems / IT
  Code2,
  Cpu,
  Layers,
  Database,
  Cloud,
  Settings,
  Zap,
  Workflow,
  RefreshCw,
  Lock,
  ShieldCheck,
  // Business / Marketing
  Building2,
  Briefcase,
  TrendingUp,
  PieChart,
  LineChart,
  ShoppingBag,
  CreditCard,
  // Communication / Support
  MessageSquare,
  Headphones,
  PhoneCall,
  Mail,
  Languages,
  Volume2,
  Users,
  UserCheck,
  Share2,
  // Planning / Docs / Operations
  Calendar,
  ClipboardList,
  FileText,
  FileCheck,
  CheckSquare,
  Compass,
  Search,
  Package,
  GraduationCap,
  LifeBuoy,
  FolderOpen,
  Eye,
  ShieldAlert,
  Printer,
  Megaphone,
  BookOpen,
  Presentation,
  Sliders,
  UserPlus,
  ClipboardCheck,
  Clock,
  MapPin,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, ReactNode } from 'react';

export interface ServiceTemplateProps {
  badge: string;
  title: string;
  description: string;
  whyMattersTitle: string;
  whyMattersDesc: string;
  challenges?: string[];
  solutionsTitle?: string;
  solutions: { title: string; desc: string; link?: string; icon?: any; color?: string }[];
  whatsIncluded?: string[];
  benefits?: string[];
  targetAudienceTitle: string;
  targetAudience: string[];
  process: { title: string; desc: string }[];
  capabilitiesTitle?: string;
  capabilities?: string[];
  pricingPlans?: { title: string; desc: string }[];
  whyChooseUs: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  relatedServices: (string | { title: string; link: string })[];
  ctaTitle: string;
  ctaDesc: string;
  customSection?: ReactNode;
}

function getServiceLink(serviceName: string): string {
  const map: Record<string, string> = {
    "Website Solutions": "/services/website-solutions",
    "Website Design": "/services/website-design",
    "Website Development": "/services/website-development",
    "Business Websites": "/services/business-websites",
    "Corporate Websites": "/services/corporate-websites",
    "E-Commerce Websites": "/services/e-commerce-websites",
    "Landing Pages": "/services/landing-pages",
    "Portfolio Websites": "/services/portfolio-websites",
    "Custom Web Applications": "/services/custom-web-applications",
    "Website Redesign": "/services/website-redesign",
    "Website Maintenance": "/services/website-maintenance",

    "Branding & Creative Solutions": "/services/branding-solutions",
    "Logo Design": "/services/logo-design",
    "Brand Identity Design": "/services/brand-identity",
    "Graphic Design": "/services/graphic-design",
    "Marketing Materials": "/services/marketing-materials",
    "Social Media Design": "/services/social-media-design",
    "Company Profile Design": "/services/company-profile-design",
    "Presentation Design": "/services/presentation-design",
    "Print & Corporate Collateral": "/services/print-corporate-collateral",

    "Google Business Solutions": "/solutions/google-business",
    "Google Business Profile Setup": "/solutions/google-business/profile-setup",
    "Google Business Verification": "/solutions/google-business/verification",
    "Google Business Optimization": "/solutions/google-business/optimization",
    "Google Business Management": "/solutions/google-business/management",
    "Google Maps SEO": "/solutions/google-business/maps-seo",
    "Review & Reputation Management": "/solutions/google-business/reputation-management",
    "Suspension & Reinstatement Support": "/solutions/google-business/suspension-support",
    "Local SEO Services": "/solutions/google-business/local-seo",
    "Multi-Location Business Management": "/solutions/google-business/multi-location-management",
    "Business Consulting & Growth": "/solutions/business-consulting",
    "Business Consulting": "/solutions/business-consulting",
    // Business Consulting
    "Business Strategy Consulting": "/solutions/business-consulting/strategy",
    "Business Development": "/solutions/business-consulting/business-development",
    "Startup Consulting": "/solutions/business-consulting/startup-consulting",
    "Digital Transformation Consulting": "/solutions/business-consulting/digital-transformation",
    "Process Improvement & Optimization": "/solutions/business-consulting/process-improvement",
    "Market Research & Competitor Analysis": "/solutions/business-consulting/market-research",
    "Business Planning": "/solutions/business-consulting/business-planning",
    "Growth Strategy": "/solutions/business-consulting/growth-strategy",
    "Operational Consulting": "/solutions/business-consulting/operational-consulting",
    "Business Performance Review": "/solutions/business-consulting/performance-review",

    // AI & Automation
    "AI Strategy & Consulting": "/solutions/ai-automation/ai-strategy",
    "Process Automation": "/solutions/ai-automation/process-automation",
    "Workflow Optimization": "/solutions/ai-automation/workflow-optimization",
    "AI Implementation": "/solutions/ai-automation/ai-implementation",
    "Chatbots & Customer Service AI": "/solutions/ai-automation/chatbots-customer-service",

    "AI & Automation Solutions": "/solutions/ai-automation",
    "AI & Automation": "/solutions/ai-automation",
    
    // UI/UX Design
    "UI/UX Design": "/solutions/ui-ux",
    "Website UI Design": "/solutions/ui-ux/website-ui-design",
    "Mobile App UI/UX Design": "/solutions/ui-ux/mobile-app-design",
    "Dashboard & Admin Panel Design": "/solutions/ui-ux/dashboard-design",
    "SaaS Product Design": "/solutions/ui-ux/saas-product-design",
    "Enterprise Software UI Design": "/solutions/ui-ux/enterprise-software-ui",
    "UX Research & Strategy": "/solutions/ui-ux/ux-research-strategy",
    "Wireframing & Prototyping": "/solutions/ui-ux/wireframing-prototyping",
    "Design Systems": "/solutions/ui-ux/design-systems",
    "UX Audit & Usability Testing": "/solutions/ui-ux/ux-audit-usability",
    "Product Design Consulting": "/solutions/ui-ux/product-design-consulting",

    // Project Management
    "Project Management": "/solutions/project-management",
    "Project Planning & Scheduling": "/solutions/project-management/planning-scheduling",
    "PMO Setup & Consulting": "/solutions/project-management/pmo-setup-consulting",
    "Agile Project Management": "/solutions/project-management/agile-project-management",
    "Waterfall & Hybrid Project Management": "/solutions/project-management/waterfall-hybrid-project-management",
    "Risk & Quality Management": "/solutions/project-management/risk-quality-management",
    "Resource & Capacity Planning": "/solutions/project-management/resource-capacity-planning",
    "Project Monitoring & Reporting": "/solutions/project-management/project-monitoring-reporting",
    "Project Recovery & Rescue": "/solutions/project-management/project-recovery-rescue",
    "Program & Portfolio Management": "/solutions/project-management/program-portfolio-management",
    "Project Management Training": "/solutions/project-management/project-management-training",

    "Corporate Support Services": "/solutions/corporate-support",
    "Corporate Support": "/solutions/corporate-support",
    "Virtual Assistant Services": "/solutions/corporate-support/virtual-assistant",
    "Executive Assistant Services": "/solutions/corporate-support/executive-assistant",
    "Administrative Support": "/solutions/corporate-support/administrative-support",
    "Customer Support Services": "/solutions/corporate-support/customer-support",
    "Email & Calendar Management": "/solutions/corporate-support/email-calendar-management",
    "Data Entry & Data Management": "/solutions/corporate-support/data-entry-management",
    "Document Management": "/solutions/corporate-support/document-management",
    "Business Process Outsourcing (BPO)": "/solutions/corporate-support/bpo",
    "CRM Management": "/solutions/corporate-support/crm-management",
    "Appointment Setting & Lead Support": "/solutions/corporate-support/appointment-setting-lead",
    "Research & Business Intelligence": "/solutions/corporate-support/research-business-intelligence",
    "Back Office Operations": "/solutions/corporate-support/back-office-operations",
    "International Support": "/solutions/international-support",
    "Translation & Localization Services": "/solutions/international-support/translation-localization",
    "Interpretation Services": "/solutions/international-support/interpretation",
    "International Documentation Support": "/solutions/international-support/documentation",
    "Cross-Border Business Support": "/solutions/international-support/cross-border",
    "Global Market Research": "/solutions/international-support/market-research",
    "International Business Consulting": "/solutions/international-support/consulting",
    "International Procurement Support": "/solutions/international-support/procurement",
    "Global Virtual Executive Support": "/solutions/international-support/global-executive",
    "Specialized Solutions": "/solutions/specialized",
    "CRM Development": "/solutions/specialized/crm-development",
    "ERP Development": "/solutions/specialized/erp-development",
    "SaaS Platform Development": "/solutions/specialized/saas-development",
    "AI Solutions": "/solutions/specialized/ai-solutions",
    "Mobile Application Development": "/solutions/specialized/mobile-development",
    "API Development & Integration": "/solutions/specialized/api-integration",
    "Business Automation Systems": "/solutions/specialized/business-automation",
    "Enterprise Dashboard & BI Solutions": "/solutions/specialized/dashboard-bi",
    "Custom Software Development": "/solutions/specialized/custom-software",
    "Digital Transformation Solutions": "/solutions/specialized/digital-transformation",
  };
  
  return map[serviceName] || "#";
}

function getSolutionVisuals(title: string, index: number): { icon: any, color: string } {
  const t = title.toLowerCase();

  // 1. Icon Selection
  let icon = LayoutGrid;
  
  if (t.includes('design') || t.includes('creative') || t.includes('style') || t.includes('logo') || t.includes('branding') || t.includes('visual')) {
    if (t.includes('logo') || t.includes('brand')) icon = Palette;
    else if (t.includes('ui') || t.includes('website') || t.includes('layout')) icon = Monitor;
    else if (t.includes('mobile') || t.includes('app')) icon = Smartphone;
    else if (t.includes('slide') || t.includes('presentation')) icon = Presentation;
    else icon = Paintbrush;
  }
  else if (t.includes('dev') || t.includes('build') || t.includes('code') || t.includes('program') || t.includes('software')) {
    if (t.includes('api') || t.includes('integration')) icon = Code2;
    else if (t.includes('saas') || t.includes('platform') || t.includes('cloud')) icon = Cloud;
    else if (t.includes('database') || t.includes('rag') || t.includes('storage')) icon = Database;
    else icon = Cpu;
  }
  else if (t.includes('seo') || t.includes('map') || t.includes('ranking') || t.includes('search')) {
    if (t.includes('local') || t.includes('map') || t.includes('location')) icon = MapPin;
    else icon = Search;
  }
  else if (t.includes('security') || t.includes('protect') || t.includes('safe') || t.includes('backup') || t.includes('monitoring') || t.includes('audit')) {
    if (t.includes('audit') || t.includes('test')) icon = ClipboardCheck;
    else if (t.includes('monitoring') || t.includes('threat')) icon = ShieldAlert;
    else icon = ShieldCheck;
  }
  else if (t.includes('autom') || t.includes('workflow') || t.includes('process') || t.includes('optimize') || t.includes('speed') || t.includes('performance')) {
    if (t.includes('workflow')) icon = Workflow;
    else if (t.includes('speed') || t.includes('perf')) icon = Zap;
    else if (t.includes('sync') || t.includes('refresh') || t.includes('update')) icon = RefreshCw;
    else icon = Settings;
  }
  else if (t.includes('consulting') || t.includes('strategy') || t.includes('plan') || t.includes('roadmap') || t.includes('assess')) {
    if (t.includes('plan') || t.includes('planning')) icon = Calendar;
    else if (t.includes('market') || t.includes('research')) icon = PieChart;
    else icon = Compass;
  }
  else if (t.includes('support') || t.includes('customer') || t.includes('chat') || t.includes('assistant') || t.includes('executive')) {
    if (t.includes('chat') || t.includes('bot') || t.includes('messaging')) icon = MessageSquare;
    else if (t.includes('call') || t.includes('phone')) icon = PhoneCall;
    else if (t.includes('mail') || t.includes('calendar') || t.includes('email')) icon = Mail;
    else if (t.includes('bpo') || t.includes('back office') || t.includes('virtual') || t.includes('executive')) icon = UserCheck;
    else icon = Headphones;
  }
  else if (t.includes('market') || t.includes('sell') || t.includes('lead') || t.includes('growth') || t.includes('sales')) {
    if (t.includes('lead') || t.includes('form') || t.includes('capture')) icon = FileText;
    else if (t.includes('chart') || t.includes('analytics') || t.includes('bi')) icon = LineChart;
    else icon = TrendingUp;
  }
  else if (t.includes('translat') || t.includes('localiz') || t.includes('lang') || t.includes('interpret') || t.includes('speech')) {
    if (t.includes('interpret') || t.includes('speech') || t.includes('audio')) icon = Volume2;
    else icon = Languages;
  }
  else if (t.includes('doc') || t.includes('file') || t.includes('record') || t.includes('invoice') || t.includes('contract')) {
    if (t.includes('check') || t.includes('verify') || t.includes('compliance')) icon = FileCheck;
    else icon = FileText;
  }
  else if (t.includes('procure') || t.includes('source') || t.includes('vendor') || t.includes('supplier') || t.includes('logistics') || t.includes('chain')) {
    icon = Package;
  }
  else if (t.includes('social') || t.includes('share') || t.includes('media') || t.includes('network')) {
    icon = Share2;
  }
  else if (t.includes('train') || t.includes('learn') || t.includes('educat') || t.includes('skill')) {
    icon = GraduationCap;
  }
  else if (t.includes('rescue') || t.includes('recover') || t.includes('help')) {
    icon = LifeBuoy;
  }
  else if (t.includes('print') || t.includes('paper') || t.includes('book') || t.includes('flyer')) {
    if (t.includes('print') || t.includes('collateral')) icon = Printer;
    else icon = BookOpen;
  }
  else if (t.includes('company') || t.includes('corporate') || t.includes('enterprise') || t.includes('business')) {
    icon = Building2;
  }

  // If no keyword matches, assign a diverse default icon based on index to ensure variety
  if (icon === LayoutGrid) {
    const fallbackIcons = [Layers, Target, Sliders, Sparkles, Eye, ClipboardList, CheckSquare, Clock];
    icon = fallbackIcons[index % fallbackIcons.length];
  }

  // 2. Color Selection (using standard matching palettes to ensure sophisticated contrast)
  const colors = [
    "text-blue-600 bg-blue-50 border-blue-100",
    "text-purple-600 bg-purple-50 border-purple-100",
    "text-emerald-600 bg-emerald-50 border-emerald-100",
    "text-amber-600 bg-amber-50 border-amber-100",
    "text-pink-600 bg-pink-50 border-pink-100",
    "text-cyan-600 bg-cyan-50 border-cyan-100",
    "text-rose-600 bg-rose-50 border-rose-100",
    "text-indigo-600 bg-indigo-50 border-indigo-100",
    "text-teal-600 bg-teal-50 border-teal-100",
    "text-sky-600 bg-sky-50 border-sky-100",
    "text-orange-600 bg-orange-50 border-orange-100",
    "text-violet-600 bg-violet-50 border-violet-100"
  ];
  const color = colors[index % colors.length];

  return { icon, color };
}

export default function ServiceTemplate(props: ServiceTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const normalizedBadge = props.badge.replace(/[{}"']/g, '').trim().toUpperCase();

  const websiteSolutions = [
    "WEBSITE DESIGN",
    "WEBSITE DEVELOPMENT",
    "BUSINESS WEBSITES",
    "CORPORATE WEBSITES",
    "E-COMMERCE WEBSITES",
    "LANDING PAGES",
    "PORTFOLIO WEBSITES",
    "CUSTOM WEB APPLICATIONS",
    "WEBSITE REDESIGN",
    "WEBSITE MAINTENANCE",
  ];

  const brandingSolutions = [
    "LOGO DESIGN",
    "BRAND IDENTITY DESIGN",
    "GRAPHIC DESIGN",
    "MARKETING MATERIALS",
    "SOCIAL MEDIA DESIGN",
    "COMPANY PROFILE DESIGN",
    "PRESENTATION DESIGN",
    "PRINT & CORPORATE COLLATERAL"
  ];

  const googleBusinessSolutions = [
    "GOOGLE BUSINESS PROFILE SETUP",
    "GOOGLE BUSINESS VERIFICATION",
    "GOOGLE BUSINESS OPTIMIZATION",
    "GOOGLE BUSINESS MANAGEMENT",
    "GOOGLE MAPS SEO",
    "REVIEW & REPUTATION MANAGEMENT",
    "SUSPENSION & REINSTATEMENT SUPPORT",
    "LOCAL SEO SERVICES",
    "MULTI-LOCATION MANAGEMENT"
  ];

  let parentInfo = null;
  if (websiteSolutions.includes(normalizedBadge)) {
    parentInfo = { name: "Website Solutions", link: "/services/website-solutions" };
  } else if (brandingSolutions.includes(normalizedBadge)) {
    parentInfo = { name: "Branding & Creative Solutions", link: "/services/branding-solutions" };
  } else if (googleBusinessSolutions.includes(normalizedBadge)) {
    parentInfo = { name: "Google Business Solutions", link: "/solutions/google-business" };
  } else if ([
    "BUSINESS STRATEGY CONSULTING",
    "BUSINESS DEVELOPMENT",
    "STARTUP CONSULTING",
    "DIGITAL TRANSFORMATION CONSULTING",
    "PROCESS IMPROVEMENT & OPTIMIZATION",
    "MARKET RESEARCH & COMPETITOR ANALYSIS",
    "BUSINESS PLANNING",
    "GROWTH STRATEGY",
    "OPERATIONAL CONSULTING",
    "BUSINESS PERFORMANCE REVIEW"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "Business Consulting", link: "/solutions/business-consulting" };
  } else if ([
    "AI STRATEGY & CONSULTING",
    "PROCESS AUTOMATION",
    "WORKFLOW OPTIMIZATION",
    "AI IMPLEMENTATION",
    "CHATBOTS & CUSTOMER SERVICE AI"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "AI & Automation", link: "/solutions/ai-automation" };
  } else if ([
    "WEBSITE UI DESIGN",
    "MOBILE APP UI/UX DESIGN",
    "DASHBOARD & ADMIN PANEL DESIGN",
    "SAAS PRODUCT DESIGN",
    "ENTERPRISE SOFTWARE UI DESIGN",
    "UX RESEARCH & STRATEGY",
    "WIREFRAMING & PROTOTYPING",
    "DESIGN SYSTEMS",
    "UX AUDIT & USABILITY TESTING",
    "PRODUCT DESIGN CONSULTING"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "UI/UX Design", link: "/solutions/ui-ux" };
  } else if ([
    "PROJECT PLANNING & SCHEDULING",
    "PMO SETUP & CONSULTING",
    "AGILE PROJECT MANAGEMENT",
    "WATERFALL & HYBRID PROJECT MANAGEMENT",
    "RISK & QUALITY MANAGEMENT",
    "RESOURCE & CAPACITY PLANNING",
    "PROJECT MONITORING & REPORTING",
    "PROJECT RECOVERY & RESCUE",
    "PROGRAM & PORTFOLIO MANAGEMENT",
    "PROJECT MANAGEMENT TRAINING"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "Project Management", link: "/solutions/project-management" };
  } else if ([
    "VIRTUAL ASSISTANT SERVICES",
    "EXECUTIVE ASSISTANT SERVICES",
    "ADMINISTRATIVE SUPPORT",
    "CUSTOMER SUPPORT SERVICES",
    "EMAIL & CALENDAR MANAGEMENT",
    "DATA ENTRY & DATA MANAGEMENT",
    "DOCUMENT MANAGEMENT",
    "BUSINESS PROCESS OUTSOURCING (BPO)",
    "CRM MANAGEMENT",
    "APPOINTMENT SETTING & LEAD SUPPORT",
    "RESEARCH & BUSINESS INTELLIGENCE",
    "BACK OFFICE OPERATIONS"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "Corporate Support", link: "/solutions/corporate-support" };
  } else if ([
    "TRANSLATION & LOCALIZATION SERVICES",
    "INTERPRETATION SERVICES",
    "INTERNATIONAL DOCUMENTATION SUPPORT",
    "CROSS-BORDER BUSINESS SUPPORT",
    "GLOBAL MARKET RESEARCH",
    "INTERNATIONAL BUSINESS CONSULTING",
    "INTERNATIONAL PROCUREMENT SUPPORT",
    "GLOBAL VIRTUAL EXECUTIVE SUPPORT"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "International Support", link: "/solutions/international-support" };
  } else if ([
    "CRM DEVELOPMENT",
    "ERP DEVELOPMENT",
    "SAAS PLATFORM DEVELOPMENT",
    "AI SOLUTIONS",
    "MOBILE APPLICATION DEVELOPMENT",
    "API DEVELOPMENT & INTEGRATION",
    "BUSINESS AUTOMATION SYSTEMS",
    "ENTERPRISE DASHBOARD & BI SOLUTIONS",
    "CUSTOM SOFTWARE DEVELOPMENT",
    "DIGITAL TRANSFORMATION SOLUTIONS"
  ].includes(normalizedBadge)) {
    parentInfo = { name: "Specialized Solutions", link: "/solutions/specialized" };
  }

  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="text-sm font-medium text-gray-500 flex items-center flex-wrap gap-y-2">
            <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            {parentInfo ? (
              <>
                <Link to={parentInfo.link} className="hover:text-blue-600 transition">{parentInfo.name}</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 uppercase">{props.badge}</span>
              </>
            ) : (
              <span className="text-gray-900 uppercase">{props.badge}</span>
            )}
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
          <div className="inline-block bg-blue-800 text-blue-200 font-bold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider border border-blue-700">
            {props.badge}
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
            {props.title}
          </h1>
          <p className="text-lg lg:text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto mb-10">
            {props.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-white text-blue-900 font-bold px-8 py-4 rounded hover:bg-gray-100 transition shadow-lg">
              Get Free Consultation
            </Link>
            <Link to="/contact" className="bg-blue-800 border border-blue-700 text-white font-bold px-8 py-4 rounded hover:bg-blue-700 transition">
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Why It Matters & Challenges */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <Target className="w-12 h-12 text-blue-600 mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{props.whyMattersTitle}</h2>
              <div className="text-lg text-gray-600 leading-relaxed space-y-4">
                {props.whyMattersDesc.replace(/\\n/g, '\n').split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
            {props.challenges && (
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
            )}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-950 mb-4">{props.solutionsTitle || `Our ${props.badge} Solutions`}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {props.solutions.map((solution, i) => {
              const visuals = getSolutionVisuals(solution.title, i);
              const IconComponent = solution.icon || visuals.icon;
              const colorClass = solution.color || visuals.color;

              const content = (
                <>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-4 transition ${colorClass}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition flex items-center gap-2">
                    {solution.title}
                    {solution.link && (
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                    )}
                  </h3>
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    {solution.desc}
                  </p>
                </>
              );

              return solution.link ? (
                <Link to={solution.link} key={i} className="group block bg-white border border-gray-100 p-6 rounded-2xl hover:shadow-md hover:border-gray-200 transition">
                  {content}
                </Link>
              ) : (
                <div key={i} className="block bg-white border border-gray-100 p-6 rounded-2xl transition">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What's Included & Capabilities (Optional) */}
      {(props.whatsIncluded || props.capabilities) && (
        <section className="py-24 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {props.whatsIncluded && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Included</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {props.whatsIncluded.map((item, i) => (
                      <div key={i} className="flex items-center text-gray-700 bg-gray-50 p-4 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-blue-600 mr-3 shrink-0" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {props.capabilities && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">{props.capabilitiesTitle || 'Our Capabilities'}</h2>
                  <div className="flex flex-wrap gap-3">
                    {props.capabilities.map((cap, i) => (
                      <span key={i} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-medium border border-blue-100">
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Pricing Plans (Optional, for Maintenance) */}
      {props.pricingPlans && (
        <section className="py-24 bg-gray-900 text-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Maintenance Plans</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {props.pricingPlans.map((plan, i) => (
                <div key={i} className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.title}</h3>
                  <p className="text-gray-400 mb-8">{plan.desc}</p>
                  <Link to="/contact" className="block w-full text-center bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 transition">
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits & Ideal For */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {props.benefits && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Benefits of Our Service</h2>
                <ul className="space-y-4">
                  {props.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center text-lg text-gray-700">
                      <CheckCircle className="w-6 h-6 text-green-500 mr-4 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">{props.targetAudienceTitle}</h2>
              <div className="grid grid-cols-2 gap-4">
                {props.targetAudience.map((audience, i) => (
                  <div key={i} className="flex items-center text-gray-700">
                    <LayoutGrid className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                    <span>{audience}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Section (if any) */}
      {props.customSection}

      {/* Process */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Our Process</h2>
          </div>
          <div className="space-y-8">
            {props.process.map((step, i) => (
              <div key={i} className="flex">
                <div className="flex flex-col items-center mr-6">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  {i < props.process.length - 1 && (
                    <div className="w-px h-full bg-blue-100 my-2"></div>
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose TOFU</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {props.whyChooseUs.map((reason, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 text-lg mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Related */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {props.faqs.map((faq, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-5 text-left focus:outline-none bg-white hover:bg-gray-50 transition"
                    >
                      <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === i && (
                      <div className="p-5 pt-0 text-gray-600 border-t border-gray-100 bg-white">
                        <div className="pt-4">{faq.a}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Services</h2>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <ul className="space-y-4">
                  {props.relatedServices.map((sol, i) => {
                    const title = typeof sol === 'string' ? sol : sol.title;
                    const link = typeof sol === 'string' ? getServiceLink(sol) : sol.link;
                    return (
                      <li key={i}>
                        <Link to={link} className="flex items-center text-gray-700 hover:text-blue-600 transition font-medium">
                          <ArrowRight className="w-4 h-4 mr-3 text-blue-500" />
                          {title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{props.ctaTitle}</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            {props.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="bg-white text-blue-600 font-bold px-8 py-4 rounded hover:bg-gray-100 transition shadow-lg">
              Schedule a Consultation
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
