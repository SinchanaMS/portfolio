import { ReactNode } from 'react';
import d from './diagrams.module.css';

interface FigureProps {
  /** Figure number, assigned in reading order by the page. */
  number: number;
  caption: ReactNode;
  children: ReactNode;
  /** Compact figures drop the dotted canvas and use tighter padding. */
  compact?: boolean;
  className?: string;
}

export function Figure({ number, caption, children, compact, className }: FigureProps) {
  const classes = [d.figure, compact ? d.compact : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={classes}>
      <div className={d.canvas}>{children}</div>
      <figcaption className={d.caption}>
        <span className={d.figNum}>Fig. {String(number).padStart(2, '0')}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
