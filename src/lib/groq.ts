const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MAX_RETRIES = 1;

interface GenerateDocsParams {
  repoName: string;
  repoDescription: string;
  files: string[];
  packageJson?: Record<string, unknown>;
  mainLanguage: string;
  folderStructure: string;
  contributingMd?: string;
  appReadmes?: Record<string, string>;
  owner?: string;
}

// Helper to sleep
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateReadme(params: GenerateDocsParams): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    // Don't expose that API key is missing
    console.error('GROQ_API_KEY is not configured');
    throw new Error('Service configuration error. Please try again later.');
  }

  const prompt = buildPrompt(params);
  
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const result = await makeGroqRequest(apiKey, prompt);
      return result;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Unknown error');
      
      // If rate limited and we have retries left, wait and retry
      if (lastError.message.includes('Rate limit') && attempt < MAX_RETRIES) {
        // Extract wait time or default to 5 seconds
        const match = lastError.message.match(/in (\d+) seconds/);
        const waitTime = match ? parseInt(match[1]) * 1000 : 5000;
        
        // Cap wait time at 10 seconds
        const actualWait = Math.min(waitTime, 10000);
        await sleep(actualWait);
        continue;
      }
      
      // Don't retry other errors
      break;
    }
  }
  
  throw lastError || new Error('Failed to generate README. Please try again.');
}

