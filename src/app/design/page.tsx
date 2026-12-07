import DragStrip from '../../components/DragStrip';
import { PageHead } from '../../components/shared';
import { figmaSteps, figmaStepsShort, figmaUpdates, links, screens } from '../../data/content';

export default function Design() {
  return (
    <>
      <PageHead title="A personality of its own">
        The new interface for the co-builder programme gives AltSelf its own mark, its own motion and its own way of
        opening. Each screen is drawn and approved in Figma before it is built, and the app gets smoother with each
        update.
      </PageHead>
      <section className="section">
        <p className="drag-hint">Drag to look through the new screens</p>
        <DragStrip label="New screens, dark and light">
          {screens.map((s) => (
            <figure key={s.src} className="screen">
              <img src={s.src} alt={`${s.name}, ${s.mode.toLowerCase()} mode`} loading="lazy" draggable={false} />
              <figcaption>
                {s.name} <span>{s.mode}</span>
              </figcaption>
            </figure>
          ))}
        </DragStrip>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Figma updates</h2>
          <p>Each update moves through four steps: drawn, approved, built in the app, measured on a phone.</p>
        </div>
        <div className="figma">
          <div className="figma-head">
            <span>Update</span>
            <ol aria-hidden="true">
              {figmaStepsShort.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <ul>
            {figmaUpdates.map((f) => (
              <li key={f.name}>
                <div>
                  <strong>{f.name}</strong>
                  <span>{f.note}</span>
                </div>
                <div
                  className="steps"
                  role="img"
                  aria-label={`${figmaSteps[f.step - 1]} (step ${f.step} of ${figmaSteps.length})`}
                >
                  {figmaSteps.map((s, i) => (
                    <i key={s} className={i < f.step ? 'done' : ''} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <a className="button ghost" href={links.figma} target="_blank" rel="noreferrer">
          Open the Figma file
        </a>
      </section>
    </>
  );
}
