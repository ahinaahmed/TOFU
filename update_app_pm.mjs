import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

const imports = `import ProjectManagement from './pages/solutions/ProjectManagement';
import ProjectPlanningStrategy from './pages/solutions/ProjectPlanningStrategy';
import AgileScrumProjectManagement from './pages/solutions/AgileScrumProjectManagement';
import WaterfallProjectManagement from './pages/solutions/WaterfallProjectManagement';
import CrossFunctionalTeamCoordination from './pages/solutions/CrossFunctionalTeamCoordination';
import RiskIssueManagement from './pages/solutions/RiskIssueManagement';
import VendorThirdPartyCoordination from './pages/solutions/VendorThirdPartyCoordination';
import ProgressTrackingReporting from './pages/solutions/ProgressTrackingReporting';
import ProjectRecovery from './pages/solutions/ProjectRecovery';`;

content = content.replace("import ProjectManagement from './pages/solutions/ProjectManagement';", imports);

const routes = `<Route path="solutions/project-management" element={<ProjectManagement />} />
          <Route path="solutions/project-management/project-planning-strategy" element={<ProjectPlanningStrategy />} />
          <Route path="solutions/project-management/agile-scrum-project-management" element={<AgileScrumProjectManagement />} />
          <Route path="solutions/project-management/waterfall-project-management" element={<WaterfallProjectManagement />} />
          <Route path="solutions/project-management/cross-functional-team-coordination" element={<CrossFunctionalTeamCoordination />} />
          <Route path="solutions/project-management/risk-issue-management" element={<RiskIssueManagement />} />
          <Route path="solutions/project-management/vendor-third-party-coordination" element={<VendorThirdPartyCoordination />} />
          <Route path="solutions/project-management/progress-tracking-reporting" element={<ProgressTrackingReporting />} />
          <Route path="solutions/project-management/project-recovery" element={<ProjectRecovery />} />`;

content = content.replace('<Route path="solutions/project-management" element={<ProjectManagement />} />', routes);

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log('App.tsx updated!');
