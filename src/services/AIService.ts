const AIService = {
  async suggestTimetableAdjustments(state: any) {
    // Placeholder for AI integration.
    // Call remote LLM with prompt and state to receive suggestions.
    return { suggestions: [] };
  },
  async recommendPersonalSchedule(profile: any, tasks: any[]) {
    // Placeholder for personal schedule recommendations
    return { recommendations: [] };
  },
};

export default AIService;
import { Slide, QAItem, ConfidenceMetrics } from '../context/PresentationContext';
import { ANTHROPIC_API_KEY } from '../config';

const API_URL = 'https://api.anthropic.com/v1/messages';

const getAnthropicApiKey = (): string => {
  const key = (ANTHROPIC_API_KEY || '').trim();
  if (!key) {
    throw new Error(
      'Anthropic API key is not configured. Add your key to src/config.ts and restart the app.'
    );
  }
  return key;
};

const callClaude = async (prompt: string, systemPrompt?: string): Promise<string> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': getAnthropicApiKey(),
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-latest',
      max_tokens: 2048,
      system: systemPrompt || 'You are a professional presentation coach helping speakers deliver confident, impactful presentations.',
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error("Anthropic API Error Details:", errorBody);
    throw new Error(`API call failed: ${response.statusText} - ${errorBody}`);
  }

  const data = await response.json();
  // Fixed: Correctly accessing the first item of the content array
  return data.content?.[0]?.text || '';
};

export const generateSpeakerNotes = async (
  slideTitle: string,
  slideContent: string,
  slideNumber: number,
  totalSlides: number
): Promise<string> => {
  const prompt = `
Generate concise, professional speaker notes for this presentation slide:

Slide ${slideNumber} of ${totalSlides}
Title: ${slideTitle}
Content: ${slideContent}

Return speaker notes that:
- Are 3-5 sentences long
- Include transition cues to the next slide (if not last)
- Highlight key talking points
- Include a timing suggestion (e.g., "~2 minutes")
- Are conversational, not just reading the slide
`;

  return await callClaude(prompt, 'You are an expert presentation coach. Generate practical, conversational speaker notes that help presenters feel confident.');
};

export const generateAllSpeakerNotes = async (slides: Omit<Slide, 'speakerNotes'>[]): Promise<Slide[]> => {
  const slidesWithNotes: Slide[] = [];

  for (const slide of slides) {
    const notes = await generateSpeakerNotes(
      slide.title,
      slide.content,
      slide.slideNumber,
      slides.length
    );
    slidesWithNotes.push({ ...slide, speakerNotes: notes });
  }

  return slidesWithNotes;
};

export const generateQAItems = async (slides: Slide[]): Promise<QAItem[]> => {
  const presentationSummary = slides
    .map(s => `Slide ${s.slideNumber}: ${s.title}\n${s.content}`)
    .join('\n\n');

  const prompt = `
Based on this presentation content, generate 8 likely audience questions with ideal answers:

${presentationSummary}

Return a JSON array (no markdown, no backticks) with this exact structure:
[
  {
    "id": "q1",
    "question": "...",
    "answer": "...",
    "difficulty": "easy|medium|hard",
    "category": "clarification|challenge|deep-dive|practical"
  }
]

Generate 2-3 easy, 3-4 medium, and 1-2 hard questions. Make them realistic and thought-provoking.
`;

  const response = await callClaude(prompt, 'You are an audience member asking insightful questions. Return only valid JSON.');

  try {
    const cleaned = response.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned) as QAItem[];
  } catch {
    return getMockQAItems();
  }
};

