import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScrollReveal } from '../../components/animations';
import {
  Figure,
  WorkflowComparison,
  ConfigStructure,
  TestingEvolution,
  RealtimeDataFlow,
  VersioningLifecycle,
  StateEvolution,
} from '../../components/diagrams';
import styles from './CaseStudy.module.css';
import p from './VoiceAIPlatform.module.css';

function SectionHead({ index, id, children }: { index?: string; id: string; children: ReactNode }) {
  return (
    <div className={p.sectionHead}>
      {index && (
        <span className={p.sectionIndex} aria-hidden="true">
          {index}
        </span>
      )}
      <h2 id={id} className={p.sectionTitle}>
        {children}
      </h2>
    </div>
  );
}

function Reveal({ children }: { children: ReactNode }) {
  return (
    <ScrollReveal direction="up" duration={0.7}>
      {children}
    </ScrollReveal>
  );
}

export function VoiceAIPlatformPage() {
  return (
    <MotionConfig reducedMotion="user">
      <article className={p.article}>
        {/* ---------- Hero ---------- */}
        <header className={p.hero}>
          <Link to="/#work" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 12L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            All projects
          </Link>

          <p className={p.eyebrow}>Professional work · Arrowhead AI</p>
          <h1 className={p.title}>Building a Voice AI Configuration &amp; Testing Platform</h1>
          <p className={p.lede}>
            An internal platform that prompt engineers at Arrowhead AI used to configure, test and
            manage voice AI workflows. As the sole frontend engineer, I built the application from
            scratch, bringing configuration, testing and version management into one workflow.
          </p>

          <dl className={p.meta}>
            <div>
              <dt>Role</dt>
              <dd>Founding Engineer · Sole Frontend Engineer</dd>
            </div>
            <div>
              <dt>Context</dt>
              <dd>Internal product, built from zero</dd>
            </div>
            <div>
              <dt>Scale</dt>
              <dd>10+ prompt engineers · 60–80 live campaigns</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>React, TypeScript, Zustand, React Query, WebRTC, SSE</dd>
            </div>
          </dl>
        </header>

        {/* ---------- 01 Problem ---------- */}
        <section className={p.section} aria-labelledby="problem">
          <div className={p.prose}>
            <SectionHead index="01" id="problem">
              The problem
            </SectionHead>
            <p>
              Configuring and testing voice AI workflows relied on separate tools. As workflows
              became more complex, managing changes and validating behaviour became increasingly
              cumbersome.
            </p>
          </div>

          <Reveal>
            <Figure number={1} caption="A fragmented process became one workflow.">
              <WorkflowComparison />
            </Figure>
          </Reveal>
        </section>

        {/* ---------- 02 Configuration editor ---------- */}
        <section className={`${p.section} ${p.split}`} aria-labelledby="editor">
          <div className={p.prose}>
            <SectionHead index="02" id="editor">
              A structured configuration editor
            </SectionHead>
            <p>
              I built a structured configuration experience that let prompt engineers create and
              manage voice AI workflows through a dedicated interface. The configuration format
              already existed. My work was the experience around it.
            </p>
            <p>
              The challenge was presenting a large, nested configuration as focused sections that
              people could work through one concept at a time.
            </p>
          </div>

          <Reveal>
            <Figure number={2} caption="Conceptual only: one complex configuration, organised into focused sections.">
              <ConfigStructure />
            </Figure>
          </Reveal>
        </section>

        {/* ---------- 03 Real-time voice testing ---------- */}
        <section className={p.band} aria-labelledby="voice">
          <div className={p.bandInner}>
            <div className={p.prose}>
              <SectionHead index="03" id="voice">
                Real-time voice testing
              </SectionHead>
              <p>
                Text-based testing couldn’t show how an agent actually sounds, and testing over
                phone calls slowed down the feedback loop.
              </p>
            </div>

            <Reveal>
              <Figure number={3} caption="Each step closed the gap left by the one before.">
                <TestingEvolution />
              </Figure>
            </Reveal>

            <div className={p.prose}>
              <p>
                I developed a browser-based voice testing experience using WebRTC, enabling direct
                interaction with the agent alongside live transcripts and event activity.
              </p>
              <p>
                I owned the frontend: the call experience, its connection states, the live
                transcript and the event activity view.
              </p>
            </div>

            <Reveal>
              <Figure
                number={4}
                caption="One live session, two views: a transcript to follow the conversation and event activity to investigate behaviour."
              >
                <RealtimeDataFlow />
              </Figure>
            </Reveal>
          </div>
        </section>

        {/* ---------- 04 Versioning ---------- */}
        <section className={p.section} aria-labelledby="versioning">
          <div className={p.prose}>
            <SectionHead index="04" id="versioning">
              Versioning and safer changes
            </SectionHead>
            <p>
              I implemented the frontend for comparing configurations, reviewing changes, managing
              versions and promoting a version when it was ready. The comparison data came from
              existing services. I built the review experience on top of them.
            </p>
            <p>
              I also added safeguards against accidental or conflicting changes: unsaved work
              isn’t silently lost, and conflicting saves are handled rather than slipping through.
            </p>
          </div>

          <Reveal>
            <Figure number={5} caption="The two safeguards sit beside the lifecycle, not inside it.">
              <VersioningLifecycle />
            </Figure>
          </Reveal>
        </section>

        {/* ---------- 05 Engineering decisions ---------- */}
        <section className={p.section} aria-labelledby="decisions">
          <div className={p.stack}>
            <div className={p.prose}>
              <SectionHead index="05" id="decisions">
                Engineering decisions
              </SectionHead>
              <h3 className={p.subTitle}>Separating server state from client state</h3>
              <p>
                At first Zustand managed everything, server data included. That was reasonable
                while the application was small. As it grew, the result was duplicate API calls,
                duplicated data, no caching and more and more synchronisation code.
              </p>
              <p>
                I introduced React Query for server state and kept Zustand for client state. There
                was no automated test suite, so I migrated incrementally and checked each step by
                hand.
              </p>
            </div>

            <Reveal>
              <Figure number={6} caption="Each kind of state got its own owner.">
                <StateEvolution />
              </Figure>
            </Reveal>

            <div className={p.prose}>
              <p>
                I also built region-aware behaviour into the application, integrated role-based
                permissions on the frontend, and ran periodic code audits with dedicated
                refactoring time to keep the codebase maintainable.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 06 Platform scale ---------- */}
        <section className={p.scaleBand} aria-labelledby="scale">
          <div className={p.scaleInner}>
            <div>
              <SectionHead index="06" id="scale">
                Platform scale
              </SectionHead>
              <p className={p.scaleNote}>
                These figures reflect the operational context in which the platform was used,
                rather than outcomes attributable solely to the frontend application.
              </p>
            </div>

            <dl className={p.scaleStats}>
              <div className={p.scaleStat}>
                <dt>prompt engineers supported by the platform</dt>
                <dd>10+</dd>
              </div>
              <div className={p.scaleStat}>
                <dt>live campaigns managed using the platform</dt>
                <dd>60–80</dd>
              </div>
            </dl>
          </div>
        </section>

        <nav className={p.projectNav} aria-label="More projects">
          <Link to="/work/advanced-data-table" className={p.nextLink}>
            <span className={p.nextText}>
              <span className={p.nextLabel}>Next project</span>
              <span className={p.nextTitle}>Advanced React DataTable</span>
            </span>
            <span className={p.nextArrow} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 10h12M11 5l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </nav>
      </article>
    </MotionConfig>
  );
}
