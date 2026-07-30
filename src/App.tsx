/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DigitalMarketing from './pages/DigitalMarketing';
import GraphicsDesign from './pages/GraphicsDesign';
import VideoAnimation from './pages/VideoAnimation';
import WebsiteDesign from './pages/WebsiteDesign';
import Contact from './pages/Contact';
import About from './pages/About';
import WhyChooseUs from './pages/WhyChooseUs';
import OurProcess from './pages/OurProcess';
import Industries from './pages/Industries';
import Portfolio from './pages/Portfolio';
import Testimonials from './pages/Testimonials';
import FAQ from './pages/FAQ';
import Insights from './pages/Insights';
import CaseStudies from './pages/CaseStudies';
import Guides from './pages/Guides';
import Templates from './pages/Templates';
import CompanyProfile from './pages/CompanyProfile';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import RefundPolicy from './pages/RefundPolicy';
import DeliveryPolicy from './pages/DeliveryPolicy';

// Service Pages
import WebsiteSolutions from './pages/services/WebsiteSolutions';
import WebsiteDesignService from './pages/services/WebsiteDesign';
import WebsiteDevelopment from './pages/services/WebsiteDevelopment';
import BusinessWebsites from './pages/services/BusinessWebsites';
import CorporateWebsites from './pages/services/CorporateWebsites';
import ECommerceWebsites from './pages/services/ECommerceWebsites';
import LandingPages from './pages/services/LandingPages';
import PortfolioWebsites from './pages/services/PortfolioWebsites';
import CustomWebApplications from './pages/services/CustomWebApplications';
import WebsiteRedesign from './pages/services/WebsiteRedesign';
import WebsiteMaintenance from './pages/services/WebsiteMaintenance';

// Branding & Creative Services
import BrandingSolutions from './pages/services/BrandingSolutions';
import LogoDesign from './pages/services/LogoDesign';
import BrandIdentityDesign from './pages/services/BrandIdentityDesign';
import GraphicDesign from './pages/services/GraphicDesign';
import MarketingMaterials from './pages/services/MarketingMaterials';
import SocialMediaDesign from './pages/services/SocialMediaDesign';
import CompanyProfileDesign from './pages/services/CompanyProfileDesign';
import PresentationDesign from './pages/services/PresentationDesign';
import PrintCorporateCollateral from './pages/services/PrintCorporateCollateral';

// Google Business Solutions
import GoogleBusinessSolutions from './pages/solutions/GoogleBusinessSolutions';
import ProfileSetup from './pages/solutions/ProfileSetup';
import Verification from './pages/solutions/Verification';
import Optimization from './pages/solutions/Optimization';
import Management from './pages/solutions/Management';
import MapsSEO from './pages/solutions/MapsSEO';
import ReputationManagement from './pages/solutions/ReputationManagement';
import SuspensionSupport from './pages/solutions/SuspensionSupport';
import LocalSEO from './pages/solutions/LocalSEO';
import MultiLocation from './pages/solutions/MultiLocation';


// Business Consulting
import BusinessConsulting from './pages/solutions/BusinessConsulting';
import BusinessStrategy from './pages/solutions/BusinessStrategy';
import BusinessDevelopment from './pages/solutions/BusinessDevelopment';
import StartupConsulting from './pages/solutions/StartupConsulting';
import DigitalTransformation from './pages/solutions/DigitalTransformation';
import ProcessImprovement from './pages/solutions/ProcessImprovement';
import MarketResearch from './pages/solutions/MarketResearch';
import BusinessPlanning from './pages/solutions/BusinessPlanning';
import GrowthStrategy from './pages/solutions/GrowthStrategy';
import OperationalConsulting from './pages/solutions/OperationalConsulting';
import PerformanceReview from './pages/solutions/PerformanceReview';

