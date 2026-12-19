import { ReactNode } from 'react';
import { VoiceWorkflowArt } from './VoiceWorkflowArt';
import { CalendarArt } from './CalendarArt';
import s from './ProjectVisual.module.css';

const ARTWORK: Record<string, () => ReactNode> = {
  'voice-ai-platform': () => <VoiceWorkflowArt />,
  within: () => <CalendarArt />,
};

interface ProjectVisualProps {
  slug: string;
}

/**
 * Decorative artwork for a project card. Hidden from assistive technology:
 * the card's heading and description already convey the content.
 */
export function ProjectVisual({ slug }: ProjectVisualProps) {
  const render = ARTWORK[slug];
  return (
    <div className={s.frame} aria-hidden="true">
      {render?.()}
    </div>
  );
}
