import { NextRequest, NextResponse } from 'next/server';
import { parseGitHubUrl, fetchRepoInfo } from '@/lib/github';
import { generateReadme } from '@/lib/groq';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'GitHub URL is required' },
        { status: 400 }
      );
    }

    // Parse GitHub URL
    const parsed = parseGitHubUrl(url);
    if (!parsed) {
      return NextResponse.json(
        { error: 'Invalid GitHub URL format' },
        { status: 400 }
      );
    }

    const { owner, repo } = parsed;

    // Fetch repo info from GitHub
    const repoInfo = await fetchRepoInfo(owner, repo);

    // Generate README using Groq
    const readme = await generateReadme({
      repoName: repoInfo.name,
      repoDescription: repoInfo.description,
      files: repoInfo.files,
      packageJson: repoInfo.packageJson,
      mainLanguage: repoInfo.language,
      folderStructure: repoInfo.folderStructure,
      contributingMd: repoInfo.contributingMd,
      appReadmes: repoInfo.appReadmes,
      owner,
    });

    return NextResponse.json({
      success: true,
      data: {
        readme,
        repoName: repoInfo.name,
        description: repoInfo.description,
        language: repoInfo.language,
        folderStructure: repoInfo.folderStructure,
        fileCount: repoInfo.files.length,
        files: repoInfo.files,
      },
    });
  } catch (error) {
    console.error('Generate API error:', error);
    
    const message = error instanceof Error ? error.message : 'Something went wrong';
    
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}