// AI & Automation
import AIAutomation from './pages/solutions/AIAutomation';
import AIStrategy from './pages/solutions/AIStrategy';
import ProcessAutomation from './pages/solutions/ProcessAutomation';
import WorkflowOptimization from './pages/solutions/WorkflowOptimization';
import AIImplementation from './pages/solutions/AIImplementation';
import ChatbotsCustomerService from './pages/solutions/ChatbotsCustomerService';
// UI/UX Design
import UIUX from './pages/solutions/UIUX';
import WebsiteUIDesign from './pages/solutions/WebsiteUIDesign';
import MobileAppDesign from './pages/solutions/MobileAppDesign';
import DashboardDesign from './pages/solutions/DashboardDesign';
import SaaSProductDesign from './pages/solutions/SaaSProductDesign';
import EnterpriseSoftwareUI from './pages/solutions/EnterpriseSoftwareUI';
import UXResearchStrategy from './pages/solutions/UXResearchStrategy';
import WireframingPrototyping from './pages/solutions/WireframingPrototyping';
import DesignSystems from './pages/solutions/DesignSystems';
import UXAuditUsability from './pages/solutions/UXAuditUsability';
import ProductDesignConsulting from './pages/solutions/ProductDesignConsulting';

import ProjectManagement from './pages/solutions/ProjectManagement';
import ProjectPlanningScheduling from './pages/solutions/ProjectPlanningScheduling';
import PMOSetupConsulting from './pages/solutions/PMOSetupConsulting';
import AgileProjectManagement from './pages/solutions/AgileProjectManagement';
import WaterfallHybridProjectManagement from './pages/solutions/WaterfallHybridProjectManagement';
import RiskQualityManagement from './pages/solutions/RiskQualityManagement';
import ResourceCapacityPlanning from './pages/solutions/ResourceCapacityPlanning';
import ProjectMonitoringReporting from './pages/solutions/ProjectMonitoringReporting';
import ProjectRecoveryRescue from './pages/solutions/ProjectRecoveryRescue';
import ProgramPortfolioManagement from './pages/solutions/ProgramPortfolioManagement';
import ProjectManagementTraining from './pages/solutions/ProjectManagementTraining';
import CorporateSupport from './pages/solutions/CorporateSupport';
import VirtualAssistant from './pages/solutions/VirtualAssistant';
import ExecutiveAssistant from './pages/solutions/ExecutiveAssistant';
import AdministrativeSupport from './pages/solutions/AdministrativeSupport';
import CustomerSupportServices from './pages/solutions/CustomerSupportServices';
import EmailCalendarManagement from './pages/solutions/EmailCalendarManagement';
import DataEntryManagement from './pages/solutions/DataEntryManagement';
import DocumentManagement from './pages/solutions/DocumentManagement';
import BusinessProcessOutsourcing from './pages/solutions/BusinessProcessOutsourcing';
import CRMManagement from './pages/solutions/CRMManagement';
import AppointmentSettingLeadSupport from './pages/solutions/AppointmentSettingLeadSupport';
import ResearchBusinessIntelligence from './pages/solutions/ResearchBusinessIntelligence';
import BackOfficeOperations from './pages/solutions/BackOfficeOperations';
import InternationalSupport from './pages/solutions/InternationalSupport';
import TranslationLocalization from './pages/solutions/TranslationLocalization';
import InterpretationServices from './pages/solutions/InterpretationServices';
import InternationalDocumentation from './pages/solutions/InternationalDocumentation';
import CrossBorderSupport from './pages/solutions/CrossBorderSupport';
import GlobalMarketResearch from './pages/solutions/GlobalMarketResearch';
import InternationalBusinessConsulting from './pages/solutions/InternationalBusinessConsulting';
import InternationalProcurement from './pages/solutions/InternationalProcurement';
import GlobalVirtualExecutiveSupport from './pages/solutions/GlobalVirtualExecutiveSupport';
import SpecializedSolutions from './pages/solutions/SpecializedSolutions';
import CRMDevelopment from './pages/solutions/CRMDevelopment';
import ERPDevelopment from './pages/solutions/ERPDevelopment';
import SaaSPlatformDevelopment from './pages/solutions/SaaSPlatformDevelopment';
import AISolutions from './pages/solutions/AISolutions';
import MobileApplicationDevelopment from './pages/solutions/MobileApplicationDevelopment';
import APIDevelopmentIntegration from './pages/solutions/APIDevelopmentIntegration';
import BusinessAutomationSystems from './pages/solutions/BusinessAutomationSystems';
import EnterpriseDashboardBISolutions from './pages/solutions/EnterpriseDashboardBISolutions';
import CustomSoftwareDevelopment from './pages/solutions/CustomSoftwareDevelopment';
import DigitalTransformationSolutions from './pages/solutions/DigitalTransformationSolutions';
import Packages from './pages/solutions/Packages';
import StarterPackage from './pages/solutions/StarterPackage';
import DigitalPresencePackage from './pages/solutions/DigitalPresencePackage';
import BusinessGrowthPackage from './pages/solutions/BusinessGrowthPackage';
import CorporatePackage from './pages/solutions/CorporatePackage';
import BusinessAutomationPackage from './pages/solutions/BusinessAutomationPackage';
import AITransformationPackage from './pages/solutions/AITransformationPackage';
import SaaSLaunchPackage from './pages/solutions/SaaSLaunchPackage';
import EnterpriseTransformationPackage from './pages/solutions/EnterpriseTransformationPackage';

