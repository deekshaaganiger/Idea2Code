import http from 'http';
import { PRESET_BLUEPRINTS } from '../src/data/presetBlueprints.js';
import { BlueprintData } from '../src/types.js';

const PORT = 3000;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function makePostRequest(path: string, payload: any): Promise<{ statusCode: number; body: any }> {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const req = http.request(
      `${BASE_URL}${path}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
        },
      },
      (res) => {
        let bodyStr = '';
        res.on('data', (chunk) => (bodyStr += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(bodyStr);
            resolve({ statusCode: res.statusCode || 500, body: parsed });
          } catch (e) {
            resolve({ statusCode: res.statusCode || 500, body: bodyStr });
          }
        });
      }
    );

    req.on('error', (err) => reject(err));
    req.write(data);
    req.end();
  });
}

function makeGetRequest(path: string): Promise<{ statusCode: number; body: any }> {
  return new Promise((resolve, reject) => {
    const req = http.get(`${BASE_URL}${path}`, (res) => {
      let bodyStr = '';
      res.on('data', (chunk) => (bodyStr += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(bodyStr);
          resolve({ statusCode: res.statusCode || 500, body: parsed });
        } catch (e) {
          resolve({ statusCode: res.statusCode || 500, body: bodyStr });
        }
      });
    });

    req.on('error', (err) => reject(err));
  });
}

function validateBlueprint22Sections(bp: BlueprintData, label: string): string[] {
  const errors: string[] = [];

  if (!bp.id) errors.push(`${label}: Missing id`);
  if (!bp.title) errors.push(`${label}: Missing title`);
  if (!bp.tagline) errors.push(`${label}: Missing tagline`);
  if (!bp.oneLineDescription) errors.push(`${label}: Missing oneLineDescription`);

  // Section 2: Problem statement
  if (!bp.problemStatement?.whatProblemExists) errors.push(`${label}: Missing problemStatement.whatProblemExists`);
  if (!bp.problemStatement?.whyItMatters) errors.push(`${label}: Missing problemStatement.whyItMatters`);

  // Section 3: Proposed solution
  if (!bp.proposedSolution?.workflow) errors.push(`${label}: Missing proposedSolution.workflow`);

  // Section 4: Target users
  if (!Array.isArray(bp.targetUsers) || bp.targetUsers.length === 0) {
    errors.push(`${label}: Target users is empty or not an array`);
  }

  // Section 5: Core features
  if (!Array.isArray(bp.coreFeatures?.mustHave) || bp.coreFeatures.mustHave.length === 0) {
    errors.push(`${label}: Core features mustHave is empty`);
  }

  // Section 6: Tech stack
  if (!Array.isArray(bp.techStack) || bp.techStack.length === 0) {
    errors.push(`${label}: Tech stack is empty`);
  }

  // Section 7: System architecture
  if (!bp.systemArchitecture?.overview) errors.push(`${label}: Missing systemArchitecture.overview`);
  if (!Array.isArray(bp.systemArchitecture?.components) || bp.systemArchitecture.components.length === 0) {
    errors.push(`${label}: System architecture components is empty`);
  }

  // Section 8: Database design
  if (!bp.databaseDesign?.overview) errors.push(`${label}: Missing databaseDesign.overview`);
  if (!Array.isArray(bp.databaseDesign?.tables) || bp.databaseDesign.tables.length === 0) {
    errors.push(`${label}: Database tables is empty`);
  }

  // Section 9: ER Diagram
  if (!bp.erDiagramText) errors.push(`${label}: Missing erDiagramText`);

  // Section 10: Folder structure
  if (!bp.folderStructureText) errors.push(`${label}: Missing folderStructureText`);

  // Section 11: API Design
  if (!Array.isArray(bp.apiDesign) || bp.apiDesign.length === 0) {
    errors.push(`${label}: API design endpoints is empty`);
  }

  // Section 12: UI Pages
  if (!Array.isArray(bp.uiPages) || bp.uiPages.length === 0) {
    errors.push(`${label}: UI pages is empty`);
  }

  // Section 13: UI/UX Suggestions
  if (!bp.uiUxSuggestions?.typography) errors.push(`${label}: Missing uiUxSuggestions.typography`);

  // Section 14: Development Roadmap
  if (!Array.isArray(bp.developmentRoadmap) || bp.developmentRoadmap.length === 0) {
    errors.push(`${label}: Development roadmap modules is empty`);
  }

  // Section 15: Timeline
  if (!Array.isArray(bp.timeline) || bp.timeline.length === 0) {
    errors.push(`${label}: Timeline weeks is empty`);
  }

  // Section 16: Testing Strategy
  if (!bp.testingStrategy?.unit) errors.push(`${label}: Missing testingStrategy.unit`);

  // Section 17: Deployment Guide
  if (!bp.deploymentGuide?.productionBuild) errors.push(`${label}: Missing deploymentGuide.productionBuild`);

  // Section 18: Future Enhancements
  if (!Array.isArray(bp.futureEnhancements) || bp.futureEnhancements.length === 0) {
    errors.push(`${label}: Future enhancements is empty`);
  }

  // Section 19: Resume Description
  if (!bp.resumeDescription) errors.push(`${label}: Missing resumeDescription`);

  // Section 20 & 21: Interview Prep
  if (!Array.isArray(bp.interviewPrep?.vivaQuestions) || bp.interviewPrep.vivaQuestions.length === 0) {
    errors.push(`${label}: Viva questions is empty`);
  }
  if (!Array.isArray(bp.interviewPrep?.technicalQuestions) || bp.interviewPrep.technicalQuestions.length === 0) {
    errors.push(`${label}: Technical questions is empty`);
  }

  // Section 22: README & Full Markdown
  if (!bp.githubReadmeMarkdown) errors.push(`${label}: Missing githubReadmeMarkdown`);
  if (!bp.fullMarkdown) errors.push(`${label}: Missing fullMarkdown`);

  return errors;
}

async function runTestSuite() {
  console.log('====================================================');
  console.log('  IDEA2CODE PROJECT ASSISTANT - FUNCTIONAL TEST RUNNER');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  // TEST 1: Check Preset Blueprints Validity
  console.log('[TEST 1] Validating Preset Architecture Templates...');
  for (const preset of PRESET_BLUEPRINTS) {
    const errs = validateBlueprint22Sections(preset, `Preset(${preset.title})`);
    if (errs.length === 0) {
      console.log(`  ✓ Preset "${preset.title}" passes 22-section validation.`);
      passed++;
    } else {
      console.error(`  ✕ Preset "${preset.title}" failed validation:`, errs);
      failed++;
    }
  }

  // TEST 2: Health Check API
  console.log('\n[TEST 2] Testing Server Health Check GET /api/health...');
  try {
    const healthRes = await makeGetRequest('/api/health');
    if (healthRes.statusCode === 200 && healthRes.body?.status === 'ok') {
      console.log('  ✓ GET /api/health returned 200 OK with status: "ok"');
      passed++;
    } else {
      console.error('  ✕ GET /api/health returned unexpected output:', healthRes);
      failed++;
    }
  } catch (err) {
    console.error('  ✕ GET /api/health failed to respond:', err);
    failed++;
  }

  // TEST 3: POST /api/generate-blueprint (Standard Project)
  console.log('\n[TEST 3] Testing Blueprint Generation POST /api/generate-blueprint (Standard Full-Stack)...');
  const stdInput = {
    semester: '7th Semester',
    department: 'Computer Science Engineering (CSE)',
    skillLevel: 'Intermediate',
    languagesKnown: ['TypeScript', 'Python', 'SQL'],
    preferredTechStack: 'Node.js + Express + React',
    projectCategory: 'Web / Full-Stack Applications',
    difficulty: 'Intermediate',
    projectType: 'Team of 3',
    projectDuration: '1 Month',
    aiRequired: false,
    preferredDatabase: 'PostgreSQL',
    deploymentPreference: 'Docker + Render / Railway',
    additionalRequirements: 'JWT authentication, dark mode support, database migrations',
    customTitleIdea: 'DevVault Pro',
  };

  try {
    const genRes = await makePostRequest('/api/generate-blueprint', stdInput);
    const bp: BlueprintData = genRes.body?.blueprint || genRes.body;
    if (genRes.statusCode === 200 && bp?.id && bp?.title) {
      console.log(`  ✓ Successfully generated blueprint: "${bp.title}"`);
      const errs = validateBlueprint22Sections(bp, 'Generated Blueprint (Standard)');
      if (errs.length === 0) {
        console.log('  ✓ Generated Blueprint passes all 22 section schema criteria.');
        passed++;
      } else {
        console.error('  ✕ Generated Blueprint section errors:', errs);
        failed++;
      }
    } else {
      console.error('  ✕ Blueprint generation failed:', genRes);
      failed++;
    }
  } catch (err) {
    console.error('  ✕ POST /api/generate-blueprint failed:', err);
    failed++;
  }

  // TEST 4: POST /api/generate-blueprint (AI Engine Project)
  console.log('\n[TEST 4] Testing Blueprint Generation with AI Integration (aiRequired = true)...');
  const aiInput = {
    semester: '8th Semester',
    department: 'Artificial Intelligence & Data Science (AI & DS)',
    skillLevel: 'Advanced',
    languagesKnown: ['Python', 'TypeScript'],
    preferredTechStack: 'Python + FastAPI + React',
    projectCategory: 'AI / Machine Learning / LLMs',
    difficulty: 'Hard',
    projectType: 'Individual',
    projectDuration: '2 Months',
    aiRequired: true,
    preferredDatabase: 'MongoDB / Document Store',
    deploymentPreference: 'Vercel + Supabase',
    additionalRequirements: 'RAG system with Vector Embeddings',
    customTitleIdea: 'DocuSense AI',
  };

  try {
    const aiRes = await makePostRequest('/api/generate-blueprint', aiInput);
    const bp: BlueprintData = aiRes.body?.blueprint || aiRes.body;
    if (aiRes.statusCode === 200 && bp?.id && bp?.title) {
      console.log(`  ✓ Successfully generated AI blueprint: "${bp.title}"`);
      if (bp.aiFeatures && bp.aiFeatures.llmRole) {
        console.log('  ✓ AI Features section generated successfully:', bp.aiFeatures.modelSelection);
        passed++;
      } else {
        console.error('  ✕ AI Features section was missing despite aiRequired=true');
        failed++;
      }
    } else {
      console.error('  ✕ AI Blueprint generation failed:', aiRes);
      failed++;
    }
  } catch (err) {
    console.error('  ✕ AI Blueprint request failed:', err);
    failed++;
  }

  // TEST 5: POST /api/refine-section
  console.log('\n[TEST 5] Testing Section Refinement POST /api/refine-section...');
  const refineInput = {
    sectionName: 'Problem Statement',
    currentContent: 'Lack of centralized project management for students.',
    instruction: 'Expand with specific stats on 40% project submission delay in engineering colleges.',
  };

  try {
    const refineRes = await makePostRequest('/api/refine-section', refineInput);
    if (refineRes.statusCode === 200 && refineRes.body?.success && refineRes.body?.refinedContent) {
      console.log('  ✓ Section refinement succeeded!');
      console.log('  → Refined output excerpt:', String(refineRes.body.refinedContent).substring(0, 100) + '...');
      passed++;
    } else {
      console.error('  ✕ Section refinement failed:', refineRes);
      failed++;
    }
  } catch (err) {
    console.error('  ✕ POST /api/refine-section failed:', err);
    failed++;
  }

  console.log('\n====================================================');
  console.log(`  TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('====================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite();