export const analyzeConfidence = async (
  presentationDuration: number,
  targetDuration: number,
  slidesCount: number,
  notesUsed: boolean
): Promise<ConfidenceMetrics> => {
  const timingRatio = presentationDuration / targetDuration;
  const timingScore = timingRatio >= 0.9 && timingRatio <= 1.1 ? 95 :
    timingRatio >= 0.8 && timingRatio <= 1.2 ? 80 : 60;

  const prompt = `
Analyze a presentation performance and provide a confidence score:

- Slides presented: ${slidesCount}
- Target duration: ${Math.floor(targetDuration / 60)} minutes
- Actual duration: ${Math.floor(presentationDuration / 60)} minutes
- Used speaker notes: ${notesUsed}
- Timing score: ${timingScore}/100

Return JSON only (no markdown):
{
  "overall": <0-100>,
  "delivery": <0-100>,
  "content": <0-100>,
  "timing": ${timingScore},
  "feedback": ["positive feedback 1", "positive feedback 2", "positive feedback 3"],
  "suggestions": ["improvement tip 1", "improvement tip 2", "improvement tip 3"]
}
`;

  const response = await callClaude(prompt, 'You are a professional presentation coach. Analyze performance and give constructive, encouraging feedback. Return only valid JSON.');

  try {
    const cleaned = response.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned) as ConfidenceMetrics;
  } catch {
    return getMockConfidenceMetrics(timingScore);
  }
};

// ─── Mock Data Fallbacks ──────────────────────────────────────────────────────

export const getMockSlides = (): Omit<Slide, 'speakerNotes'>[] => [
  { id: 's1', slideNumber: 1, title: 'Introduction', content: 'Welcome to our quarterly business review. Today we\'ll cover performance metrics, key achievements, and upcoming roadmap.' },
  { id: 's2', slideNumber: 2, title: 'Q3 Performance', content: 'Revenue grew 23% YoY. Customer acquisition up 18%. NPS score reached 72, highest in company history.' },
  { id: 's3', slideNumber: 3, title: 'Key Achievements', content: 'Launched 3 new product features. Expanded to 2 new markets. Reduced churn by 12%.' },
  { id: 's4', slideNumber: 4, title: 'Challenges & Learnings', content: 'Supply chain disruptions impacted Q3. Addressed through diversified vendor strategy. Learned the importance of buffer inventory.' },
  { id: 's5', slideNumber: 5, title: 'Q4 Roadmap', content: 'Focus on enterprise segment. Launch AI-powered features. Target 30% revenue growth.' },
];

const getMockQAItems = (): QAItem[] => [
  { id: 'q1', question: 'How do you plan to sustain this growth rate?', answer: 'We\'re investing in automation and enterprise partnerships to scale efficiently while maintaining quality.', difficulty: 'medium', category: 'challenge' },
  { id: 'q2', question: 'What was the biggest surprise in Q3?', answer: 'The NPS spike to 72 was unexpected — it validated our customer success investments from Q2.', difficulty: 'easy', category: 'clarification' },
  { id: 'q3', question: 'How are you addressing the supply chain issue long-term?', answer: 'We\'ve diversified to 5 vendors per category and now maintain 6-week buffer inventory.', difficulty: 'medium', category: 'practical' },
  { id: 'q4', question: 'What\'s the timeline for the AI features?', answer: 'Beta in November, GA release in January. We\'re prioritizing three core use cases first.', difficulty: 'easy', category: 'clarification' },
  { id: 'q5', question: 'How does your NPS compare to industry benchmarks?', answer: 'Industry average is 45. At 72, we\'re in the top 10% — it\'s a key competitive differentiator.', difficulty: 'medium', category: 'deep-dive' },
  { id: 'q6', question: 'What\'s your enterprise sales strategy?', answer: 'Land-and-expand model: start with one team, prove ROI, then expand. Average enterprise deal takes 60 days.', difficulty: 'hard', category: 'deep-dive' },
];

const getMockConfidenceMetrics = (timingScore: number): ConfidenceMetrics => ({
  overall: Math.round((85 + timingScore + 80) / 3),
  delivery: 82,
  content: 88,
  timing: timingScore,
  feedback: [
    'Great structure — your slides tell a clear story',
    'Content is well-researched and data-driven',
    'Good use of speaker notes to stay on track',
  ],
  suggestions: [
    'Practice transitions between slides to sound more natural',
    'Try to make more eye contact by memorizing key stats',
    'Add a stronger call-to-action at the end',
  ],
});
