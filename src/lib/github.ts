interface RepoInfo {
  name: string;
  description: string;
  language: string;
  files: string[];
  folderStructure: string;
  packageJson?: Record<string, unknown>;
  contributingMd?: string;
  appReadmes?: Record<string, string>;
}

interface GitHubTreeItem {
  path: string;
  type: "blob" | "tree";
  sha: string;
}

interface GitHubRepoResponse {
  name: string;
  description: string | null;
  language: string | null;
  default_branch: string;
}

interface GitHubTreeResponse {
  tree: GitHubTreeItem[];
  truncated: boolean;
}

export function parseGitHubUrl(
  url: string,
): { owner: string; repo: string } | null {
  // Handle various GitHub URL formats
  const patterns = [/github\.com\/([^\/]+)\/([^\/]+)/, /^([^\/]+)\/([^\/]+)$/];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return {
        owner: match[1],
        repo: match[2]
          .replace(/\.git$/, "")
          .split("/")[0]
          .split("?")[0]
          .split("#")[0],
      };
    }
  }

  return null;
}

export async function fetchRepoInfo(
  owner: string,
  repo: string,
): Promise<RepoInfo> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "DocuMate-App",
  };

  // Add auth if available (increases rate limit)
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  // Fetch repo info
  const repoResponse = await fetch(
    `https://api.github.com/repos/${owner}/${repo}`,
    { headers },
  );

  if (!repoResponse.ok) {
    if (repoResponse.status === 404) {
      throw new Error(
        "Repository not found. Make sure it exists and is public.",
      );
    }
    if (repoResponse.status === 403) {
      throw new Error("Rate limit exceeded. Please try again later.");
    }
    throw new Error(`GitHub API error: ${repoResponse.statusText}`);
  }

  const repoData: GitHubRepoResponse = await repoResponse.json();

  // Fetch file tree
  const treeResponse = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/git/trees/${repoData.default_branch}?recursive=1`,
    { headers },
  );

  if (!treeResponse.ok) {
    throw new Error("Failed to fetch repository contents");
  }

  const treeData: GitHubTreeResponse = await treeResponse.json();

  // Extract file paths
  const files = treeData.tree
    .filter((item) => item.type === "blob")
    .map((item) => item.path);

  // Build folder structure string
  const folderStructure = buildFolderStructure(treeData.tree);

  // Try to fetch package.json if it exists
  let packageJson: Record<string, unknown> | undefined;

  if (files.includes("package.json")) {
    try {
      const pkgResponse = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repo}/${repoData.default_branch}/package.json`,
        { headers: { "User-Agent": "DocuMate-App" } },
      );
      if (pkgResponse.ok) {
        packageJson = await pkgResponse.json();
      }
    } catch {
      // Ignore package.json fetch errors
    }
  }

  // Detect main language/framework
  const mainLanguage =
    detectFramework(files, packageJson) || repoData.language || "Unknown";

  return {
    name: repoData.name,
    description: repoData.description || "",
    language: mainLanguage,
    files,
    folderStructure,
    packageJson,
  };
}

function buildFolderStructure(tree: GitHubTreeItem[]): string {
  // Get only top-level items and first level of subdirectories
  const topLevel = tree.filter((item) => {
    const depth = item.path.split("/").length;
    return depth <= 2;
  });

  // Sort: folders first, then files
  topLevel.sort((a, b) => {
    if (a.type === b.type) return a.path.localeCompare(b.path);
    return a.type === "tree" ? -1 : 1;
  });

  // Build tree string
  const lines: string[] = [];
  const seen = new Set<string>();

  for (const item of topLevel) {
    const parts = item.path.split("/");
    const isTopLevel = parts.length === 1;

    if (isTopLevel) {
      const prefix = item.type === "tree" ? "📁 " : "📄 ";
      lines.push(prefix + item.path + (item.type === "tree" ? "/" : ""));
      seen.add(item.path);
    } else {
      const parent = parts[0];
      if (!seen.has(parent)) {
        lines.push("📁 " + parent + "/");
        seen.add(parent);
      }
      const prefix = item.type === "tree" ? "  📁 " : "  📄 ";
      lines.push(prefix + parts[1] + (item.type === "tree" ? "/" : ""));
    }
  }

  return lines.slice(0, 25).join("\n") + (lines.length > 25 ? "\n  ..." : "");
}

