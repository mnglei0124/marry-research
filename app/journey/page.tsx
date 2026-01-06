'use client';

import { useState, useEffect } from 'react';
import TimelineStepCard from '@/components/TimelineStepCard';
import { journeySteps } from '@/lib/journeyData';
import { getProgress, getStepStatus } from '@/lib/localStorage';
import { ProgressState } from '@/lib/types';

export default function JourneyPage() {
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  if (!progress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#6B6B6B]">Loading your journey...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] to-[#F7F5F3] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#4A4A4A]">
            Your Journey
          </h1>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Nine thoughtful steps toward building meaningful connections and becoming your best self
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8 pl-4">
          {journeySteps.map((step, index) => (
            <TimelineStepCard
              key={step.id}
              step={step}
              status={getStepStatus(step.id, progress)}
              isLast={index === journeySteps.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
