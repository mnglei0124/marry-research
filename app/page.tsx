import Link from 'next/link';
import SoftButton from '@/components/SoftButton';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F0] via-[#FFE4E1]/30 to-[#E6E6FA]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-[#4A4A4A] leading-tight">
              A Gentle Plan,
              <br />
              <span className="text-[#FFB6C1]">One Step at a Time</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed">
              A thoughtful journey of self-improvement, emotional growth, and building meaningful connections—rooted in research, respect, and genuine intention.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <Link href="/journey">
                <SoftButton variant="primary" className="text-lg px-8 py-4">
                  Start the Journey
                </SoftButton>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FFC1CC]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#E6E6FA]/20 rounded-full blur-3xl" />
      </section>

      {/* Introduction Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#4A4A4A] text-center">
              What is this journey about?
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-[#F7F5F3] rounded-xl p-6 space-y-3">
                <h3 className="text-xl font-display font-semibold text-[#4A4A4A]">
                  Self-Growth First
                </h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  Before building a meaningful relationship, we focus on becoming emotionally stable, self-aware, and genuinely content with ourselves.
                </p>
              </div>

              <div className="bg-[#F7F5F3] rounded-xl p-6 space-y-3">
                <h3 className="text-xl font-display font-semibold text-[#4A4A4A]">
                  Research-Based
                </h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  Every step is grounded in relationship psychology, emotional intelligence research, and proven communication principles.
                </p>
              </div>

              <div className="bg-[#F7F5F3] rounded-xl p-6 space-y-3">
                <h3 className="text-xl font-display font-semibold text-[#4A4A4A]">
                  Respectful & Genuine
                </h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  This journey emphasizes consent, respect, and authentic connection—never manipulation or entitlement.
                </p>
              </div>

              <div className="bg-[#F7F5F3] rounded-xl p-6 space-y-3">
                <h3 className="text-xl font-display font-semibold text-[#4A4A4A]">
                  No Expectations
                </h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  The goal is personal growth and becoming someone worthy of a healthy relationship, regardless of the outcome.
                </p>
              </div>
            </div>

            <div className="text-center pt-8">
              <Link href="/about">
                <SoftButton variant="secondary">
                  Learn More About This Project
                </SoftButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