function detectFramework(
  files: string[],
  packageJson?: Record<string, unknown>,
): string | null {
  // Check package.json dependencies first
  if (packageJson) {
    const deps = {
      ...((packageJson.dependencies as Record<string, string>) || {}),
      ...((packageJson.devDependencies as Record<string, string>) || {}),
    };

    if (deps["next"]) return "Next.js";
    if (deps["nuxt"]) return "Nuxt.js";
    if (deps["@angular/core"]) return "Angular";
    if (deps["vue"]) return "Vue.js";
    if (deps["svelte"]) return "Svelte";
    if (deps["react"]) return "React";
    if (deps["express"]) return "Express.js";
    if (deps["fastify"]) return "Fastify";
    if (deps["nestjs"]) return "NestJS";
  }

  // Check for config files
  if (
    files.includes("next.config.js") ||
    files.includes("next.config.ts") ||
    files.includes("next.config.mjs")
  ) {
    return "Next.js";
  }
  if (files.includes("nuxt.config.js") || files.includes("nuxt.config.ts"))
    return "Nuxt.js";
  if (files.includes("angular.json")) return "Angular";
  if (files.includes("svelte.config.js")) return "SvelteKit";
  if (files.includes("vite.config.ts") || files.includes("vite.config.js"))
    return "Vite";

  // Check for language-specific files
  if (
    files.includes("requirements.txt") ||
    files.includes("setup.py") ||
    files.includes("pyproject.toml")
  ) {
    if (files.some((f) => f.includes("django"))) return "Django";
    if (files.some((f) => f.includes("flask"))) return "Flask";
    if (files.some((f) => f.includes("fastapi"))) return "FastAPI";
    return "Python";
  }
  if (files.includes("Cargo.toml")) return "Rust";
  if (files.includes("go.mod")) return "Go";
  if (files.includes("Gemfile")) return "Ruby";
  if (files.includes("composer.json")) return "PHP";
  if (files.includes("pom.xml") || files.includes("build.gradle"))
    return "Java";

  return null;
}

export interface FolderItem {
  name: string;
  type: "folder" | "file";
  children?: FolderItem[];
}

export function buildFolderTree(tree: GitHubTreeItem[]): FolderItem[] {
  const root: FolderItem[] = [];
  const map = new Map<string, FolderItem>();

  // Sort by path
  const sorted = [...tree].sort((a, b) => a.path.localeCompare(b.path));

  for (const item of sorted) {
    const parts = item.path.split("/");
    const name = parts[parts.length - 1];
    const parentPath = parts.slice(0, -1).join("/");

    const node: FolderItem = {
      name,
      type: item.type === "tree" ? "folder" : "file",
      children: item.type === "tree" ? [] : undefined,
    };

    map.set(item.path, node);

    if (parentPath === "") {
      root.push(node);
    } else {
      const parent = map.get(parentPath);
      if (parent && parent.children) {
        parent.children.push(node);
      }
    }
  }

  // Limit depth for display
  return limitDepth(root, 3);
}

function limitDepth(
  items: FolderItem[],
  maxDepth: number,
  currentDepth = 0,
): FolderItem[] {
  if (currentDepth >= maxDepth) {
    return items.map((item) => ({
      ...item,
      children: item.children?.length
        ? [{ name: "...", type: "file" as const }]
        : undefined,
    }));
  }

  return items.map((item) => ({
    ...item,
    children: item.children
      ? limitDepth(item.children, maxDepth, currentDepth + 1)
      : undefined,
  }));
}
