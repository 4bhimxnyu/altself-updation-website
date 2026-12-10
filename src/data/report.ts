import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// The Daily page shows `report.md` from the AltSelf repository.
//
// The page looks for the newest report in three places, in this order, and checks again every
// few minutes, so a change to the report shows up on the site with no deploy:
//
// 1. The AltSelf repository itself, when REPORT_GITHUB_TOKEN is set (a read-only token for that
//    one repository). Optional.
// 2. `src/data/report.md` on `main` of this site's own repository on GitHub. That repository is
//    public, so this needs no token: commit the newest report there and the page follows.
// 3. The copy of `src/data/report.md` that was built into the site, when GitHub cannot be reached.
//
// The client sees the two names and what was merged, but no branch names. A fetched report that
// still names a branch is not shown; the copy is used until the report is corrected.

export interface ReportGroup {
  name: string;
  /** Words in brackets after the name, such as "drafts, not yet approved". Empty when there are none. */
  note: string;
  items: string[];
}

export interface ReportDay {
  date: string;
  groups: ReportGroup[];
}

const PRIVATE_SOURCE = 'https://api.github.com/repos/reckless-sherixx/AltSelf/contents/report.md?ref=main';
const PUBLIC_SOURCE =
  'https://raw.githubusercontent.com/4bhimxnyu/altself-updation-website/main/src/data/report.md';

/** How often, in seconds, the site asks GitHub for a newer report. */
export const REPORT_REFRESH_SECONDS = 300;

/** A name in code type with a hyphen or slash in it, which is how branch names are written. */
const BRANCH_NAME = /`[\w.]+(?:[-/][\w.]+)+`/;

/** Reads the report: one `## <date>` section per day, bold lines as group names, bullets under them. */
export function parseReport(text: string): ReportDay[] {
  const days: ReportDay[] = [];
  let group: ReportGroup | null = null;
  for (const raw of text.replace(/\r\n/g, '\n').split('\n')) {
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
      // "Merged into `main`" reads as "Merged". A note that names a branch is dropped.
      const note = head[2].replace(/^\((.*)\)$/, '$1');
      group = {
        name: head[1].startsWith('Merged') ? 'Merged' : head[1],
        note: /\bbranch\b/i.test(note) ? '' : note,
        items: [],
      };
      current.groups.push(group);
      continue;
    }
    const item = line.match(/^- (.+)$/);
    if (item && group) group.items.push(item[1]);
  }
  return days;
}

function bundledReport(): ReportDay[] {
  return parseReport(readFileSync(join(process.cwd(), 'src/data/report.md'), 'utf8'));
}

async function fetchedReport(url: string, headers: Record<string, string>): Promise<ReportDay[] | null> {
  try {
    const response = await fetch(url, { headers, next: { revalidate: REPORT_REFRESH_SECONDS } });
    if (!response.ok) {
      console.warn(`Daily report: GitHub answered ${response.status}; showing the kept copy.`);
      return null;
    }
    const days = parseReport(await response.text());
    if (days.length === 0) {
      console.warn('Daily report: the fetched file has no days in it; showing the kept copy.');
      return null;
    }
    const named = days.some((d) => d.groups.some((g) => g.items.some((item) => BRANCH_NAME.test(item))));
    if (named) {
      console.warn('Daily report: the fetched file names a branch; showing the kept copy.');
      return null;
    }
    return days;
  } catch {
    console.warn('Daily report: GitHub could not be reached; showing the kept copy.');
    return null;
  }
}

export async function getReport(): Promise<ReportDay[]> {
  const token = process.env.REPORT_GITHUB_TOKEN;
  const fromAltSelf = token
    ? await fetchedReport(PRIVATE_SOURCE, {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.raw+json',
        'X-GitHub-Api-Version': '2022-11-28',
      })
    : null;
  return fromAltSelf ?? (await fetchedReport(PUBLIC_SOURCE, {})) ?? bundledReport();
}
