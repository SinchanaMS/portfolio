import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScrollReveal } from '../../components/animations';
import {
  Figure,
  WithinArchitecture,
  CycleConfidence,
  SymptomStates,
  RecommendationPipeline,
} from '../../components/diagrams';
import styles from './CaseStudy.module.css';
import p from './VoiceAIPlatform.module.css';
import w from './Within.module.css';

const prose = `${p.prose} ${w.prose}`;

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

function TechNotes({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className={w.notes}>
      <summary>Technical notes: {title}</summary>
      <div className={w.notesBody}>{children}</div>
    </details>
  );
}

type ExperienceStatus = 'built' | 'partly' | 'future';

const STATUS_LABEL: Record<ExperienceStatus, string> = {
  built: 'Built',
  partly: 'Partly built',
  future: 'Future direction',
};

const EXPERIENCE: { title: string; body: string; status: ExperienceStatus; notYet?: string }[] = [
  {
    title: 'Understand what’s happening',
    body: 'Your cycle day, estimated phase and how confident that estimate is, alongside what you logged today.',
    status: 'partly',
    notYet: 'Guidance on what each phase may bring',
  },
  {
    title: 'Know what might help today',
    body: 'Up to five practical suggestions, including food-related ones, each with a “Why this?” explanation.',
    status: 'built',
    notYet: 'Personalised meal suggestions (in progress)',
  },
  {
    title: 'Plan around how you feel',
    body: 'Planning suggestions, such as matching tasks to your energy.',
    status: 'partly',
    notYet: 'Your next expected period and what may come with it',
  },
  {
    title: 'Reflect over time',
    body: 'How symptoms and wellbeing change across cycles, alongside the changes you’ve tried.',
    status: 'future',
  },
];

const PROGRESS: { stage: string; kind: string; items: string }[] = [
  {
    stage: 'Built',
    kind: w.stageBuilt,
    items: 'Cycle tracking, daily check-ins, Today and explainable suggestions.',
  },
  {
    stage: 'In progress',
    kind: w.stageProgress,
    items: 'Personalised meal suggestions and food preferences.',
  },
  {
    stage: 'Next',
    kind: w.stageNext,
    items: 'Longitudinal insights, forward-looking guidance, offline support and data portability.',
  },
];

