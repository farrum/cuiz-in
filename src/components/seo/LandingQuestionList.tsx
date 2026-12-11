import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import landingContent from '@/data/landingQuestions.json';

export interface LandingQuestion { q: string; a: string; e: string; t: string }
export interface LandingContent {
  title: string;
  description: string;
  listHeading: string;
  questions: LandingQuestion[];
  faq: { q: string; a: string }[];
}

export const getLandingContent = (slug: string): LandingContent | undefined =>
  (landingContent as unknown as Record<string, LandingContent>)[slug];

/** Hand-checked questions with visible answers, identical to the pre-built page content. */
const LandingQuestionList: React.FC<{ slug: string }> = ({ slug }) => {
  const content = getLandingContent(slug);
  if (!content) return null;

  return (
    <section className="mb-10" aria-labelledby={`${slug}-questions`}>
      <h2 id={`${slug}-questions`} className="text-2xl font-semibold mb-4">
        {content.listHeading}
      </h2>
      <ol className="space-y-3">
        {content.questions.map((item, i) => (
          <li key={item.q}>
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-2">
                  {i + 1}. {item.q}
                </h3>
                <p className="font-medium">
                  <span className="text-primary">Answer:</span> {item.a}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {item.e} <span className="text-xs">({item.t})</span>
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default LandingQuestionList;
