'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import LiveEditor from '@/components/LiveEditor';
import Footer from '@/components/Footer';

interface GenerateResult {
  readme: string;
  repoName: string;
  description: string;
  language: string;
  folderStructure: string;
  fileCount: number;
  files: string[];
}

export interface BuildStep {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'complete' | 'error';
  duration?: number;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [currentUrl, setCurrentUrl] = useState('');
  const [buildSteps, setBuildSteps] = useState<BuildStep[]>([]);

  const handleGenerate = async (url: string) => {
    // Scroll to live editor
    const liveToolSection = document.getElementById('live-tool');
    if (liveToolSection) {
      liveToolSection.scrollIntoView({ behavior: 'smooth' });
    }

    setCurrentUrl(url);
    setIsLoading(true);
    setError(null);
    setResult(null);
    
    // Initialize build steps
    const steps: BuildStep[] = [
      { id: 'clone', label: 'Cloning repository', status: 'running' },
      { id: 'analyze', label: 'Analyzing file structure', status: 'pending' },
      { id: 'detect', label: 'Detecting frameworks', status: 'pending' },
      { id: 'deps', label: 'Reading dependencies', status: 'pending' },
      { id: 'generate', label: 'Generating README', status: 'pending' },
      { id: 'complete', label: 'Build complete', status: 'pending' },
    ];
    setBuildSteps(steps);

    const updateStep = (id: string, status: BuildStep['status'], duration?: number) => {
      setBuildSteps(prev => prev.map(step => 
        step.id === id ? { ...step, status, duration } : step
      ));
    };

    const startTime = Date.now();

    try {
      // Step 1: Clone
      await new Promise(r => setTimeout(r, 400));
      updateStep('clone', 'complete', 0.4);
      updateStep('analyze', 'running');

      // Step 2: Analyze
      await new Promise(r => setTimeout(r, 300));
      updateStep('analyze', 'complete', 0.3);
      updateStep('detect', 'running');

      // Step 3: Detect
      await new Promise(r => setTimeout(r, 300));
      updateStep('detect', 'complete', 0.3);
      updateStep('deps', 'running');

      // Step 4: Deps
      await new Promise(r => setTimeout(r, 200));
      updateStep('deps', 'complete', 0.2);
      updateStep('generate', 'running');

      // Step 5: Generate (actual API call)
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate documentation');
      }

      const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
      updateStep('generate', 'complete', parseFloat(totalTime) - 1.2);
      updateStep('complete', 'complete');

      // Delay before showing result so user sees "Build complete"
      await new Promise(r => setTimeout(r, 800));

      setResult(data.data);
    } catch (err) {
      const failedStep = buildSteps.find(s => s.status === 'running');
      if (failedStep) {
        updateStep(failedStep.id, 'error');
      }
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero onGenerate={handleGenerate} />
      <HowItWorks />
      <Features />
      <LiveEditor 
        initialUrl={currentUrl}
        markdown={result?.readme}
        isLoading={isLoading}
        buildSteps={buildSteps}
        error={error}
        repoInfo={result ? {
          name: result.repoName,
          language: result.language,
          fileCount: result.fileCount,
        } : undefined}
        files={result?.files}
        onGenerate={handleGenerate}
      />
      <Footer />
    </main>
  );
}