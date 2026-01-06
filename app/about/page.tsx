import InfoCard from '@/components/InfoCard';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] to-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#4A4A4A]">
            About This Project
          </h1>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            A thoughtful approach to personal growth and meaningful relationships
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <InfoCard title="What is this?">
            <p className="mb-3">
              This is a personal journey tracker designed to help you grow as a person while building the foundation for a meaningful relationship. It's not about "winning" someone over—it's about becoming someone worthy of a healthy, mutual partnership.
            </p>
            <p>
              Each step is grounded in research from relationship psychology, emotional intelligence, and communication studies. This isn't manipulation or a "strategy"—it's genuine self-improvement.
            </p>
          </InfoCard>

          <InfoCard title="Core Principles">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#FFB6C1] mt-1">•</span>
                <div>
                  <strong className="text-[#4A4A4A]">No Entitlement:</strong> No one owes you their affection, time, or attention. This journey is about becoming better, not expecting a specific outcome.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFB6C1] mt-1">•</span>
                <div>
                  <strong className="text-[#4A4A4A]">Respect & Consent:</strong> Every step emphasizes respecting boundaries, honoring decisions, and never pressuring or manipulating.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFB6C1] mt-1">•</span>
                <div>
                  <strong className="text-[#4A4A4A]">Self-Growth First:</strong> The primary goal is your own emotional maturity and stability, regardless of relationship outcomes.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFB6C1] mt-1">•</span>
                <div>
                  <strong className="text-[#4A4A4A]">Emotional Intelligence:</strong> Building self-awareness, empathy, and healthy communication skills that benefit all relationships.
                </div>
              </li>
            </ul>
          </InfoCard>

          <InfoCard title="What This Is NOT">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="text-[#6B6B6B]">✗</span>
                <span>A manipulation tactic or "pickup" strategy</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#6B6B6B]">✗</span>
                <span>A guarantee of romantic success</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#6B6B6B]">✗</span>
                <span>About changing yourself to fit someone else's expectations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#6B6B6B]">✗</span>
                <span>Entitled, creepy, or disrespectful in any way</span>
              </li>
            </ul>
          </InfoCard>

          <InfoCard title="Research Foundation">
            <p className="mb-3">
              This journey draws from established research and frameworks:
            </p>
            <ul className="space-y-2 text-sm">
              <li>• <strong>Attachment Theory</strong> - Understanding secure vs. insecure attachment patterns</li>
              <li>• <strong>Dr. John Gottman's Research</strong> - Decades of relationship science and what makes partnerships thrive</li>
              <li>• <strong>Emotional Intelligence (Daniel Goleman)</strong> - Self-awareness and emotional regulation</li>
              <li>• <strong>Nonviolent Communication (Marshall Rosenberg)</strong> - Compassionate, clear communication</li>
              <li>• <strong>Emotionally Focused Therapy (Dr. Sue Johnson)</strong> - Understanding emotional needs in relationships</li>
              <li>• <strong>Vulnerability Research (Dr. Brené Brown)</strong> - The courage to be authentic and seen</li>
            </ul>
          </InfoCard>

          <InfoCard title="The Goal">
            <p>
              The ultimate goal is to become emotionally healthy, self-aware, and capable of building genuine connections—whether that's with a specific person or in your relationships generally. Success isn't measured by whether someone reciprocates your feelings, but by who you become in the process.
            </p>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}