// Industry Pages
import Education from './pages/industries/Education';
import Healthcare from './pages/industries/Healthcare';
import Restaurant from './pages/industries/Restaurant';
import Retail from './pages/industries/Retail';
import RealEstate from './pages/industries/RealEstate';
import Finance from './pages/industries/Finance';
import Construction from './pages/industries/Construction';
import Manufacturing from './pages/industries/Manufacturing';
import Government from './pages/industries/Government';
import NGO from './pages/industries/NGO';
import Startups from './pages/industries/Startups';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="digital-marketing" element={<DigitalMarketing />} />
          <Route path="graphics-design" element={<GraphicsDesign />} />
          <Route path="video-and-animation" element={<VideoAnimation />} />
          <Route path="website-design" element={<WebsiteDesign />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="why-choose-tofu" element={<WhyChooseUs />} />
          <Route path="our-process" element={<OurProcess />} />
          <Route path="industries" element={<Industries />} />
          
          {/* Service Pages */}
          <Route path="services/website-solutions" element={<WebsiteSolutions />} />
          <Route path="services/website-design" element={<WebsiteDesignService />} />
          <Route path="services/website-development" element={<WebsiteDevelopment />} />
          <Route path="services/business-websites" element={<BusinessWebsites />} />
          <Route path="services/corporate-websites" element={<CorporateWebsites />} />
          <Route path="services/e-commerce-websites" element={<ECommerceWebsites />} />
          <Route path="services/landing-pages" element={<LandingPages />} />
          <Route path="services/portfolio-websites" element={<PortfolioWebsites />} />
          <Route path="services/custom-web-applications" element={<CustomWebApplications />} />
          <Route path="services/website-redesign" element={<WebsiteRedesign />} />
          <Route path="services/website-maintenance" element={<WebsiteMaintenance />} />

          {/* Branding & Creative Services */}
          <Route path="services/branding-solutions" element={<BrandingSolutions />} />
          <Route path="services/logo-design" element={<LogoDesign />} />
          <Route path="services/brand-identity" element={<BrandIdentityDesign />} />
          <Route path="services/graphic-design" element={<GraphicDesign />} />
          <Route path="services/marketing-materials" element={<MarketingMaterials />} />
          <Route path="services/social-media-design" element={<SocialMediaDesign />} />
          <Route path="services/company-profile-design" element={<CompanyProfileDesign />} />
          <Route path="services/presentation-design" element={<PresentationDesign />} />
          <Route path="services/print-corporate-collateral" element={<PrintCorporateCollateral />} />

          {/* Google Business Solutions */}
          <Route path="solutions/google-business" element={<GoogleBusinessSolutions />} />
          <Route path="solutions/google-business/profile-setup" element={<ProfileSetup />} />
          <Route path="solutions/google-business/verification" element={<Verification />} />
          <Route path="solutions/google-business/optimization" element={<Optimization />} />
          <Route path="solutions/google-business/management" element={<Management />} />
          <Route path="solutions/google-business/maps-seo" element={<MapsSEO />} />
          <Route path="solutions/google-business/reputation-management" element={<ReputationManagement />} />
          <Route path="solutions/google-business/suspension-support" element={<SuspensionSupport />} />
          <Route path="solutions/google-business/local-seo" element={<LocalSEO />} />
          <Route path="solutions/google-business/multi-location-management" element={<MultiLocation />} />

          
          {/* Business Consulting */}
          <Route path="solutions/business-consulting" element={<BusinessConsulting />} />
          <Route path="solutions/business-consulting/strategy" element={<BusinessStrategy />} />
          <Route path="solutions/business-consulting/business-development" element={<BusinessDevelopment />} />
          <Route path="solutions/business-consulting/startup-consulting" element={<StartupConsulting />} />
          <Route path="solutions/business-consulting/digital-transformation" element={<DigitalTransformation />} />
          <Route path="solutions/business-consulting/process-improvement" element={<ProcessImprovement />} />
          <Route path="solutions/business-consulting/market-research" element={<MarketResearch />} />
          <Route path="solutions/business-consulting/business-planning" element={<BusinessPlanning />} />
          <Route path="solutions/business-consulting/growth-strategy" element={<GrowthStrategy />} />
          <Route path="solutions/business-consulting/operational-consulting" element={<OperationalConsulting />} />
          <Route path="solutions/business-consulting/performance-review" element={<PerformanceReview />} />

          {/* AI & Automation */}
          <Route path="solutions/ai-automation" element={<AIAutomation />} />
          <Route path="solutions/ai-automation/ai-strategy" element={<AIStrategy />} />
          <Route path="solutions/ai-automation/process-automation" element={<ProcessAutomation />} />
          <Route path="solutions/ai-automation/workflow-optimization" element={<WorkflowOptimization />} />
          <Route path="solutions/ai-automation/ai-implementation" element={<AIImplementation />} />
          <Route path="solutions/ai-automation/chatbots-customer-service" element={<ChatbotsCustomerService />} />

          {/* UI/UX Design */}
          <Route path="solutions/ui-ux" element={<UIUX />} />
          <Route path="solutions/ui-ux/website-ui-design" element={<WebsiteUIDesign />} />
          <Route path="solutions/ui-ux/mobile-app-design" element={<MobileAppDesign />} />
          <Route path="solutions/ui-ux/dashboard-design" element={<DashboardDesign />} />
          <Route path="solutions/ui-ux/saas-product-design" element={<SaaSProductDesign />} />
          <Route path="solutions/ui-ux/enterprise-software-ui" element={<EnterpriseSoftwareUI />} />
          <Route path="solutions/ui-ux/ux-research-strategy" element={<UXResearchStrategy />} />
          <Route path="solutions/ui-ux/wireframing-prototyping" element={<WireframingPrototyping />} />
          <Route path="solutions/ui-ux/design-systems" element={<DesignSystems />} />
          <Route path="solutions/ui-ux/ux-audit-usability" element={<UXAuditUsability />} />
          <Route path="solutions/ui-ux/product-design-consulting" element={<ProductDesignConsulting />} />

          <Route path="solutions/project-management" element={<ProjectManagement />} />
          <Route path="solutions/project-management/planning-scheduling" element={<ProjectPlanningScheduling />} />
          <Route path="solutions/project-management/pmo-setup-consulting" element={<PMOSetupConsulting />} />
          <Route path="solutions/project-management/agile-project-management" element={<AgileProjectManagement />} />
          <Route path="solutions/project-management/waterfall-hybrid-project-management" element={<WaterfallHybridProjectManagement />} />
          <Route path="solutions/project-management/risk-quality-management" element={<RiskQualityManagement />} />
          <Route path="solutions/project-management/resource-capacity-planning" element={<ResourceCapacityPlanning />} />
          <Route path="solutions/project-management/project-monitoring-reporting" element={<ProjectMonitoringReporting />} />
          <Route path="solutions/project-management/project-recovery-rescue" element={<ProjectRecoveryRescue />} />
          <Route path="solutions/project-management/program-portfolio-management" element={<ProgramPortfolioManagement />} />
          <Route path="solutions/project-management/project-management-training" element={<ProjectManagementTraining />} />
          <Route path="solutions/corporate-support" element={<CorporateSupport />} />
          <Route path="solutions/corporate-support/virtual-assistant" element={<VirtualAssistant />} />
          <Route path="solutions/corporate-support/executive-assistant" element={<ExecutiveAssistant />} />
          <Route path="solutions/corporate-support/administrative-support" element={<AdministrativeSupport />} />
          <Route path="solutions/corporate-support/customer-support" element={<CustomerSupportServices />} />
          <Route path="solutions/corporate-support/email-calendar-management" element={<EmailCalendarManagement />} />
          <Route path="solutions/corporate-support/data-entry-management" element={<DataEntryManagement />} />
          <Route path="solutions/corporate-support/document-management" element={<DocumentManagement />} />
          <Route path="solutions/corporate-support/bpo" element={<BusinessProcessOutsourcing />} />
          <Route path="solutions/corporate-support/crm-management" element={<CRMManagement />} />
          <Route path="solutions/corporate-support/appointment-setting-lead" element={<AppointmentSettingLeadSupport />} />
          <Route path="solutions/corporate-support/research-business-intelligence" element={<ResearchBusinessIntelligence />} />
          <Route path="solutions/corporate-support/back-office-operations" element={<BackOfficeOperations />} />
          <Route path="solutions/international-support" element={<InternationalSupport />} />
          <Route path="solutions/international-support/translation-localization" element={<TranslationLocalization />} />
          <Route path="solutions/international-support/interpretation" element={<InterpretationServices />} />
          <Route path="solutions/international-support/documentation" element={<InternationalDocumentation />} />
          <Route path="solutions/international-support/cross-border" element={<CrossBorderSupport />} />
          <Route path="solutions/international-support/market-research" element={<GlobalMarketResearch />} />
          <Route path="solutions/international-support/consulting" element={<InternationalBusinessConsulting />} />
          <Route path="solutions/international-support/procurement" element={<InternationalProcurement />} />
          <Route path="solutions/international-support/global-executive" element={<GlobalVirtualExecutiveSupport />} />
          <Route path="solutions/specialized" element={<SpecializedSolutions />} />
          <Route path="solutions/specialized/crm-development" element={<CRMDevelopment />} />
          <Route path="solutions/specialized/erp-development" element={<ERPDevelopment />} />
          <Route path="solutions/specialized/saas-development" element={<SaaSPlatformDevelopment />} />
          <Route path="solutions/specialized/ai-solutions" element={<AISolutions />} />
          <Route path="solutions/specialized/mobile-development" element={<MobileApplicationDevelopment />} />
          <Route path="solutions/specialized/api-integration" element={<APIDevelopmentIntegration />} />
          <Route path="solutions/specialized/business-automation" element={<BusinessAutomationSystems />} />
          <Route path="solutions/specialized/dashboard-bi" element={<EnterpriseDashboardBISolutions />} />
          <Route path="solutions/specialized/custom-software" element={<CustomSoftwareDevelopment />} />
          <Route path="solutions/specialized/digital-transformation" element={<DigitalTransformationSolutions />} />
          <Route path="solutions/packages" element={<Packages />} />
          <Route path="solutions/packages/starter" element={<StarterPackage />} />
          <Route path="solutions/packages/digital-presence" element={<DigitalPresencePackage />} />
          <Route path="solutions/packages/business-growth" element={<BusinessGrowthPackage />} />
          <Route path="solutions/packages/corporate" element={<CorporatePackage />} />
          <Route path="solutions/packages/business-automation" element={<BusinessAutomationPackage />} />
          <Route path="solutions/packages/ai-transformation" element={<AITransformationPackage />} />
          <Route path="solutions/packages/saas-launch" element={<SaaSLaunchPackage />} />
          <Route path="solutions/packages/enterprise-transformation" element={<EnterpriseTransformationPackage />} />

          {/* Industry Sub-pages */}
          <Route path="industries/education" element={<Education />} />
          <Route path="industries/healthcare" element={<Healthcare />} />
          <Route path="industries/restaurant-hospitality" element={<Restaurant />} />
          <Route path="industries/retail-e-commerce" element={<Retail />} />
          <Route path="industries/real-estate" element={<RealEstate />} />
          <Route path="industries/finance-professional-services" element={<Finance />} />
          <Route path="industries/construction-engineering" element={<Construction />} />
          <Route path="industries/manufacturing" element={<Manufacturing />} />
          <Route path="industries/government-public-organizations" element={<Government />} />
          <Route path="industries/ngos-non-profit" element={<NGO />} />
          <Route path="industries/startups" element={<Startups />} />

          <Route path="portfolio" element={<Portfolio />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="insights" element={<Insights />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="guides" element={<Guides />} />
          <Route path="templates" element={<Templates />} />
          <Route path="company-profile" element={<CompanyProfile />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsConditions />} />
          <Route path="refund-policy" element={<RefundPolicy />} />
          <Route path="delivery-policy" element={<DeliveryPolicy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
