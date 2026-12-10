import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// The daily report is a copy of `report.md` from the AltSelf repository.
// To update the page: replace `src/data/report.md` with the newest copy and deploy.
// The client sees the two names and what was merged, but no branch names: take them out of the copy.

export interface ReportGroup {
  name: string;
  note: string;
  items: string[];
}

export interface ReportDay {
  date: string;
  groups: ReportGroup[];
}

/** Reads the report: one `## <date>` section per day, bold lines as group names, bullets under them. */
export function readReport(): ReportDay[] {
  const text = readFileSync(join(process.cwd(), 'src/data/report.md'), 'utf8').replace(/\r\n/g, '\n');
  const days: ReportDay[] = [];
  let group: ReportGroup | null = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    const day = line.match(/^## (.+)$/);
    if (day) {
      days.push({ date: day[1], groups: [] });
      group = null;
      continue;
    }
    const current = days[days.length - 1];
    if (!current) continue; // The file's introduction, before the first day.
    const head = line.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    if (head) {
      group = { name: head[1], note: head[2].replace(/^\((.*)\)$/, '$1'), items: [] };
      current.groups.push(group);
      continue;
    }
    const item = line.match(/^- (.+)$/);
    if (item && group) group.items.push(item[1]);
  }
  return days;
}
