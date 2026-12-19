import { useState } from 'react';
import { projects } from '../data.js';

/* ---------- Visuals, one per project ---------- */

function FederationDiagram() {
  return (
    <div className="mf" aria-hidden="true">
      <div className="mf__shell">
        <span className="mf__label">Shell · Angular</span>
        <div className="mf__remotes">
          <div className="mf__remote mf__remote--ng">
            <b>Remote A</b><span>Angular</span>
          </div>
          <div className="mf__remote mf__remote--react">
            <b>Remote B</b><span>React</span>
          </div>
          <div className="mf__remote mf__remote--lib">
            <b>Shared libs</b><span>Nx workspace</span>
          </div>
        </div>
      </div>
      <div className="mf__caption">Native Federation · loaded at runtime</div>
    </div>
  );
}

/* Maestral is an Angular library, so this renders the same markup its
   directives produce (msButton, ms-field, msInput, msCheckbox) and styles
   it with the library's own stylesheet. */
function ComponentPreview() {
  const [view, setView] = useState(0);
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [updates, setUpdates] = useState(true);
  // Like ms-field: errors appear once the user leaves the field, not while typing
  const error = touched && !/^\S+@\S+\.\S+$/.test(email) ? 'Enter a valid email address' : null;

  return (
    <div className="preview">
      <div className="preview__row">
        <button className="ms-button" type="button">Primary</button>
        <button className="ms-button" data-variant="secondary" type="button">Secondary</button>
      </div>
      <div className="preview__row" role="group" aria-label="View">
        {['Day', 'Week', 'Month'].map((t, i) => (
          <button key={t} className="ms-button" data-variant="secondary" data-size="sm" type="button"
            aria-pressed={view === i} onClick={() => setView(i)}>{t}</button>
        ))}
      </div>
      <div className="ms-field" data-invalid={error ? '' : undefined}>
        <label className="ms-field__label" htmlFor="preview-email">Email</label>
        <p className="ms-field__hint" id="preview-email-hint">Leave the field to check it.</p>
        {error && (
          <p className="ms-field__error" id="preview-email-error">
            <span className="ms-visually-hidden">Error: </span>{error}
          </p>
        )}
        <input className="ms-input" id="preview-email" type="email" autoComplete="off"
          placeholder="anamaria@maestral" value={email}
          aria-describedby={error ? 'preview-email-hint preview-email-error' : 'preview-email-hint'}
          aria-invalid={error ? 'true' : undefined}
          onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} />
      </div>
      <label className="ms-choice">
        <input className="ms-checkbox" type="checkbox" checked={updates}
          onChange={(e) => setUpdates(e.target.checked)} />
        Send me release notes
      </label>
      <code className="preview__code">npm i maestral</code>
    </div>
  );
}

const frames = [
  ['X'], ['9', '/'], ['7', '2'], ['X'], ['8', '1'],
];
const totals = [20, 37, 46, 65, 74];

function Scoreboard() {
  return (
    <div className="score" aria-label="Example bowling scoreboard">
      <div className="score__head">
        <span>Player 1</span><span className="score__total">74</span>
      </div>
      <div className="score__frames">
        {frames.map((f, i) => (
          <div key={i} className="score__frame">
            <span className="score__no">{i + 1}</span>
            <div className="score__rolls">
              {f.map((r, j) => (
                <span key={j} className={r === 'X' || r === '/' ? 'is-hit' : ''}>{r}</span>
              ))}
            </div>
            <span className="score__sum">{totals[i]}</span>
          </div>
        ))}
      </div>
      <div className="score__state">
        <code>{'{ frame: 6, roll: 1, pins: 10 }'}</code>
        <span className="caption">NgRx store</span>
      </div>
    </div>
  );
}

const visuals = {
  'Nexus Dashboard': FederationDiagram,
  Maestral: ComponentPreview,
  'Bowling Scoreboard': Scoreboard,
};

/* ---------- Layouts ---------- */

function ProjectText({ p, dark }) {
  return (
    <div className="project__text">
      <p className="project__kicker">{p.kicker}</p>
      <h3 className="headline-md">{p.name}</h3>
      <p className={`body-md project__desc ${dark ? 'project__desc--dark' : ''}`}>{p.description}</p>
      <div className="chips">
        {p.tags.map((t) => <span key={t} className={`chip ${dark ? 'chip--dark' : ''}`}>{t}</span>)}
      </div>
      <div className="project__links">
        {p.docs && (
          <a className={`btn-link ${dark ? 'btn-link--dark' : ''}`} href={p.docs} target="_blank" rel="noreferrer">
            Read the docs ›
          </a>
        )}
        <a className={`btn-link ${dark ? 'btn-link--dark' : ''}`} href={p.link} target="_blank" rel="noreferrer">
          View on GitHub ›
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="band band--muted">
      <div className="container">
        <div className="section-head center reveal">
          <p className="eyebrow">Projects</p>
          <h2 className="headline-md">Things I've built on the side.</h2>
        </div>
        <div className="projects">
          {projects.map((p) => {
            const Visual = visuals[p.name];
            const dark = p.layout === 'feature';
            return (
              <article key={p.name} className={`project project--${p.layout} reveal`}>
                <ProjectText p={p} dark={dark} />
                {Visual && <div className="project__visual"><Visual /></div>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
