export interface StudentProfileInput {
  semester: string;
  department: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  languagesKnown: string[];
  preferredTechStack: string;
  projectCategory: string;
  difficulty: 'Basic' | 'Intermediate' | 'Hard' | 'Enterprise Grade';
  projectType: 'Individual' | 'Team of 2' | 'Team of 3' | 'Team of 4' | 'Team of 5+';
  projectDuration: string;
  aiRequired: boolean;
  preferredDatabase: string;
  deploymentPreference: string;
  additionalRequirements: string;
  customTitleIdea?: string;
}

export interface FeatureItem {
  name: string;
  purpose: string;
  workflow: string;
  benefits: string;
}

export interface CoreFeatures {
  mustHave: FeatureItem[];
  shouldHave: FeatureItem[];
  niceToHave: FeatureItem[];
  futureScope: FeatureItem[];
}

export interface TechStackItem {
  category: string;
  selected: string;
  why: string;
}

export interface SystemComponent {
  name: string;
  description: string;
  interaction: string;
}

export interface DBAttribute {
  name: string;
  type: string;
  constraints: string;
}

export interface DBTable {
  name: string;
  purpose: string;
  attributes: DBAttribute[];
  primaryKey: string;
  foreignKeys: string;
  indexes: string;
}

export interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  endpoint: string;
  purpose: string;
  requestBody: string;
  response: string;
  authRequired: boolean;
}

export interface UIPage {
  name: string;
  purpose: string;
  components: string[];
  buttons: string[];
  inputs: string[];
  cards: string[];
  navigation: string;
}

export interface UIUxSuggestions {
  colorPalette: string[];
  typography: string;
  animations: string;
  icons: string;
  responsiveLayout: string;
  darkMode: string;
  accessibility: string;
}

export interface AIFeatures {
  promptStrategy: string;
  llmRole: string;
  contextHandling: string;
  memory: string;
  modelSelection: string;
  safety: string;
  tokenOptimization: string;
  fallbackHandling: string;
}

export interface RoadmapModule {
  moduleName: string;
  tasks: string[];
  expectedOutput: string;
  dependencies: string;
  estimatedTime: string;
}

export interface TimelineWeek {
  week: string;
  focus: string;
  tasks: string[];
  deliverable: string;
}

export interface TestingStrategy {
  unit: string;
  integration: string;
  api: string;
  ui: string;
  performance: string;
  security: string;
}

export interface DeploymentGuide {
  envVars: string[];
  productionBuild: string;
  databaseDeployment: string;
  hosting: string;
  domainAndSSL: string;
}

export interface QuestionAnswer {
  q: string;
  a: string;
}

export interface InterviewPrep {
  hrQuestions: QuestionAnswer[];
  technicalQuestions: QuestionAnswer[];
  vivaQuestions: QuestionAnswer[];
}

export interface BlueprintData {
  id: string;
  createdAt: string;
  title: string;
  tagline: string;
  oneLineDescription: string;
  problemStatement: {
    whatProblemExists: string;
    whyItMatters: string;
    whoExperiencesIt: string;
    whyCurrentSolutionsFail: string;
  };
  proposedSolution: {
    workflow: string;
    expectedOutcome: string;
    valueProvided: string;
  };
  targetUsers: string[];
  coreFeatures: CoreFeatures;
  techStack: TechStackItem[];
  systemArchitecture: {
    overview: string;
    components: SystemComponent[];
  };
  databaseDesign: {
    overview: string;
    tables: DBTable[];
    normalizationNotes: string;
  };
  erDiagramText: string;
  folderStructureText: string;
  apiDesign: APIEndpoint[];
  uiPages: UIPage[];
  uiUxSuggestions: UIUxSuggestions;
  aiFeatures?: AIFeatures;
  developmentRoadmap: RoadmapModule[];
  timeline: TimelineWeek[];
  testingStrategy: TestingStrategy;
  deploymentGuide: DeploymentGuide;
  futureEnhancements: string[];
  resumeDescription: string;
  interviewPrep: InterviewPrep;
  githubReadmeMarkdown: string;
  fullMarkdown: string;
}