export function WithinPage() {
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

          <p className={p.eyebrow}>
            Independent project
            <span className={w.statusPill}>In development</span>
          </p>
          <h1 className={p.title}>Within — Making cycle context useful in everyday life</h1>
          <p className={p.lede}>
            Your cycle can influence how you feel, but knowing your phase is only part of the
            picture. What you’re experiencing today matters too. Within brings cycle tracking and
            daily check-ins together to offer practical suggestions for symptoms, food, activity
            and rest, and over time it’s meant to help you notice what’s changing. I’m designing
            and building it independently.
          </p>

          <dl className={p.meta}>
            <div>
              <dt>Role</dt>
              <dd>Product &amp; engineering · Independent</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>In development · no public release</dd>
            </div>
            <div>
              <dt>Data</dt>
              <dd>On the device · no accounts, no backend</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>React, TypeScript, Vite, Dexie (IndexedDB), Vitest</dd>
            </div>
          </dl>
        </header>

        {/* ---------- 01 The idea ---------- */}
        <section className={p.section} aria-labelledby="idea">
          <div className={prose}>
            <SectionHead index="01" id="idea">
              The idea
            </SectionHead>
            <p>
              Knowing your cycle phase gives you some context. But it doesn’t tell the whole story
              of how you’re feeling today. You might have slept badly, have cramps and still need
              to get through a full workday.
            </p>
            <p>
              Within is built around both halves of that picture: what your cycle suggests, and
              what you’re actually feeling. A short daily check-in sits alongside your cycle
              history, and together they shape a handful of practical suggestions for the day. The
              longer-term aim is reflection: seeing how symptoms and energy change across cycles,
              and whether the things you’ve been trying line up with feeling better.
            </p>
          </div>
        </section>

        {/* ---------- 02 The experience ---------- */}
        <section className={p.section} aria-labelledby="experience">
          <div className={prose}>
            <SectionHead index="02" id="experience">
              The experience
            </SectionHead>
          </div>
          <ul className={w.experience}>
            {EXPERIENCE.map((e) => (
              <li key={e.title} className={w.expCard}>
                <span className={`${w.status} ${w[e.status]}`}>{STATUS_LABEL[e.status]}</span>
                <h3 className={w.expTitle}>{e.title}</h3>
                <p className={w.expBody}>{e.body}</p>
                {e.notYet && (
                  <p className={w.expNotYet}>
                    <span>Not yet</span>
                    {e.notYet}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- 03 The engineering challenge ---------- */}
        <section className={p.section} aria-labelledby="challenge">
          <div className={prose}>
            <SectionHead index="03" id="challenge">
              The engineering challenge
            </SectionHead>
            <p>
              Every part of that experience depends on information that’s incomplete. Someone
              might have logged two periods or ten. They might check in daily, skip a week, or
              record their energy and nothing else. Cycles vary, and a phase is always an estimate.
            </p>
            <p>
              So the hardest question wasn’t what to recommend. It was how to make suggestions
              useful without claiming more than the data supports. That shaped four decisions:
              where the data lives, how estimates are labelled, how gaps in a check-in are recorded
              and how suggestions are chosen.
            </p>
          </div>
        </section>

        {/* ---------- 04 Architecture ---------- */}
        <section className={p.section} aria-labelledby="architecture">
          <div className={p.stack}>
            <div className={prose}>
              <SectionHead index="04" id="architecture">
                One source of truth, on the device
              </SectionHead>
              <p>
                Within has no accounts and no server. Everything is stored in the browser’s
                IndexedDB database, through a library called Dexie. That made one decision simple:
                the database <em>is</em> the app’s state. There’s no global store keeping a second
                copy that could drift out of date.
              </p>
              <p>
                Screens read data through Dexie’s <code>useLiveQuery</code> hook, which re-runs its
                query whenever the data it depends on changes. When someone saves a check-in,
                nothing has to tell Today to refresh. The new record arrives and the suggestions
                are recalculated from it.
              </p>
              <p>
                Cycle calculations, validation and recommendation matching live in a separate
                TypeScript domain layer. These functions don’t depend on React or the database, so
                their behaviour can be tested independently. The repositories that write to the
                database run these rules before saving periods, settings and check-ins, so the
                rules hold no matter which screen saves the data.
              </p>
            </div>

            <Reveal>
              <Figure
                number={1}
                caption="What happens when you save a check-in. Each step sits in the part of the code responsible for it."
              >
                <WithinArchitecture />
              </Figure>
            </Reveal>

            <div className={prose}>
              <TechNotes title="storage">
                <ul>
                  <li>
                    A unique index on the date allows one check-in per day. Saving writes the
                    complete record with <code>put()</code> inside a transaction, because Dexie’s{' '}
                    <code>update()</code> merges fields and would leave a cleared value behind.
                  </li>
                  <li>
                    The cycle start date and average cycle length are calculated from period
                    records each time, never stored, so nothing stored can go stale.
                  </li>
                  <li>
                    Domain functions receive today’s date as an argument instead of reading the
                    clock, so a test can pin any date.
                  </li>
                </ul>
              </TechNotes>
            </div>
          </div>
        </section>

        {/* ---------- 05 Estimates ---------- */}
        <section className={p.section} aria-labelledby="estimates">
          <div className={p.stack}>
            <div className={prose}>
              <SectionHead index="05" id="estimates">
                Estimates that admit what they don’t know
              </SectionHead>
              <p>
                Imagine someone has logged four periods, 24, 32 and 28 days apart. Can the app tell
                them where they are in their cycle? And if it can, how sure should it sound?
              </p>
              <p>
                Within treats these as two separate questions. The first is whether there’s enough
                to estimate at all. A cycle length the person enters takes precedence. If it falls
                outside the 14–60 days the app predicts for, it’s still saved (it may well be
                accurate), but predictions are switched off rather than quietly replaced with a
                calculated number. Without one, the app calculates a length from the gaps between
                logged periods. If neither works, Today simply doesn’t show a phase. There’s no
                fallback to a 28-day cycle.
              </p>
              <p>
                The second question is how confident to sound. <em>Predicted</em> is reserved for a
                calculated length with at least three gaps that vary by three days or less, from
                someone who hasn’t marked their cycles as irregular. Every other estimate is
                labelled <em>Estimated</em> or <em>Rough estimate</em>, with a plain reason.
              </p>
              <p>
                In the example, the gaps have a standard deviation of 4 days. The average is 28
                days, but the intervals vary too much to meet Within’s confidence threshold. The
                estimate is available, but it is labelled <em>Estimated</em> rather than{' '}
                <em>Predicted</em>, with the reason “Your cycle length varies more than usual.”
              </p>
            </div>

            <Reveal>
              <Figure
                number={2}
                caption="Whether an estimate exists and how strongly it is labelled are decided separately."
              >
                <CycleConfidence />
              </Figure>
            </Reveal>

            <div className={prose}>
              <TechNotes title="the cycle model">
                <ul>
                  <li>
                    Three sets of limits. What can be recorded (a cycle of up to 365 days is real
                    data) is separate from what predictions accept (14–60 days) and what phase
                    estimation accepts (21–45-day cycles, 1–10-day periods). Unusual values are
                    saved with a warning rather than rejected.
                  </li>
                  <li>
                    Confidence counts completed gaps, not periods: four periods give three gaps.
                    Variation is the sample standard deviation, because a few gaps are a small
                    sample of someone’s cycles.
                  </li>
                  <li>
                    Phase estimation returns either a phase or a reason it couldn’t estimate one,
                    so the UI has to handle “unknown”. A late period is reported as overdue, never
                    moved forward.
                  </li>
                  <li>
                    Dates are stored as <code>YYYY-MM-DD</code> strings, so a period logged on 15
                    March stays 15 March in every timezone.
                  </li>
                </ul>
              </TechNotes>
            </div>
          </div>
        </section>

        {/* ---------- 06 Missing vs none ---------- */}
        <section className={p.section} aria-labelledby="missing">
          <div className={p.stack}>
            <div className={prose}>
              <SectionHead index="06" id="missing">
                Not reporting a symptom isn’t reporting none
              </SectionHead>
              <p>
                Someone opens the check-in screen, records their energy and saves. They didn’t
                mention symptoms. Did they have none?
              </p>
              <p>
                We don’t know, and that difference matters. If “didn’t say” were stored the same
                way as “nothing”, a future insight could count that day as symptom-free and suggest
                things are improving when they simply weren’t logged.
              </p>
              <p>
                So the check-in screen has a separate <em>No symptoms</em> action. Saving without it
                leaves symptoms unrecorded; choosing it stores an explicit “none”. Today treats the
                two almost identically for now, but the distinction is kept for everything that
                comes later.
              </p>
            </div>

            <Reveal>
              <Figure
                number={3}
                caption="Three versions of the same day, and what each one lets the app conclude."
              >
                <SymptomStates />
              </Figure>
            </Reveal>
          </div>
        </section>

        {/* ---------- 07 Recommendations (given the most visual weight) ---------- */}
        <section className={p.band} aria-labelledby="engine">
          <div className={p.bandInner}>
            <div className={prose}>
              <SectionHead index="07" id="engine">
                Suggestions you can trace back to a reason
              </SectionHead>
              <p>
                Someone logs irritability, mood changes and moderate energy, and their cycle
                estimate puts them in the luteal phase. Within considers all of this context, but
                gives more weight to what someone has directly reported than to an estimated phase.
                Suggestions for mood changes and irritability rank first, followed by one based on
                their energy level. A suggestion based on the luteal phase still makes the list,
                showing that cycle context contributes without outweighing the person’s reported
                experience.
              </p>
              <p>
                Suggestions come from a hand-written catalog of 42 entries, each tagged with the
                situations it fits: a symptom, an energy level, a type of flow or a cycle phase.
                Reported symptoms count most, energy and flow next, and the phase least. Anything
                that wasn’t logged simply doesn’t count as a match.
              </p>
              <p>
                The list is capped at five, with no more than two from any one category. “Spend
                time in nature” scored as highly as the top three, but two mental suggestions were
                already shown, so it was left out.
              </p>
              <p>
                Given the same inputs, the engine produces the same ordered list, which keeps its
                behaviour predictable and testable. Each suggestion’s explanation mentions only the
                inputs that matched it, so the meditation suggestion mentions irritability, not
                mood changes or energy.
              </p>
            </div>

            <Reveal>
              <Figure
                number={4}
                caption="From what someone reports to what appears on Today. The suggestions, order and scores are the engine’s actual output for this context."
              >
                <RecommendationPipeline />
              </Figure>
            </Reveal>
          </div>
        </section>

        {/* ---------- 08 Meal suggestions (design) ---------- */}
        <section className={p.section} aria-labelledby="meals">
          <div className={prose}>
            <SectionHead index="08" id="meals">
              Meal suggestions
            </SectionHead>
            <span className={w.designLabel}>Approved design · in progress</span>
            <p>
              Today’s suggestions already include food-related ideas, such as magnesium-rich foods
              for cramps. Personalised meal suggestions are the next layer, and they’re opt-in:
              someone first sets their dietary pattern, allergies, preparation time and
              preferences.
            </p>
            <p>
              The design draws a firm line between restrictions and preferences. An allergy or a
              dietary pattern removes a meal entirely. Liking a cuisine only nudges its ranking,
              within a cap, so no preference can bring back something a restriction excluded.
            </p>
            <p>
              The design also requires allergens to be worked out from each meal’s ingredients,
              and consistency tests across the meal catalog to pass before any meal is shown. These
              are requirements for the build, not safeguards that exist yet: the app doesn’t show
              meal suggestions today.
            </p>

            <TechNotes title="the meal design">
              <ul>
                <li>
                  Custom restrictions are to be matched against an alias table, not by substring:
                  “nut” would match “nutmeg” and give false confidence.
                </li>
                <li>
                  Meals get their own engine rather than branches inside the general one, because
                  their inputs, filters and UI differ.
                </li>
              </ul>
            </TechNotes>
          </div>
        </section>

        {/* ---------- 09 Where it stands ---------- */}
        <section className={p.section} aria-labelledby="status">
          <div className={prose}>
            <SectionHead index="09" id="status">
              Where it stands
            </SectionHead>

            <ol className={w.progress}>
              {PROGRESS.map((s) => (
                <li key={s.stage} className={s.kind}>
                  <span className={w.stageName}>{s.stage}</span>
                  <span className={w.stageItems}>{s.items}</span>
                </li>
              ))}
            </ol>

            <p>
              The cycle calculations, date handling and recommendation logic currently have 118
              automated tests. Database operations, React hooks and UI components still need
              dedicated test coverage, which is the next priority.
            </p>

            <h3>Learn from your own patterns</h3>
            <span className={w.designLabel}>Future direction · not built yet</span>
            <p>
              The longer-term aim is to help people see how their symptoms and wellbeing change
              across cycles. Are cramps as intense as they were a few cycles ago? Does energy dip
              around the same phase each month? Are certain symptoms becoming less frequent?
            </p>
            <p>
              To explore these questions, Within would compare the same phases across different
              cycles, using only periods where enough check-ins have been recorded. This is where
              an earlier data decision matters: days without symptom information aren’t counted as
              symptom-free, so gaps in logging can’t make a pattern look like an improvement. Each
              observation would show how much recorded data supports it, without presenting a
              pattern as a medical conclusion or claiming what caused a change.
            </p>
          </div>
        </section>

        <nav className={p.projectNav} aria-label="More projects">
          <Link to="/work/voice-ai-platform" className={`${p.nextLink} ${w.prevLink}`}>
            <span className={`${p.nextArrow} ${w.prevArrow}`} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M16 10H4M9 5l-5 5 5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={p.nextText}>
              <span className={p.nextLabel}>Previous project</span>
              <span className={p.nextTitle}>Voice AI Configuration &amp; Testing Platform</span>
            </span>
          </Link>
        </nav>
      </article>
    </MotionConfig>
  );
}
