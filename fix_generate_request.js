const fs = require('fs');
const filePath = 'app/api/generate/route.ts';

let content = fs.readFileSync(filePath, 'utf8');

// Update GenerateRequest interface
content = content.replace(
  /interface GenerateRequest {[\s\S]*?}/,
  `interface GenerateRequest {
  prompt: string;
  genre: string;
  mood: string;
  duration: number;
  // Advanced options
  strategy?: ModelSelectionStrategy;
  enableComparison?: boolean; // Return all generations for user to choose
  enableMastering?: boolean;
  referenceTrack?: string;
}`
);

// Fix title ReferenceError risk
content = content.replace(
  /const title = generateTitle\(params\.prompt, params\.genre\);\s+const samples: Record<string, string>/,
  `const title = params.prompt && params.genre ? generateTitle(params.prompt, params.genre) : "Generated Song";\n\n  const samples: Record<string, string>`
);

fs.writeFileSync(filePath, content);
console.log('Fixed GenerateRequest and title risk');
