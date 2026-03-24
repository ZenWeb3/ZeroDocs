'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Copy, Download, Folder, FileText, Check, AlertCircle, Loader2, GitBranch, Sparkles, FileCode, CheckCircle2, Circle, XCircle } from 'lucide-react';
import type { BuildStep } from '@/app/page';

interface LiveEditorProps {
  initialUrl?: string;
  markdown?: string;
  isLoading?: boolean;
  buildSteps?: BuildStep[];
  error?: string | null;
  repoInfo?: {
    name: string;
    language: string;
    fileCount: number;
  };
  files?: string[];
  onGenerate?: (url: string) => void;
}

const defaultMarkdown = `# Your README will appear here

Paste a GitHub repository URL above and click **Generate** to create professional documentation.

## What you'll get:

- 📋 Professional badges and shields
- 📝 Clear project description
- ⚡ Installation instructions
- 🚀 Usage examples
- 📁 Folder structure
- 🤝 Contributing guidelines
- 📄 License information`;

export default function LiveEditor({ 
  initialUrl = '', 
  markdown,
  isLoading = false,
  buildSteps = [],
  error = null,
  repoInfo,
  files = [],
  onGenerate,
}: LiveEditorProps) {
  const [url, setUrl] = useState(initialUrl);
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  const displayMarkdown = markdown || defaultMarkdown;

  useEffect(() => {
    if (initialUrl) {
      setUrl(initialUrl);
    }
  }, [initialUrl]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (editorRef.current) {
      observer.observe(editorRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([displayMarkdown], { type: 'text/markdown' });
    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = repoInfo ? `${repoInfo.name}-README.md` : 'README.md';
    a.click();
    URL.revokeObjectURL(downloadUrl);
  };

  // Parse files into tree structure
  const fileTree = buildFileTree(files);

  return (
    <section id="live-tool" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-center mb-4">
          Live Editor
        </h2>
        <p className="text-[#8B949E] text-center text-base sm:text-lg mb-8 sm:mb-12">
          Input your repo to see the magic happen in real-time.
        </p>

        <div
          ref={editorRef}
          className={`bg-[#161B22] border border-dashed border-[#30363D] rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Header */}
          <div className="flex flex-col gap-3 p-3 sm:p-4 md:p-6 bg-[#1C2128] border-b border-[#30363D]">
            <div className="flex items-center bg-[#0D1117] border border-[#30363D] rounded-xl px-3 sm:px-4 py-2">
              <Search className="w-4 h-4 text-[#6E7681] mr-2 sm:mr-3 flex-shrink-0" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && url && onGenerate?.(url)}
                className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm font-mono text-[#E6EDF3] placeholder:text-[#6E7681] min-w-0"
                placeholder="https://github.com/user/repo"
              />
              {repoInfo && (
                <span className="hidden md:flex items-center gap-2 ml-4 text-xs text-[#8B949E] flex-shrink-0">
                  <span className="px-2 py-1 bg-[#161B22] rounded-md">{repoInfo.language}</span>
                  <span>{repoInfo.fileCount} files</span>
                </span>
              )}
              {/* Generate button inside input */}
              <button
                onClick={() => url && onGenerate?.(url)}
                disabled={isLoading || !url}
                className="ml-2 sm:ml-3 px-4 sm:px-5 py-1.5 bg-[#58A6FF] rounded-lg text-xs sm:text-sm font-semibold text-[#0D1117] transition-all duration-300 hover:bg-[#79B8FF] disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
              >
                Generate
              </button>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={handleCopy}
                disabled={isLoading || !markdown}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 bg-[#0D1117] border border-dashed rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                  copied 
                    ? 'border-[#3FB950] text-[#3FB950]' 
                    : 'border-[#30363D] text-[#E6EDF3] hover:border-[#58A6FF]'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              
              <button
                onClick={handleDownload}
                disabled={isLoading || !markdown}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 bg-[#58A6FF] rounded-xl text-xs sm:text-sm font-medium text-[#0D1117] transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(88,166,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                <span>Download .md</span>
              </button>
            </div>
          </div>
          {/* Body */}
          <div className="grid md:grid-cols-[280px_1fr] min-h-[400px] sm:min-h-[500px]">
            {/* Sidebar - shows actual repo files */}
            <div className="hidden md:block p-6 border-r border-[#30363D] bg-[#0D1117] overflow-y-auto max-h-[600px]">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#6E7681] mb-4">
                Repository Structure
              </h4>
              <div className="font-mono text-sm space-y-0.5">
                {files.length > 0 ? (
                  renderFileTree(fileTree)
                ) : (
                  <>
                    <TreeItem icon="folder" name="src/" />
                    <TreeItem icon="file" name="index.ts" indent={1} />
                    <TreeItem icon="folder" name="components/" indent={1} />
                    <TreeItem icon="folder" name="utils/" indent={1} />
                    <TreeItem icon="file" name="package.json" />
                    <TreeItem icon="file" name="README.md" highlight />
                  </>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 md:p-8 overflow-auto max-h-[600px]">
              {isLoading || (buildSteps.length > 0 && !markdown && !error) ? (
                <div className="font-mono text-sm">
                  {/* Build header */}
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#30363D]">
                    <div className="w-2 h-2 rounded-full bg-[#58A6FF] animate-pulse" />
                    <span className="text-[#E6EDF3] font-semibold">Building documentation...</span>
                  </div>
                  
                  {/* Build steps */}
                  <div className="space-y-2">
                    {buildSteps.map((step, index) => (
                      <div 
                        key={step.id}
                        className={`flex items-center gap-3 py-2 px-3 rounded-lg transition-all duration-300 ${
                          step.status === 'running' ? 'bg-[#1C2128]' : ''
                        }`}
                      >
                        {/* Status icon */}
                        <div className="w-5 h-5 flex items-center justify-center">
                          {step.status === 'pending' && (
                            <Circle className="w-4 h-4 text-[#6E7681]" />
                          )}
                          {step.status === 'running' && (
                            <Loader2 className="w-4 h-4 text-[#58A6FF] animate-spin" />
                          )}
                          {step.status === 'complete' && (
                            <CheckCircle2 className="w-4 h-4 text-[#3FB950]" />
                          )}
                          {step.status === 'error' && (
                            <XCircle className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                        
                        {/* Step label */}
                        <span className={`flex-1 ${
                          step.status === 'pending' ? 'text-[#6E7681]' :
                          step.status === 'running' ? 'text-[#E6EDF3]' :
                          step.status === 'complete' ? 'text-[#8B949E]' :
                          'text-red-400'
                        }`}>
                          {step.label}
                        </span>
                        
                        {/* Duration */}
                        {step.status === 'complete' && step.duration !== undefined && (
                          <span className="text-[#6E7681] text-xs">
                            {step.duration.toFixed(1)}s
                          </span>
                        )}
                        {step.status === 'running' && (
                          <span className="text-[#58A6FF] text-xs animate-pulse">
                            running...
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* Progress bar */}
                  <div className="mt-6 pt-4 border-t border-[#30363D]">
                    <div className="h-1 bg-[#21262D] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#3FB950] rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(buildSteps.filter(s => s.status === 'complete').length / buildSteps.length) * 100}%` 
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-[#6E7681]">
                      <span>{buildSteps.filter(s => s.status === 'complete').length}/{buildSteps.length} complete</span>
                    </div>
                  </div>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[250px] sm:min-h-[300px] gap-4">
                  <AlertCircle className="w-8 h-8 sm:w-10 sm:h-10 text-red-500" />
                  <p className="text-red-400 text-xs sm:text-sm text-center max-w-md">{error}</p>
                </div>
              ) : (
                <div className="prose prose-invert max-w-none">
                  <MarkdownPreview content={displayMarkdown} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

function buildFileTree(files: string[]): FileNode[] {
  const root: FileNode[] = [];
  
  for (const filePath of files.slice(0, 50)) { // Limit to 50 files
    const parts = filePath.split('/');
    let current = root;
    
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isFile = i === parts.length - 1;
      
      let existing = current.find(n => n.name === part);
      
      if (!existing) {
        existing = {
          name: part,
          type: isFile ? 'file' : 'folder',
          children: isFile ? undefined : [],
        };
        current.push(existing);
      }
      
      if (!isFile && existing.children) {
        current = existing.children;
      }
    }
  }
  
  // Sort: folders first, then files, alphabetically
  const sortNodes = (nodes: FileNode[]): FileNode[] => {
    return nodes.sort((a, b) => {
      if (a.type === 'folder' && b.type === 'file') return -1;
      if (a.type === 'file' && b.type === 'folder') return 1;
      return a.name.localeCompare(b.name);
    }).map(node => ({
      ...node,
      children: node.children ? sortNodes(node.children) : undefined,
    }));
  };
  
  return sortNodes(root);
}

function renderFileTree(
  nodes: FileNode[], 
  depth = 0, 
  parentPath = ''
): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  
  for (const node of nodes) {
    const currentPath = `${parentPath}/${node.name}`;
    const isReadme = node.name.toLowerCase() === 'readme.md';

    elements.push(
      <TreeItem 
        key={currentPath} // ✅ FIXED
        icon={node.type === 'folder' ? 'folder' : 'file'} 
        name={node.type === 'folder' ? `${node.name}/` : node.name}
        indent={depth}
        highlight={isReadme}
      />
    );
    
    if (node.children && node.children.length > 0) {
      elements.push(
        ...renderFileTree(node.children, depth + 1, currentPath)
      );
    }
  }
  
  return elements;
}

function TreeItem({ icon, name, indent = 0, highlight = false }: { 
  icon: 'folder' | 'file'; 
  name: string; 
  indent?: number; 
  highlight?: boolean;
}) {
  return (
    <div 
      className={`flex items-center gap-2 py-0.5 transition-all hover:translate-x-1 cursor-default text-xs ${
        highlight 
          ? 'text-[#3FB950] font-medium' 
          : icon === 'folder' 
            ? 'text-[#58A6FF]' 
            : 'text-[#8B949E]'
      }`}
      style={{ paddingLeft: `${indent * 12}px` }}
    >
      {icon === 'folder' ? (
        <Folder className="w-3.5 h-3.5 fill-current flex-shrink-0" />
      ) : (
        <FileText className="w-3.5 h-3.5 flex-shrink-0" />
      )}
      <span className="truncate">{name}</span>
    </div>
  );
}

function MarkdownPreview({ content }: { content: string }) {
  const lines = content.split('\n');
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  
  const elements: React.ReactNode[] = [];
  
  const renderInlineMarkdown = (text: string): React.ReactNode => {
    // Handle images/badges first
    if (text.includes('![')) {
      const parts = text.split(/(!\[[^\]]*\]\([^)]+\))/g);
      return parts.map((part, i) => {
        if (part.startsWith('![')) {
          const urlMatch = part.match(/\(([^)]+)\)/);
          const altMatch = part.match(/\[([^\]]*)\]/);
          if (urlMatch) {
            return (
              <img 
                key={i} 
                src={urlMatch[1]} 
                alt={altMatch?.[1] || 'image'} 
                className="inline-block h-6 mr-1"
              />
            );
          }
        }
        // Process remaining text for other formatting
        return renderTextFormatting(part, i);
      });
    }
    return renderTextFormatting(text, 0);
  };
  
  const renderTextFormatting = (text: string, keyPrefix: number): React.ReactNode => {
    if (!text) return null;
    
    // First handle links [text](url)
    if (text.includes('[') && text.includes('](')) {
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const parts: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;
      let partKey = 0;
      
      while ((match = linkRegex.exec(text)) !== null) {
        // Add text before the link
        if (match.index > lastIndex) {
          parts.push(renderNonLinkText(text.slice(lastIndex, match.index), `${keyPrefix}-pre-${partKey}`));
        }
        // Add the link
        parts.push(
          <a 
            key={`${keyPrefix}-link-${partKey}`}
            href={match[2]}
            className="text-[#58A6FF] hover:underline"
          >
            {match[1]}
          </a>
        );
        lastIndex = match.index + match[0].length;
        partKey++;
      }
      // Add remaining text
      if (lastIndex < text.length) {
        parts.push(renderNonLinkText(text.slice(lastIndex), `${keyPrefix}-post-${partKey}`));
      }
      return parts;
    }
    
    return renderNonLinkText(text, keyPrefix);
  };
  
  const renderNonLinkText = (text: string, keyPrefix: string | number): React.ReactNode => {
    if (!text) return null;
    
    // Handle inline code
    const parts = text.split(/(`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={`${keyPrefix}-${i}`} className="px-1.5 py-0.5 bg-[#1C2128] rounded text-[#E6EDF3] text-sm font-mono">
            {part.slice(1, -1)}
          </code>
        );
      }
      // Handle bold
      const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
      return boldParts.map((bp, j) => {
        if (bp.startsWith('**') && bp.endsWith('**')) {
          return <strong key={`${keyPrefix}-${i}-${j}`} className="font-semibold text-[#E6EDF3]">{bp.slice(2, -2)}</strong>;
        }
        return bp;
      });
    });
  };
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Code block handling
    if (line.startsWith('```')) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeBlockContent = [];
      } else {
        inCodeBlock = false;
        elements.push(
          <pre key={i} className="bg-[#1C2128] border border-[#30363D] rounded-xl px-5 py-4 my-4 overflow-x-auto">
            <code className="font-mono text-sm text-[#8B949E]">
              {codeBlockContent.join('\n')}
            </code>
          </pre>
        );
      }
      continue;
    }
    
    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }
    
    // Badge line (multiple badges) - detect any line with shield.io badges
    if (line.includes('![') && (line.includes('img.shields.io') || line.includes('badge'))) {
      const badges = line.match(/!\[[^\]]*\]\([^)]+\)/g) || [];
      if (badges.length > 0) {
        elements.push(
          <div key={i} className="flex flex-wrap items-center gap-2 my-4">
            {badges.map((badge, j) => {
              const urlMatch = badge.match(/\(([^)]+)\)/);
              const altMatch = badge.match(/\[([^\]]*)\]/);
              if (urlMatch) {
                return (
                  <img 
                    key={j} 
                    src={urlMatch[1]} 
                    alt={altMatch?.[1] || 'badge'} 
                    className="h-7"
                  />
                );
              }
              return null;
            })}
          </div>
        );
        continue;
      }
    }
    
    // Headers
    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-2xl sm:text-3xl font-bold mb-4 pb-3 border-b border-[#30363D]">
          {renderInlineMarkdown(line.slice(2))}
        </h1>
      );
      continue;
    }
    
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-xl sm:text-2xl font-semibold mt-8 mb-4 text-[#E6EDF3]">
          {renderInlineMarkdown(line.slice(3))}
        </h2>
      );
      continue;
    }
    
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-lg sm:text-xl font-semibold mt-6 mb-3 text-[#E6EDF3]">
          {renderInlineMarkdown(line.slice(4))}
        </h3>
      );
      continue;
    }
    
    // Horizontal rule
    if (line.trim() === '---' || line.trim() === '***') {
      elements.push(<hr key={i} className="border-[#30363D] my-6" />);
      continue;
    }
    
    // Numbered lists
    const numberedMatch = line.match(/^(\d+)\.\s(.+)/);
    if (numberedMatch) {
      elements.push(
        <li key={i} className="text-[#8B949E] ml-6 mb-2 list-decimal">
          {renderInlineMarkdown(numberedMatch[2])}
        </li>
      );
      continue;
    }
    
    // Bullet lists with links
    if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(
        <li key={i} className="text-[#8B949E] ml-6 mb-2 list-disc">
          {renderInlineMarkdown(line.slice(2))}
        </li>
      );
      continue;
    }
    
    // Empty line
    if (line.trim() === '') {
      continue;
    }
    
    // Regular paragraph
    elements.push(
      <p key={i} className="text-[#8B949E] mb-3 leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  }
  
  return <div className="text-[14px] sm:text-[15px]">{elements}</div>;
}