async function makeGroqRequest(apiKey: string, prompt: string): Promise<string> {
  // Add timeout controller
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `You are an elite technical writer. Create COMPREHENSIVE, PROFESSIONAL README.md files that look like they belong on top GitHub repos.

## BADGE RULES (CRITICAL)
Put ALL badges on ONE line immediately after the title. Include:
1. Tech stack badges (framework, language)
2. Package badges if applicable (npm/pypi version + downloads)
3. Build/CI badge if detected
4. License badge

FOR LANDING PAGES OF PACKAGES - ALWAYS include:
![npm version](https://img.shields.io/npm/v/PACKAGE_NAME?style=for-the-badge&logo=npm&logoColor=white)
![npm downloads](https://img.shields.io/npm/dm/PACKAGE_NAME?style=for-the-badge&logo=npm&logoColor=white)
![PyPI version](https://img.shields.io/pypi/v/PACKAGE_NAME?style=for-the-badge&logo=pypi&logoColor=white)

## EXAMPLE OUTPUT (follow this structure):

# ProjectName

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![npm version](https://img.shields.io/npm/v/packagename?style=for-the-badge&logo=npm&logoColor=white) ![npm downloads](https://img.shields.io/npm/dm/packagename?style=for-the-badge&logo=npm&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

> Short powerful tagline describing the project in one sentence.

Long description paragraph explaining what the project does, why it exists, and what problems it solves. Be specific and compelling.

## 📋 Table of Contents

- [Features](#-features)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Usage](#-usage)
- [API Reference](#-api-reference)
- [Documentation](#-documentation)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

- **Feature One** - Description of what this feature does and why it matters
- **Feature Two** - Another key capability with clear benefit
- **Feature Three** - More features with actual details, not generic filler

## 📦 Installation

### Package Installation (if this is a library/package)

\`\`\`bash
# npm
npm install package-name

# yarn  
yarn add package-name

# pnpm
pnpm add package-name

# pip (if Python)
pip install package-name
\`\`\`

### Development Setup (for contributing)

\`\`\`bash
# Clone the repository
git clone https://github.com/username/repo.git

# Navigate to directory
cd repo

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

## 🚀 Quick Start

\`\`\`typescript
// Show actual code example of basic usage
import { something } from 'package-name';

const result = something();
console.log(result);
\`\`\`

## 📖 Usage

### Basic Example
Show real code with explanations.

### Advanced Example  
Show more complex use case.

## 🔗 Links

- 📦 [NPM Package](https://www.npmjs.com/package/package-name)
- 🐍 [PyPI Package](https://pypi.org/project/package-name)
- 📚 [Documentation](/docs)
- 🌐 [Website](https://example.com)

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |

## 📁 Project Structure

\`\`\`
project/
├── app/
│   ├── docs/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   └── index.ts
├── lib/
│   └── utils.ts
├── public/
├── package.json
└── README.md
\`\`\`

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| \`npm run dev\` | Start development server |
| \`npm run build\` | Build for production |
| \`npm run start\` | Start production server |
| \`npm run lint\` | Run ESLint |

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## END EXAMPLE

## FORMATTING RULES
- Use DASHES (-) for all lists, NEVER asterisks (*)
- Use tables for tech stacks and scripts (looks cleaner)
- Bold feature names: **Feature** - description
- Use blockquotes (>) for taglines
- Include emojis in section headers
- Link to actual files that exist in the repo
- Do NOT include a "Made with" footer - keep it professional

## BADGE REFERENCE (copy exactly):
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)
![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Solana](https://img.shields.io/badge/Solana-9945FF?style=for-the-badge&logo=solana&logoColor=white)
![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Output ONLY the README markdown. Make it look like a top 1% GitHub repo.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 6000,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      
      // Handle rate limiting with retry
      if (response.status === 429 || errorText.includes('rate_limit_exceeded')) {
        // Try to parse retry time from error
        const match = errorText.match(/try again in ([\d.]+)s/i) || 
                      errorText.match(/Please retry after ([\d.]+)/i);
        
        if (match) {
          const seconds = Math.ceil(parseFloat(match[1]));
          throw new Error(`Rate limit reached. Please try again in ${seconds} seconds.`);
        }
        throw new Error('Rate limit reached. Please try again in a few minutes.');
      }
      
      // Handle other errors without exposing internals
      if (response.status === 401 || response.status === 403) {
        console.error('Groq auth error:', errorText);
        throw new Error('Service configuration error. Please try again later.');
      }
      
      if (response.status >= 500) {
        console.error('Groq server error:', errorText);
        throw new Error('AI service temporarily unavailable. Please try again.');
      }
      
      console.error('Groq API error:', errorText);
      throw new Error('Failed to generate README. Please try again.');
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error('Failed to generate README. Please try again.');
    }
    
    return content;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please try again.');
      }
      // Re-throw our custom errors as-is
      if (error.message.includes('Rate limit') || 
          error.message.includes('Please try again') ||
          error.message.includes('temporarily unavailable')) {
        throw error;
      }
    }
    
    // Generic fallback - don't expose internal details
    console.error('Generate README error:', error);
    throw new Error('Something went wrong. Please try again.');
  }
}

function buildPrompt(params: GenerateDocsParams): string {
  const { repoName, repoDescription, files, packageJson, mainLanguage, folderStructure, contributingMd, appReadmes, owner } = params;

  // Detect if this is a publishable package
  const isNpmPackage = packageJson && (
    files.includes('package.json') && 
    !files.includes('next.config.js') && 
    !files.includes('next.config.ts') &&
    !files.includes('vite.config.ts') &&
    (packageJson.main || packageJson.module || packageJson.exports)
  );
  
  const isPyPiPackage = files.some(f => f.includes('setup.py') || f.includes('pyproject.toml'));
  
  // Check for docs - be specific about what exists
  const docsFiles = files.filter(f => 
    f.includes('/docs/') || 
    (f.endsWith('.md') && f !== 'README.md' && !f.includes('CHANGELOG') && !f.includes('CONTRIBUTING'))
  );
  const hasDocs = docsFiles.length > 0;
  
  // Check if this is a web app with a /docs route (like app/docs/page.tsx or pages/docs.tsx)
  const hasDocsRoute = files.some(f => 
    f.match(/app\/docs\/page\.(tsx|jsx|ts|js)/) || 
    f.match(/pages\/docs\.(tsx|jsx|ts|js)/) ||
    f.match(/pages\/docs\/index\.(tsx|jsx|ts|js)/)
  );
  
  // Check if this is a landing page for a package
  const isLandingPage = repoName.toLowerCase().includes('landing') || 
    repoName.toLowerCase().includes('website') ||
    repoName.toLowerCase().includes('site');
  
  // Extract potential package name from landing page repo name
  const packageNameFromRepo = isLandingPage 
    ? repoName.replace(/-landing|-website|-site|-web|-homepage/gi, '').trim()
    : null;

  // Detect CLI tool
  const isCLI = packageJson?.bin !== undefined;
  const cliCommands = isCLI ? packageJson.bin : null;
  
  // Detect monorepo
  const isMonorepo = files.some(f => f.startsWith('apps/') || f.startsWith('packages/')) ||
    packageJson?.workspaces !== undefined;
  
  // Get app folders in monorepo
  const appFolders = isMonorepo 
    ? [...new Set(files.filter(f => f.startsWith('apps/')).map(f => f.split('/')[1]))]
    : [];
  
  // Get package folders in monorepo  
  const packageFolders = isMonorepo
    ? [...new Set(files.filter(f => f.startsWith('packages/')).map(f => f.split('/')[1]))]
    : [];

  // Detect license file
  const hasLicense = files.some(f => 
    f.toLowerCase() === 'license' || 
    f.toLowerCase() === 'license.md' || 
    f.toLowerCase() === 'license.txt'
  );
  const licenseType = packageJson?.license as string | undefined;

  // Detect contributing file
  const hasContributing = files.some(f => 
    f.toLowerCase() === 'contributing.md' || 
    f.toLowerCase() === 'contributing'
  );

  let prompt = `Generate a COMPREHENSIVE and DETAILED README.md for this repository:

## Repository Info
- **Name:** ${repoName}
- **Owner/Author:** ${owner || 'unknown'}
- **Description:** ${repoDescription || 'No description provided'}
- **Primary Language/Framework:** ${mainLanguage}
- **Is NPM Package:** ${isNpmPackage ? 'YES - Include npm badges and install commands' : 'No'}
- **Is PyPI Package:** ${isPyPiPackage ? 'YES - Include PyPI badges and pip install commands' : 'No'}
- **Is CLI Tool:** ${isCLI ? `YES - This is a CLI tool! Show install command: npm install -g ${packageJson?.name || repoName}. Document the CLI commands with REAL usage examples.` : 'No'}
- **Is Monorepo:** ${isMonorepo ? `YES - Contains multiple apps/packages. Apps: [${appFolders.join(', ')}]. Packages: [${packageFolders.join(', ')}]. Document each one briefly.` : 'No'}
- **Is Landing Page:** ${isLandingPage ? `YES - This is a landing/marketing site for "${packageNameFromRepo}". If the site promotes an npm/pypi package, add package install badges and commands.` : 'No'}
- **Has Docs Route:** ${hasDocsRoute ? 'YES - The site has a /docs page route. Link to /docs in the README.' : 'No'}
- **Has Documentation Files:** ${hasDocs ? `YES - These doc files exist: ${docsFiles.slice(0, 5).join(', ')}` : 'NO - Do NOT add a documentation section or make up docs URLs'}
- **Has LICENSE file:** ${hasLicense ? `YES - Include License section linking to LICENSE file${licenseType ? `. License type: ${licenseType}` : ''}` : 'NO - Do NOT include a License section'}
- **Has CONTRIBUTING file:** ${hasContributing ? 'YES - Link to CONTRIBUTING.md in Contributing section' : 'NO - Do NOT link to CONTRIBUTING.md'}

## All Files in Repository:
${files.join('\n')}

## Exact Folder Structure (COPY THIS EXACTLY):
\`\`\`
${folderStructure}
\`\`\`
`;

  if (packageJson) {
    const deps = {
      ...(packageJson.dependencies as Record<string, string> || {}),
    };
    const devDeps = {
      ...(packageJson.devDependencies as Record<string, string> || {}),
    };
    
    // Get package name for badges
    if (packageJson.name) {
      prompt += `\n## Package Name (for badges): ${packageJson.name}`;
    }
    
    if (packageJson.version) {
      prompt += `\n## Package Version: ${packageJson.version}`;
    }
    
    if (Object.keys(deps).length > 0) {
      prompt += `\n\n## Dependencies:\n${Object.entries(deps).map(([k, v]) => `- ${k}: ${v}`).join('\n')}`;
    }
    
    if (Object.keys(devDeps).length > 0) {
      prompt += `\n\n## Dev Dependencies:\n${Object.entries(devDeps).map(([k, v]) => `- ${k}: ${v}`).join('\n')}`;
    }

    if (packageJson.scripts) {
      prompt += `\n\n## Available npm Scripts (INCLUDE ALL RELEVANT ONES):\n\`\`\`json\n${JSON.stringify(packageJson.scripts, null, 2)}\n\`\`\``;
    }
    
    if (packageJson.main) {
      prompt += `\n\n## Entry Point: ${packageJson.main}`;
    }
    
    if (packageJson.bin) {
      prompt += `\n\n## CLI Commands (this is a CLI tool - show REAL usage examples!):\n\`\`\`json\n${JSON.stringify(packageJson.bin, null, 2)}\n\`\`\``;
      prompt += `\nIMPORTANT: Show actual usage like: ${Object.keys(packageJson.bin as Record<string, string>)[0]} http 3000 or similar real commands.`;
    }
    
    // Add engines/requirements if present
    if (packageJson.engines) {
      prompt += `\n\n## Required Versions (include in Prerequisites):\n\`\`\`json\n${JSON.stringify(packageJson.engines, null, 2)}\n\`\`\``;
    }
  }

  // Add CONTRIBUTING.md content - this often has the REAL setup info
  if (contributingMd) {
    prompt += `\n\n## ⚠️ CONTRIBUTING.md CONTENT - THIS IS THE SOURCE OF TRUTH ⚠️
USE THIS for:
- Prerequisites (Node version, databases required, etc.)
- App/package descriptions (what each folder does)
- Setup commands
- Architecture info

CONTRIBUTING.md content:
${contributingMd.slice(0, 4000)}`;
  }

  // Add app-specific READMEs for monorepos
  if (appReadmes && Object.keys(appReadmes).length > 0) {
    prompt += `\n\n## APP-SPECIFIC READMES (use these for accurate app descriptions):`;
    for (const [path, content] of Object.entries(appReadmes)) {
      prompt += `\n\n### ${path}:\n${content}`;
    }
  }

  prompt += `

## CRITICAL REQUIREMENTS:
1. Use DASHES (-) for all lists, NEVER asterisks (*)
2. ${contributingMd ? '⚠️ USE THE CONTRIBUTING.md CONTENT ABOVE for prerequisites, setup steps, and app descriptions - it has the REAL info!' : ''}
3. Include proper shields.io badges for ${mainLanguage} and detected frameworks
4. ${isNpmPackage ? 'This is an NPM PACKAGE - Add npm version and download badges using the package name, include npm/yarn/pnpm install commands' : ''}
5. ${isPyPiPackage ? 'This is a PYPI PACKAGE - Add PyPI badges, include pip install commands' : ''}
6. ${isCLI ? `This is a CLI TOOL - Show global install: npm install -g ${packageJson?.name || repoName}. Then show REAL usage examples like: ${packageJson?.name || repoName} http 3000 or ${packageJson?.name || repoName} tcp 5432. Make it practical!` : ''}
7. ${isMonorepo ? `This is a MONOREPO - Use the CONTRIBUTING.md descriptions for each app: ${appFolders.join(', ')}` : ''}
8. ${isLandingPage && packageNameFromRepo ? `This is a LANDING PAGE for "${packageNameFromRepo}" package - Add npm/pypi badges for "${packageNameFromRepo}" and include install commands like: npm install ${packageNameFromRepo}` : ''}
9. ${hasDocsRoute ? 'This site has a /docs route - In the Documentation section, mention that full docs are available at /docs (relative path)' : ''}
10. ${hasDocs && !hasDocsRoute ? `Include a Documentation section linking to these ACTUAL files: ${docsFiles.slice(0, 5).join(', ')}` : ''}
11. ${!hasDocs && !hasDocsRoute ? 'Do NOT include a Documentation section - no docs exist' : ''}
12. Be SPECIFIC - copy exact prerequisites from CONTRIBUTING.md (like Node.js 20+, Redis, PostgreSQL, etc.)
13. For CLI tools, show REAL usage examples from the repo, not generic placeholders
14. Keep it concise but comprehensive - no fluff, only useful info
15. NEVER make up info - only use what's in the files provided
16. ${hasLicense ? `Include a License section with [LICENSE](LICENSE) link${licenseType ? ` - license type is ${licenseType}` : ''}` : '⚠️ NO LICENSE FILE EXISTS - Do NOT include a License section at all'}
17. ${hasContributing ? 'Include Contributing section with [CONTRIBUTING.md](CONTRIBUTING.md) link' : 'Include a basic Contributing section with fork/PR instructions but do NOT link to CONTRIBUTING.md'}

## ⚠️ URL RULES - VERY IMPORTANT:
- ${hasLicense ? 'For LICENSE link: Use ONLY [LICENSE](LICENSE) - a relative path' : 'NO LICENSE FILE - do not mention or link to any license'}
- ${hasContributing ? 'For CONTRIBUTING link: Use ONLY [CONTRIBUTING.md](CONTRIBUTING.md)' : 'NO CONTRIBUTING.md file - do not link to it'}
- For git clone: Use https://github.com/${owner || 'OWNER'}/${repoName}.git
- NEVER invent domain names or external URLs
- All file links must be RELATIVE PATHS like (./path/to/file) or (LICENSE)
- The only external URLs allowed are: shields.io badges, npmjs.com, pypi.org, github.com/${owner || 'OWNER'}/${repoName}`;

  return prompt;
}