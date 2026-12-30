import type { ReactNode } from 'react';
import { Columns, Cta, Head, Hero, Section, Split, type Column } from './ui';

type Props = { crumb: string; title: string; lead: string; image: string; problems: Column[]; stepsTitle: string; steps: Column[]; featureTitle: string; featureCopy: string; checks: string[]; media: ReactNode };

/** Shared layout for the three audience pages. */
export function SolutionPage({ crumb, title, lead, image, problems, stepsTitle, steps, featureTitle, featureCopy, checks, media }: Props) {
  return (
    <main className="m-main">
      <Hero crumb={crumb} title={title} lead={lead} image={image} primary={{ label: 'Book a demo', href: '/contact' }} secondary={{ label: 'View live demo', href: '/customer-demo' }} />
      <Section><Head title="What gets in the way" /><Columns cols={3} items={problems} /></Section>
      <Section tone="paper"><Split title={featureTitle} copy={<p>{featureCopy}</p>} checks={checks} media={media} /></Section>
      <Section tone="dark"><Head title={stepsTitle} /><Columns items={steps.map((step, i) => ({ ...step, number: `0${i + 1}` }))} /></Section>
      <Cta />
    </main>
  );
}
