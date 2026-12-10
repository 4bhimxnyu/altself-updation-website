import type { ReactNode } from 'react';
import { PageHead } from '../../components/shared';
import { getReport, type ReportGroup } from '../../data/report';

// Ask for a newer report at most this often, in seconds (kept equal to REPORT_REFRESH_SECONDS).
export const revalidate = 300;

/** Shows `code` and **bold** from the report as they are meant to look. */
function Inline({ text }: { text: string }): ReactNode {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

/** A group that only says nothing happened, such as "Nothing." or "No commits yet today." */
const isQuiet = (g: ReportGroup) => g.items.length === 1 && /^(Nothing|No commits yet)/.test(g.items[0]);

function Group({ group, className }: { group: ReportGroup; className: string }) {
  return (
    <div className={`${className}${isQuiet(group) ? ' quiet' : ''}`}>
      <h3>
        <Inline text={group.name} />
        {group.note ? (
          <span className="day-note">
            <Inline text={group.note} />
          </span>
        ) : null}
      </h3>
      <ul>
        {group.items.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Daily() {
  const days = await getReport();
  return (
    <>
      <PageHead title="Day by day">
        What changed each day, in plain words: what was merged, what each person worked on, and what is still open.
        Newest day first.
      </PageHead>
      <section className="section daily">
        <ol className="timeline">
          {days.map((day) => {
            const [number, ...rest] = day.date.split(' ');
            const merged = day.groups.find((g) => g.name.startsWith('Merged'));
            const open = day.groups.find((g) => g.name === 'Open');
            const people = day.groups.filter((g) => g !== merged && g !== open);
            return (
              <li className="day" key={day.date}>
                <h2 className="day-date">
                  <span className="day-number">{number}</span>
                  <span className="day-month">{rest.join(' ')}</span>
                </h2>
                <div className="day-body">
                  {merged ? <Group group={merged} className="day-merged" /> : null}
                  {people.length > 0 ? (
                    <div className="day-people">
                      {people.map((g) => (
                        <Group key={g.name} group={g} className="day-person" />
                      ))}
                    </div>
                  ) : null}
                  {open ? <Group group={open} className="day-open" /> : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
