import { BlueprintData } from '../types';

export const PRESET_BLUEPRINTS: BlueprintData[] = [
  {
    id: 'preset_timehive',
    createdAt: new Date().toISOString(),
    title: 'TimeHive',
    tagline: 'AI-Powered Focus & Task Execution Matrix for Engineering Teams',
    oneLineDescription: 'An intelligent project management engine that schedules tasks, predicts deadlines with Gemini AI, and eliminates student group work friction.',
    problemStatement: {
      whatProblemExists: 'College project teams struggle with unassigned tasks, missed milestones, and lack of accountability.',
      whyItMatters: 'Over 60% of student software teams suffer from deadline panic due to uneven workload distribution.',
      whoExperiencesIt: 'Computer science students, project leads, capstone teams, and lab course members.',
      whyCurrentSolutionsFail: 'Tools like Trello/Jira are designed for enterprise sprints, requiring heavy manual setup and lacking automated AI task decomposition.'
    },
    proposedSolution: {
      workflow: 'Students paste project requirements -> TimeHive generates a 6-week Kanban roadmap, assigns sub-tasks based on student skills, and tracks live commit progress.',
      expectedOutcome: 'Zero missed deadlines, 100% fair work distribution, and automated milestone reporting for faculty.',
      valueProvided: 'Reduces team coordination time by 75% and guarantees a ready-to-present final project.'
    },
    targetUsers: [
      'Final Year Computer Science Students',
      'Team Leaders & Scrum Student Masters',
      'Faculty Mentors & Project Reviewers',
      'Software Engineering Interns'
    ],
    coreFeatures: {
      mustHave: [
        { name: 'AI Task Decomposer', purpose: 'Breaks high-level features into daily sub-tasks', workflow: 'Enter feature name -> Gemini outputs subtasks with time estimates', benefits: 'Eliminates planning fatigue' },
        { name: 'Automated Skill Matrix', purpose: 'Assigns tasks according to individual strengths', workflow: 'Members select skill tags -> TimeHive routes tasks', benefits: 'Prevents burnout' },
        { name: 'Progress Heatmap', purpose: 'Visualizes daily activity and commit frequency', workflow: 'Auto-syncs with Git triggers', benefits: 'Transparent peer accountability' }
      ],
      shouldHave: [
        { name: 'Sprint Velocity Tracker', purpose: 'Predicts milestone completion dates', workflow: 'Calculates weekly burn-down rate', benefits: 'Early risk warning' },
        { name: 'Faculty Progress Export', purpose: 'Generates weekly PDF report for professors', workflow: 'One-click export with task status pie charts', benefits: 'Saves report drafting time' }
      ],
      niceToHave: [
        { name: 'Focus Music & Pomodoro Timer', purpose: 'Integrated ambient noise timer for group study', workflow: 'Select timer -> Plays lofi beats', benefits: 'Enhances focus' }
      ],
      futureScope: [
        { name: 'GitHub Action Webhook', purpose: 'Automatically updates task status when code is merged', workflow: 'PR merged -> Task marked Done', benefits: 'Seamless developer flow' }
      ]
    },
    techStack: [
      { category: 'Frontend', selected: 'React 19 + Vite + Tailwind CSS + Motion', why: 'Smooth animations, fast loading, responsive modern UI' },
      { category: 'Backend', selected: 'Node.js + Express.js + TypeScript', why: 'Non-blocking I/O, unified language across stack' },
      { category: 'Database', selected: 'MongoDB + Mongoose ORM', why: 'Flexible document schema ideal for nested task trees' },
      { category: 'Authentication', selected: 'JWT + HTTP-Only Cookies', why: 'Secure, stateless session management' },
      { category: 'AI Engine', selected: 'Gemini 3.6 Flash SDK', why: 'Low-latency task estimation and intelligent summary generation' },
      { category: 'Hosting', selected: 'GCP Cloud Run + Vercel', why: 'Scalable container hosting with zero cost dev tiers' }
    ],
    systemArchitecture: {
      overview: 'Modular 3-Tier Architecture featuring a Vite React client SPA, Express.js API Gateway, and MongoDB database cluster.',
      components: [
        { name: 'React Client SPA', description: 'Handles state management, drag-and-drop Kanban, and real-time UI updates', interaction: 'REST HTTPS' },
        { name: 'Express API Server', description: 'Enforces auth rules, orchestrates Gemini AI prompts, and handles task state transitions', interaction: 'MongoDB Driver & GenAI SDK' },
        { name: 'MongoDB Cluster', description: 'Stores user profiles, task documents, and audit logs', interaction: 'TCP Mongoose connection' }
      ]
    },
    databaseDesign: {
      overview: 'Document-oriented database design normalized to 3NF principles with indexed search fields.',
      tables: [
        {
          name: 'Users',
          purpose: 'Stores student user profiles, roles, and skill tags',
          attributes: [
            { name: '_id', type: 'ObjectId', constraints: 'PRIMARY KEY' },
            { name: 'email', type: 'String', constraints: 'UNIQUE, REQUIRED' },
            { name: 'skills', type: 'Array<String>', constraints: 'INDEXED' }
          ],
          primaryKey: '_id',
          foreignKeys: 'None',
          indexes: 'idx_users_email'
        },
        {
          name: 'Tasks',
          purpose: 'Holds tasks, subtasks, assignees, and estimated hours',
          attributes: [
            { name: '_id', type: 'ObjectId', constraints: 'PRIMARY KEY' },
            { name: 'projectId', type: 'ObjectId', constraints: 'FOREIGN KEY -> Projects(_id)' },
            { name: 'assignedTo', type: 'ObjectId', constraints: 'FOREIGN KEY -> Users(_id)' },
            { name: 'status', type: 'String', constraints: 'ENUM [todo, in_progress, done]' }
          ],
          primaryKey: '_id',
          foreignKeys: 'projectId, assignedTo',
          indexes: 'idx_tasks_projectId_status'
        }
      ],
      normalizationNotes: 'Tasks hold scalar user references; sub-tasks nested up to 2 levels for fast document lookup.'
    },
    erDiagramText: 'User ||--o{ TeamMembership : belongs_to\nTeam ||--o{ Project : owns\nProject ||--|{ Task : contains\nTask ||--o{ SubTask : subdivides',
    folderStructureText: 'client/\n  ├── src/\n  │   ├── components/ KanbanBoard.tsx, TaskCard.tsx\n  │   ├── context/ AuthContext.tsx\n  │   ├── services/ api.ts\n  │   └── App.tsx\nserver/\n  ├── src/\n  │   ├── controllers/ taskController.ts\n  │   ├── models/ Task.ts\n  │   └── server.ts',
    apiDesign: [
      { method: 'POST', endpoint: '/api/tasks/decompose', purpose: 'Decompose feature into AI subtasks', requestBody: '{ featureName, projectContext }', response: '{ subtasks: [] }', authRequired: true },
      { method: 'GET', endpoint: '/api/tasks/kanban', purpose: 'Fetch Kanban swimlanes for project', requestBody: 'None', response: '{ todo: [], inProgress: [], done: [] }', authRequired: true }
    ],
    uiPages: [
      { name: 'Kanban Workspace', purpose: 'Drag-and-drop task management board', components: ['SwimlaneColumn', 'TaskCard', 'MemberBadge'], buttons: ['+ Add Task', 'Decompose with AI'], inputs: ['Search task'], cards: ['Task Card'], navigation: '/project/:id' }
    ],
    uiUxSuggestions: {
      colorPalette: ['#0F172A', '#2563EB', '#10B981', '#F8FAFC', '#64748B'],
      typography: 'Plus Jakarta Sans for headers, JetBrains Mono for task IDs',
      animations: 'Fluid drag-and-drop physics with layout re-ordering',
      icons: 'Lucide React outline icons',
      responsiveLayout: 'Flexbox swimlanes with horizontal overflow scrolling on mobile',
      darkMode: 'Navy theme (#0B0F19) with 1px slate borders (#1E293B)',
      accessibility: 'Keyboard navigation support for tab focus and ARIA labels'
    },
    aiFeatures: {
      promptStrategy: 'System instruction enforcing structured JSON response with duration estimates.',
      llmRole: 'Tech Lead / Scrum Master providing realistic task breakdowns.',
      contextHandling: 'Appends existing project tech stack into prompt context.',
      memory: 'Stateful task session cache.',
      modelSelection: 'Gemini 3.6 Flash for sub-second task parsing.',
      safety: 'Input payload sanitization.',
      tokenOptimization: 'Compresses past context into key bullet points.',
      fallbackHandling: 'Generates default 3-subtask breakdown if offline.'
    },
    developmentRoadmap: [
      { moduleName: 'Module 1: Authentication & Team Setup', tasks: ['Setup JWT auth', 'Build user profile form'], expectedOutput: 'Working user login and team creation', dependencies: 'Express & DB setup', estimatedTime: '1 Week' },
      { moduleName: 'Module 2: Kanban & Task Engine', tasks: ['Create Task CRUD API', 'Implement drag and drop UI'], expectedOutput: 'Interactive Kanban board', dependencies: 'Module 1', estimatedTime: '2 Weeks' }
    ],
    timeline: [
      { week: 'Week 1', focus: 'Backend API & DB', tasks: ['Design Mongoose schemas', 'Build auth routes'], deliverable: 'Backend skeleton' },
      { week: 'Week 2', focus: 'Kanban UI', tasks: ['Build Kanban board with dnd-kit/motion'], deliverable: 'Interactive board' },
      { week: 'Week 3', focus: 'AI Integration', tasks: ['Connect Gemini API for task decomposition'], deliverable: 'Smart task planner' },
      { week: 'Week 4', focus: 'Testing & Defense', tasks: ['Run Supertest API tests', 'Practice Viva'], deliverable: 'Live app & README' }
    ],
    testingStrategy: {
      unit: 'Jest tests for task duration calculation helpers.',
      integration: 'Supertest API tests verifying task state updates.',
      api: 'Postman collection covering all REST endpoints.',
      ui: 'React Testing Library testing Kanban card renders.',
      performance: 'k6 load test checking 100 concurrent task moves.',
      security: 'Sanitizing HTML input to prevent XSS.'
    },
    deploymentGuide: {
      envVars: ['PORT=3000', 'MONGODB_URI=mongodb+srv://...', 'GEMINI_API_KEY=...'],
      productionBuild: 'npm run build outputs optimized bundle',
      databaseDeployment: 'MongoDB Atlas serverless cluster',
      hosting: 'GCP Cloud Run container service',
      domainAndSSL: 'Automated Let\'s Encrypt SSL certificate'
    },
    futureEnhancements: [
      '1. Slack and Discord bot notifications for upcoming deadlines',
      '2. AI code reviewer analyzing pull requests directly in TimeHive',
      '3. Automated Gantt chart generator with critical path highlighting',
      '4. Voice prompt voice-to-task conversion for quick audio logging',
      '5. Integration with Google Calendar for automatic focus block booking',
      '6. Peer evaluation module for transparent end-of-semester faculty grading',
      '7. Dark mode customization with accent color selection',
      '8. Exporting full project roadmap as PDF booklet for college submission',
      '9. Mobile app built with React Native for task check-ins',
      '10. Automated GitHub commit frequency graph in user dashboard',
      '11. Real-time team audio huddle room powered by WebSockets',
      '12. Role-based access control for Professor review mode',
      '13. Time tracking timer with automatic activity detection',
      '14. Multi-language i18n support for international university teams',
      '15. Offline-first local storage fallback mode'
    ],
    resumeDescription: 'Built TimeHive, an AI-powered project management platform designed for engineering teams. Engineered an Express.js/MongoDB REST API backend integrated with Gemini 3.6 Flash for automated task decomposition, reducing sprint planning overhead by 75%. Implemented a responsive React client featuring drag-and-drop Kanban swimlanes and deployed containerized services on GCP Cloud Run.',
    interviewPrep: {
      hrQuestions: [
        { q: 'What inspired you to build TimeHive?', a: 'Experiencing group project coordination problems in college inspired me to build a tool that automates task assignment and milestone tracking.' }
      ],
      technicalQuestions: [
        { q: 'How do you handle real-time task updates across multiple users?', a: 'By utilizing optimistic UI updates in React backed by Express REST API polling / WebSockets.' }
      ],
      vivaQuestions: [
        { q: 'What is MongoDB Mongoose schema validation?', a: 'Mongoose defines strongly typed schemas enforcing data types, default values, and custom validators at application level.' }
      ]
    },
    githubReadmeMarkdown: '# TimeHive\n> AI-Powered Task Matrix for Engineering Teams\n\n## Overview\nTimeHive automates project decomposition and team task tracking.\n',
    fullMarkdown: ''
  },
  {
    id: 'preset_smartwardrobe',
    createdAt: new Date().toISOString(),
    title: 'SmartWardrobe AI',
    tagline: 'Computer Vision & LLM Personal Style Curator',
    oneLineDescription: 'An AI-powered fashion curator that analyzes user wardrobe photos, recommends weather-appropriate outfits, and minimizes fashion waste.',
    problemStatement: {
      whatProblemExists: 'People waste 15-20 minutes daily choosing outfits and underutilize over 70% of their existing clothes.',
      whyItMatters: 'Fast fashion waste is a major environmental issue, and decision fatigue drains morning productivity.',
      whoExperiencesIt: 'Working professionals, students, fashion enthusiasts, and eco-conscious consumers.',
      whyCurrentSolutionsFail: 'Existing apps require tedious manual tagging of every clothing item without automated AI vision recognition.'
    },
    proposedSolution: {
      workflow: 'User snaps photo of clothing item -> AI categorizes color, style, and fabric -> SmartWardrobe generates daily outfit pairings matched to local weather.',
      expectedOutcome: '100% automated closet categorization and 3x higher wardrobe rotation.',
      valueProvided: 'Saves 100+ hours annually in morning dressing decisions and reduces unnecessary clothing purchases.'
    },
    targetUsers: ['College Students', 'Young Professionals', 'Sustainability Advocates', 'Fashion Stylists'],
    coreFeatures: {
      mustHave: [
        { name: 'AI Image Analyzer', purpose: 'Identifies clothing type, color, pattern, and formality', workflow: 'Upload photo -> Gemini Vision detects garment metadata', benefits: 'Zero manual tagging' },
        { name: 'Weather Outfit Matcher', purpose: 'Suggests outfits based on current temperature', workflow: 'Fetches weather API -> Recommends layered ensemble', benefits: 'Always weather-ready' }
      ],
      shouldHave: [
        { name: 'Capsule Wardrobe Generator', purpose: 'Builds 10 looks from 5 key garments', workflow: 'Select items -> Outputs combination grid', benefits: 'Maximizes outfit versatility' }
      ],
      niceToHave: [
        { name: 'Color Palette Harmonizer', purpose: 'Evaluates color theory contrast', workflow: 'Analyzes RGB wheel compatibility', benefits: 'Guarantees stylish combinations' }
      ],
      futureScope: [
        { name: 'Virtual Try-On AR Canvas', purpose: 'Overlays clothes on user avatar', workflow: 'Renders 3D avatar preview', benefits: 'Immersive shopping preview' }
      ]
    },
    techStack: [
      { category: 'Frontend', selected: 'React + Tailwind CSS + Lucide Icons', why: 'Mobile-first fluid UI with smooth image upload interactions' },
      { category: 'Backend', selected: 'Python FastAPI / Express.js', why: 'High-performance asynchronous API endpoints' },
      { category: 'Database', selected: 'PostgreSQL + Supabase / Prisma ORM', why: 'Relational data integrity for wardrobe collections' },
      { category: 'AI Vision', selected: 'Gemini 3.6 Flash Multimodal', why: 'Instant image understanding and style reasoning' },
      { category: 'Storage', selected: 'Cloudinary / AWS S3', why: 'Optimized image CDN transformation and hosting' }
    ],
    systemArchitecture: {
      overview: 'Client-server pipeline with client-side image compression, server-side Gemini Vision analysis, and relational DB persistence.',
      components: [
        { name: 'React SPA', description: 'Handles photo capture, image upload previews, and style feed', interaction: 'REST API' },
        { name: 'FastAPI / Express Server', description: 'Processes image buffer, calls Gemini Vision SDK, queries weather API', interaction: 'Database & Cloudinary' }
      ]
    },
    databaseDesign: {
      overview: 'Relational schema storing user closets, garment attributes, and outfit logs.',
      tables: [
        {
          name: 'Garments',
          purpose: 'Holds uploaded clothing items and AI tags',
          attributes: [
            { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY' },
            { name: 'userId', type: 'UUID', constraints: 'FOREIGN KEY -> Users(id)' },
            { name: 'category', type: 'VARCHAR(100)', constraints: 'NOT NULL' },
            { name: 'imageUrl', type: 'TEXT', constraints: 'NOT NULL' }
          ],
          primaryKey: 'id',
          foreignKeys: 'userId references Users(id)',
          indexes: 'idx_garments_userId_category'
        }
      ],
      normalizationNotes: 'Normalized to 3NF separating users, garments, and outfit recommendation logs.'
    },
    erDiagramText: 'User ||--o{ Garment : owns\nUser ||--o{ OutfitLog : logs\nOutfitLog }|--|{ Garment : includes',
    folderStructureText: 'src/\n  ├── components/ ClosetGrid.tsx, UploadModal.tsx\n  ├── services/ weatherService.ts\n  └── App.tsx',
    apiDesign: [
      { method: 'POST', endpoint: '/api/wardrobe/analyze', purpose: 'Analyze uploaded garment photo', requestBody: '{ imageBase64 }', response: '{ category, color, formality, tags }', authRequired: true }
    ],
    uiPages: [
      { name: 'Digital Closet', purpose: 'View and filter all clothing items', components: ['FilterPills', 'GarmentGrid'], buttons: ['+ Add Garment', 'Generate Look'], inputs: ['Category filter'], cards: ['Garment Card'], navigation: '/closet' }
    ],
    uiUxSuggestions: {
      colorPalette: ['#18181B', '#F4F4F5', '#E4E4E7', '#10B981', '#A1A1AA'],
      typography: 'Playfair Display for headings, Plus Jakarta Sans for UI text',
      animations: 'Masonry grid layout fade-in transition',
      icons: 'Lucide React minimalist icons',
      responsiveLayout: '2-column mobile grid expanding to 4-column desktop layout',
      darkMode: 'Minimalist dark grey (#121212) with light text',
      accessibility: 'High contrast ratio and alt text generation'
    },
    aiFeatures: {
      promptStrategy: 'Multimodal image prompt asking Gemini Vision to output structured JSON garment metadata.',
      llmRole: 'Personal fashion stylist and wardrobe optimization consultant.',
      contextHandling: 'Appends current local weather forecast data to recommendation prompt.',
      memory: 'User style preference history.',
      modelSelection: 'Gemini 3.6 Flash for fast multimodal vision processing.',
      safety: 'Image content moderation check before processing.',
      tokenOptimization: 'Compresses image resolutions to 1K prior to sending.',
      fallbackHandling: 'Allows user manual dropdown selection if vision analysis fails.'
    },
    developmentRoadmap: [
      { moduleName: 'Module 1: Image Upload & Storage Pipeline', tasks: ['Setup Cloudinary CDN integration', 'Build image upload UI'], expectedOutput: 'Working photo upload and preview', dependencies: 'Node/Express environment', estimatedTime: '1 Week' }
    ],
    timeline: [
      { week: 'Week 1', focus: 'Backend Setup & CDN', tasks: ['Configure Cloudinary', 'Setup Express'], deliverable: 'Image storage pipeline' },
      { week: 'Week 2', focus: 'Gemini Vision Integration', tasks: ['Build prompt for garment tagging'], deliverable: 'Automated photo tagger' }
    ],
    testingStrategy: {
      unit: 'Jest tests for image buffer transformations.',
      integration: 'Supertest API tests for wardrobe CRUD.',
      api: 'Postman test scripts checking image upload response payloads.',
      ui: 'React Testing Library for image gallery renders.',
      performance: 'Image load speed under 200ms via CDN caching.',
      security: 'Validating image MIME types to prevent malicious uploads.'
    },
    deploymentGuide: {
      envVars: ['PORT=3000', 'CLOUDINARY_URL=...', 'GEMINI_API_KEY=...'],
      productionBuild: 'npm run build',
      databaseDeployment: 'Supabase PostgreSQL cloud project',
      hosting: 'Vercel / Cloud Run',
      domainAndSSL: 'Automated HTTPS setup'
    },
    futureEnhancements: [
      '1. Laundry cycle tracking notifying user when favorite items are dirty',
      '2. AI shopping assistant suggesting missing wardrobe pieces',
      '3. Social style feed for sharing outfit ideas with friends',
      '4. Calendar integration mapping outfits to scheduled events',
      '5. Virtual wardrobe packing assistant for vacation travel',
      '6. Eco-impact calculator estimating water and carbon saved',
      '7. Dark mode & aesthetic color theme switcher',
      '8. Voice command outfit selection',
      '9. Exporting outfit history as PDF style book',
      '10. NFC tag sync for physical closet organization',
      '11. Multi-language internationalization support',
      '12. Role-based access control for professional stylists',
      '13. PWA offline caching of favorite saved outfits',
      '14. Interactive color wheel compatibility sandbox',
      '15. Integration with smart mirror displays'
    ],
    resumeDescription: 'Developed SmartWardrobe AI, a personal fashion curation web app leveraging Gemini 3.6 Flash Multimodal Vision for automated garment tagging and weather-informed outfit generation. Built a scalable Express.js backend connected to PostgreSQL and Cloudinary CDN, reducing user outfit decision time by 80%.',
    interviewPrep: {
      hrQuestions: [
        { q: 'Why focus on wardrobe management?', a: 'I wanted to combine AI computer vision with practical daily utility and sustainability.' }
      ],
      technicalQuestions: [
        { q: 'How does Gemini Vision analyze image uploads?', a: 'The client converts the uploaded image to base64 inline data, which is passed in the request body to Gemini Vision API with a structured prompt.' }
      ],
      vivaQuestions: [
        { q: 'What is base64 encoding?', a: 'Base64 represents binary data in an ASCII string format suitable for transmission over text protocols.' }
      ]
    },
    githubReadmeMarkdown: '# SmartWardrobe AI\n> AI-Powered Fashion Curator & Closet Analyzer\n',
    fullMarkdown: ''
  }
];

// Ensure all presets have full markdown and readme populated
PRESET_BLUEPRINTS.forEach((bp) => {
  if (!bp.githubReadmeMarkdown || bp.githubReadmeMarkdown.length < 10) {
    bp.githubReadmeMarkdown = `# ${bp.title}\n> ${bp.tagline}\n\n## Overview\n${bp.oneLineDescription}\n\n## Getting Started\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n`;
  }
  if (!bp.fullMarkdown || bp.fullMarkdown.length < 10) {
    bp.fullMarkdown = `# ${bp.title}
> ${bp.tagline}

## 1. Executive Summary
${bp.oneLineDescription}

## 2. Problem Statement
**Problem**: ${bp.problemStatement.whatProblemExists}
**Why it matters**: ${bp.problemStatement.whyItMatters}

## 3. Proposed Solution
${bp.proposedSolution.workflow}

## 4. Core Features
${(bp.coreFeatures?.mustHave || []).map((f) => `- **${f.name}**: ${f.purpose}`).join('\n')}

## 5. Tech Stack
${(bp.techStack || []).map((t) => `- **${t.category}**: ${t.selected} (${t.why})`).join('\n')}

## 6. System Architecture
${bp.systemArchitecture.overview}

## 7. Database Design
${bp.databaseDesign.overview}

## 8. Folder Structure
\`\`\`text
${bp.folderStructureText}
\`\`\`

## 9. API Design
${(bp.apiDesign || []).map((a) => `- **${a.method} ${a.endpoint}**: ${a.purpose}`).join('\n')}

## 10. Development Roadmap
${(bp.developmentRoadmap || []).map((m) => `- **${m.moduleName}**: ${(m.tasks || []).join(', ')}`).join('\n')}

## 11. Timeline
${(bp.timeline || []).map((t) => `- **${t.week}** [${t.focus}]: ${t.deliverable}`).join('\n')}

## 12. Testing & Deployment
- Production Build: ${bp.deploymentGuide.productionBuild}
- Unit Testing: ${bp.testingStrategy.unit}

## 13. Viva Defense Questions
${(bp.interviewPrep?.vivaQuestions || []).map((v, i) => `**Q${i + 1}: ${v.q}**\n*Answer*: ${v.a}`).join('\n\n')}
`;
  }
});
