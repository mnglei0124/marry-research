'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getStepBySlug, getNextStep, getPreviousStep } from '@/lib/journeyData';
import { getProgress, toggleChecklistItem, markStepComplete, markStepIncomplete } from '@/lib/localStorage';
import { JourneyStep, ProgressState } from '@/lib/types';
import InfoCard from '@/components/InfoCard';
import SoftButton from '@/components/SoftButton';
import ProgressBadge from '@/components/ProgressBadge';
import { getStepStatus } from '@/lib/localStorage';

export default function StepDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [step, setStep] = useState<JourneyStep | null>(null);
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundStep = getStepBySlug(slug);
    if (!foundStep) {
      router.push('/journey');
      return;
    }
    
    setStep(foundStep);
    setProgress(getProgress());
    setLoading(false);
  }, [slug, router]);

  const handleChecklistToggle = (checklistItemId: string) => {
    if (!step) return;
    const newProgress = toggleChecklistItem(step.id, checklistItemId);
    setProgress(newProgress);
  };

  const handleToggleComplete = () => {
    if (!step || !progress) return;
    
    const isCompleted = progress.steps[step.id]?.completed || false;
    const newProgress = isCompleted 
      ? markStepIncomplete(step.id)
      : markStepComplete(step.id);
    
    setProgress(newProgress);
  };

  if (loading || !step || !progress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#6B6B6B]">Loading...</div>
      </div>
    );
  }

  const stepProgress = progress.steps[step.id];
  const isCompleted = stepProgress?.completed || false;
  const checklistProgress = stepProgress?.checklistProgress || {};
  const nextStep = getNextStep(step.id);
  const previousStep = getPreviousStep(step.id);
  const status = getStepStatus(step.id, progress);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] to-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link 
          href="/journey" 
          className="inline-flex items-center gap-2 text-[#6B6B6B] hover:text-[#4A4A4A] transition-colors mb-8"
        >
          <span>←</span>
          <span>Back to Journey</span>
        </Link>

        {/* Header */}
        <div className="mb-8 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm text-[#6B6B6B] mb-2">Step {step.id} of 9</div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#4A4A4A]">
                {step.title}
              </h1>
            </div>
            <ProgressBadge status={status} />
          </div>
          <p className="text-xl text-[#6B6B6B]">
            {step.shortDescription}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 mb-8">
          <InfoCard title="Overview">
            <p>{step.fullDescription}</p>
          </InfoCard>

          <InfoCard title="Why This Matters">
            <p>{step.whyItMatters}</p>
          </InfoCard>

          <InfoCard title="Research Basis">
            <p>{step.researchBasis}</p>
          </InfoCard>

          <InfoCard title="Action Checklist">
            <div className="space-y-3">
              {step.checklist.map((item) => (
                <label 
                  key={item.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F7F5F3]/50 transition-colors cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checklistProgress[item.id] || false}
                    onChange={() => handleChecklistToggle(item.id)}
                    className="mt-1 w-5 h-5 rounded border-2 border-[#FFB6C1]/40 text-[#FFB6C1] focus:ring-2 focus:ring-[#FFB6C1] focus:ring-offset-2 cursor-pointer"
                  />
                  <span className={`flex-1 ${checklistProgress[item.id] ? 'line-through text-[#6B6B6B]' : 'text-[#4A4A4A]'}`}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </InfoCard>
        </div>

        {/* Complete button */}
        <div className="flex justify-center mb-8">
          <SoftButton
            variant={isCompleted ? 'secondary' : 'primary'}
            onClick={handleToggleComplete}
            className="px-8"
          >
            {isCompleted ? 'Mark as Incomplete' : 'Mark Step Complete'}
          </SoftButton>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-[#FFE4E1]/30">
          {previousStep ? (
            <Link href={`/steps/${previousStep.slug}`}>
              <SoftButton variant="ghost">
                ← {previousStep.title}
              </SoftButton>
            </Link>
          ) : (
            <div />
          )}

          {nextStep ? (
            <Link href={`/steps/${nextStep.slug}`}>
              <SoftButton variant="ghost">
                {nextStep.title} →
              </SoftButton>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
