import { JourneyStep } from './types';

export const journeySteps: JourneyStep[] = [
  {
    id: 1,
    slug: 'self-improvement',
    title: 'Self-Improvement & Stability',
    shortDescription: 'Building a foundation of personal growth and emotional stability',
    fullDescription: 'Before embarking on any meaningful relationship journey, it\'s essential to cultivate a strong sense of self. This phase focuses on developing emotional stability, pursuing personal goals, and becoming the best version of yourself—not for anyone else, but for you.',
    whyItMatters: 'Healthy relationships are built between two whole people, not two halves seeking completion. When you\'re emotionally stable and continuously growing, you bring genuine value to any relationship while maintaining your own identity and happiness.',
    researchBasis: 'Research in attachment theory shows that secure attachment styles—characterized by emotional stability and self-awareness—lead to healthier, more satisfying relationships. Studies by Dr. John Gottman demonstrate that individuals who maintain their own interests and personal growth create more resilient partnerships.',
    checklist: [
      { id: 'si-1', text: 'Establish a consistent self-care routine (exercise, sleep, nutrition)', completed: false },
      { id: 'si-2', text: 'Pursue at least one personal passion or hobby regularly', completed: false },
      { id: 'si-3', text: 'Work on emotional regulation (journaling, meditation, therapy)', completed: false },
      { id: 'si-4', text: 'Set and work toward personal goals unrelated to relationships', completed: false },
      { id: 'si-5', text: 'Build financial stability and independence', completed: false },
    ],
  },
  {
    id: 2,
    slug: 'emotional-awareness',
    title: 'Emotional Awareness',
    shortDescription: 'Understanding and managing your own emotions',
    fullDescription: 'Emotional awareness is the ability to recognize, understand, and appropriately express your feelings. This phase involves developing emotional intelligence—knowing what you feel, why you feel it, and how to communicate it constructively.',
    whyItMatters: 'You cannot build emotional intimacy with someone else if you don\'t understand your own emotional landscape. Emotional awareness prevents projection, reduces conflict, and enables authentic connection.',
    researchBasis: 'Daniel Goleman\'s research on emotional intelligence shows that self-awareness is the foundation of all other emotional competencies. Studies indicate that individuals with higher emotional intelligence experience more satisfying relationships and better conflict resolution.',
    checklist: [
      { id: 'ea-1', text: 'Practice identifying and naming your emotions daily', completed: false },
      { id: 'ea-2', text: 'Understand your emotional triggers and patterns', completed: false },
      { id: 'ea-3', text: 'Learn to sit with uncomfortable emotions without reacting', completed: false },
      { id: 'ea-4', text: 'Develop healthy coping mechanisms for stress and anxiety', completed: false },
      { id: 'ea-5', text: 'Recognize the difference between feelings and facts', completed: false },
    ],
  },
  {
    id: 3,
    slug: 'communication-skills',
    title: 'Communication Skills',
    shortDescription: 'Learning to express yourself clearly and listen deeply',
    fullDescription: 'Effective communication is the cornerstone of any meaningful relationship. This phase focuses on developing both expressive skills (saying what you mean clearly and kindly) and receptive skills (truly listening and understanding others).',
    whyItMatters: 'Most relationship conflicts stem from miscommunication or lack of communication. Strong communication skills prevent misunderstandings, build trust, and create a safe space for vulnerability and growth.',
    researchBasis: 'Dr. Marshall Rosenberg\'s Nonviolent Communication framework demonstrates that compassionate, clear communication significantly improves relationship quality. Research shows that active listening and "I" statements reduce defensiveness and increase understanding.',
    checklist: [
      { id: 'cs-1', text: 'Practice active listening without planning your response', completed: false },
      { id: 'cs-2', text: 'Use "I feel" statements instead of "You make me feel"', completed: false },
      { id: 'cs-3', text: 'Ask clarifying questions before making assumptions', completed: false },
      { id: 'cs-4', text: 'Learn to express needs and boundaries clearly', completed: false },
      { id: 'cs-5', text: 'Practice giving and receiving feedback gracefully', completed: false },
    ],
  },
  {
    id: 4,
    slug: 'genuine-friendship',
    title: 'Genuine Friendship',
    shortDescription: 'Building authentic connection without expectations',
    fullDescription: 'This phase is about developing a real, authentic friendship—getting to know her as a person, not as a romantic prospect. Focus on shared interests, genuine conversations, and mutual respect without any agenda or timeline.',
    whyItMatters: 'The strongest romantic relationships are built on a foundation of genuine friendship. When you approach someone with authentic interest in who they are rather than what they can give you, you create space for real connection to develop naturally.',
    researchBasis: 'Research by Dr. Helen Fisher shows that friendship is one of the three core systems of romantic love. Long-term relationship studies consistently find that couples who maintain friendship alongside romance report higher satisfaction and longevity.',
    checklist: [
      { id: 'gf-1', text: 'Spend time together in low-pressure, casual settings', completed: false },
      { id: 'gf-2', text: 'Show genuine interest in her thoughts, dreams, and experiences', completed: false },
      { id: 'gf-3', text: 'Share your own authentic self without performing or impressing', completed: false },
      { id: 'gf-4', text: 'Respect her boundaries and personal space completely', completed: false },
      { id: 'gf-5', text: 'Be a reliable, supportive friend with no strings attached', completed: false },
    ],
  },
  {
    id: 5,
    slug: 'understanding-her-world',
    title: 'Understanding Her World',
    shortDescription: 'Learning about her values, dreams, and perspective',
    fullDescription: 'This phase involves genuinely seeking to understand her unique perspective, values, goals, and experiences. It\'s about curiosity and empathy—learning to see the world through her eyes without judgment or agenda.',
    whyItMatters: 'True intimacy requires understanding. When you take time to genuinely understand someone\'s inner world, you demonstrate respect and create the foundation for deep emotional connection.',
    researchBasis: 'Dr. Sue Johnson\'s Emotionally Focused Therapy emphasizes that understanding your partner\'s emotional world is essential for secure attachment. Studies show that perceived understanding is one of the strongest predictors of relationship satisfaction.',
    checklist: [
      { id: 'uw-1', text: 'Ask thoughtful questions about her values and beliefs', completed: false },
      { id: 'uw-2', text: 'Listen to understand her goals and aspirations', completed: false },
      { id: 'uw-3', text: 'Learn about her background and formative experiences', completed: false },
      { id: 'uw-4', text: 'Observe and respect her communication style and preferences', completed: false },
      { id: 'uw-5', text: 'Acknowledge and validate her feelings and perspectives', completed: false },
    ],
  },
  {
    id: 6,
    slug: 'trust-consistency',
    title: 'Trust & Consistency',
    shortDescription: 'Demonstrating reliability through actions over time',
    fullDescription: 'Trust isn\'t built through grand gestures—it\'s built through consistent, reliable behavior over time. This phase focuses on being dependable, keeping your word, and showing up consistently in small and large ways.',
    whyItMatters: 'Trust is the foundation of any healthy relationship. Without it, intimacy cannot develop. Consistency demonstrates that you\'re safe, reliable, and worthy of vulnerability.',
    researchBasis: 'Dr. Brené Brown\'s research on vulnerability shows that trust is built in small moments over time, not grand gestures. The "BRAVING" inventory (Boundaries, Reliability, Accountability, Vault, Integrity, Non-judgment, Generosity) outlines the key components of trustworthiness.',
    checklist: [
      { id: 'tc-1', text: 'Follow through on commitments, no matter how small', completed: false },
      { id: 'tc-2', text: 'Be honest and transparent in your communication', completed: false },
      { id: 'tc-3', text: 'Show up consistently, not just when it\'s convenient', completed: false },
      { id: 'tc-4', text: 'Respect confidences and maintain appropriate boundaries', completed: false },
      { id: 'tc-5', text: 'Admit mistakes and take accountability when you mess up', completed: false },
    ],
  },
  {
    id: 7,
    slug: 'honest-expression',
    title: 'Honest Expression',
    shortDescription: 'Sharing your feelings with courage and respect',
    fullDescription: 'When the time feels right and you\'ve built a foundation of friendship and trust, this phase is about honestly expressing your feelings. This requires courage, vulnerability, and complete respect for her response—whatever it may be.',
    whyItMatters: 'Authentic relationships require honesty. Expressing your feelings gives both of you clarity and the opportunity to make informed decisions about the relationship. It honors both your truth and her agency.',
    researchBasis: 'Research on vulnerability by Dr. Brené Brown shows that authentic connection requires the courage to be seen. Studies on relationship initiation indicate that clear, respectful communication of romantic interest leads to better outcomes than ambiguity or manipulation.',
    checklist: [
      { id: 'he-1', text: 'Choose an appropriate time and setting for the conversation', completed: false },
      { id: 'he-2', text: 'Express your feelings clearly and honestly', completed: false },
      { id: 'he-3', text: 'Avoid pressure, ultimatums, or expectations', completed: false },
      { id: 'he-4', text: 'Make it clear that her feelings and decision are completely valid', completed: false },
      { id: 'he-5', text: 'Prepare yourself emotionally for any response', completed: false },
    ],
  },
  {
    id: 8,
    slug: 'respecting-decision',
    title: 'Respecting Her Decision',
    shortDescription: 'Honoring her response with grace and maturity',
    fullDescription: 'This phase is about receiving her response—whatever it is—with grace, respect, and emotional maturity. Whether she reciprocates your feelings or not, how you respond demonstrates your character and respect for her autonomy.',
    whyItMatters: 'How you handle her decision reveals whether your feelings were truly about her or about your ego. Respecting her choice, regardless of the outcome, honors her agency and maintains your integrity.',
    researchBasis: 'Consent research emphasizes that "no" is a complete sentence and must be respected without pressure or manipulation. Psychological studies show that accepting rejection with grace preserves self-respect and allows for healthy closure or continued friendship if both parties desire it.',
    checklist: [
      { id: 'rd-1', text: 'Listen to her response fully without interrupting or defending', completed: false },
      { id: 'rd-2', text: 'Accept her decision completely, whatever it is', completed: false },
      { id: 'rd-3', text: 'Do not pressure, guilt, or try to change her mind', completed: false },
      { id: 'rd-4', text: 'Give her space if she needs it', completed: false },
      { id: 'rd-5', text: 'Process your emotions privately with support from friends or therapy', completed: false },
    ],
  },
  {
    id: 9,
    slug: 'mutual-growth',
    title: 'Mutual Growth',
    shortDescription: 'Growing together while maintaining individuality',
    fullDescription: 'If she reciprocates your feelings and you both choose to pursue a relationship, this phase is about growing together while maintaining your individual identities. It\'s about building a partnership based on mutual respect, support, and continuous growth.',
    whyItMatters: 'Healthy relationships aren\'t about losing yourself in another person—they\'re about two whole individuals choosing to grow together. Maintaining your own identity while building something together creates a sustainable, fulfilling partnership.',
    researchBasis: 'Dr. John Gottman\'s research on successful long-term relationships shows that couples who maintain individual interests while building shared meaning have the highest relationship satisfaction. The concept of "differentiation" in couples therapy emphasizes maintaining a solid sense of self within the relationship.',
    checklist: [
      { id: 'mg-1', text: 'Continue pursuing your individual goals and interests', completed: false },
      { id: 'mg-2', text: 'Build shared experiences and create new traditions together', completed: false },
      { id: 'mg-3', text: 'Communicate openly about needs, boundaries, and expectations', completed: false },
      { id: 'mg-4', text: 'Support each other\'s growth without trying to change each other', completed: false },
      { id: 'mg-5', text: 'Regularly check in on the health and direction of the relationship', completed: false },
    ],
  },
];

export function getStepBySlug(slug: string): JourneyStep | undefined {
  return journeySteps.find(step => step.slug === slug);
}

export function getStepById(id: number): JourneyStep | undefined {
  return journeySteps.find(step => step.id === id);
}

export function getNextStep(currentId: number): JourneyStep | undefined {
  return journeySteps.find(step => step.id === currentId + 1);
}

export function getPreviousStep(currentId: number): JourneyStep | undefined {
  return journeySteps.find(step => step.id === currentId - 1);
}
